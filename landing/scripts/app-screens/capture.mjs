// Renderizza le pagine reali di skill-practice con dati dimostrativi e salva
// gli screenshot usati dalla landing, più l'immagine di anteprima (Open Graph).
// Legge CSS e font da una build già disponibile di skill-practice.
// Per aggiornare solo alcuni asset: npm run screens -- library og
import fs from "node:fs/promises";
import http from "node:http";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const landing = path.resolve(here, "../..");
const workspace = path.dirname(landing);
const app = path.join(workspace, "skill-practice");
const appSrc = path.join(app, "src");
const appStatic = path.join(app, ".next", "static");
const fixtures = path.join(here, "fixtures");
const screensDir = path.join(landing, "public", "screens");
const content = JSON.parse(await fs.readFile(path.join(fixtures, "content.json"), "utf8"));

// Un martedì: giorno di allenamento nei dati dimostrativi.
const FIXED_TIME = new Date("2026-12-01T18:30:00+01:00");

const requireTools = createRequire(
  path.join(workspace, "tools", "video", "package.json"),
);
process.env.PLAYWRIGHT_BROWSERS_PATH = "0";
const { build } = requireTools("esbuild");
const { chromium } = requireTools("playwright");

const SCREENS = ["today", "skill", "library", "progress"];
const outputs = [...SCREENS, "og"];
const requested = process.argv.slice(2);
const selected = new Set(requested.length ? requested : outputs);
for (const name of selected) {
  if (!outputs.includes(name)) throw new Error(`Schermata sconosciuta: ${name}`);
}

const REQUIRED_FONTS = ["--font-display", "--font-body", "--font-label"];

const CONTENT_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

function fixtureFor(specifier) {
  if (specifier.startsWith("@/lib/queries/")) return "queries.js";
  if (specifier.startsWith("@/lib/actions/")) return "actions.js";
  if (specifier.startsWith("@/lib/supabase/")) return "next-stubs.js";
  if (specifier === "@/lib/brand") return "brand.js";
  if (specifier === "next-intl/server") return "intl.js";
  if (specifier === "next/link") return "link.jsx";
  if (specifier === "next/image") return "image.jsx";
  if (
    ["next/navigation", "next/cache", "next/headers", "server-only"].includes(
      specifier,
    )
  ) {
    return "next-stubs.js";
  }
  return null;
}

const appModules = {
  name: "app-modules",
  setup(builder) {
    builder.onResolve(
      { filter: /^(@\/|next\/|next-intl\/server$|server-only$)/ },
      (args) => {
        const fixture = fixtureFor(args.path);
        if (fixture) return { path: path.join(fixtures, fixture) };
        if (args.path.startsWith("@/")) {
          return builder.resolve(`./${args.path.slice(2)}`, {
            resolveDir: appSrc,
            kind: args.kind,
          });
        }
        return undefined;
      },
    );
    // Una sola copia di React e next-intl: quella dell'app.
    builder.onResolve(
      { filter: /^(react|react-dom|next-intl)(\/.*)?$/ },
      (args) => {
        if (args.pluginData === "app") return undefined;
        return builder.resolve(args.path, {
          resolveDir: app,
          kind: args.kind,
          pluginData: "app",
        });
      },
    );
  },
};

async function readAppCss() {
  const chunks = path.join(appStatic, "chunks");
  let files;
  try {
    files = (await fs.readdir(chunks)).filter((file) => file.endsWith(".css"));
  } catch {
    files = [];
  }
  if (files.length === 0) {
    throw new Error(
      "CSS dell'app assente. Per la cattura serve una build esistente di skill-practice.",
    );
  }
  const css = await Promise.all(
    files.map((file) => fs.readFile(path.join(chunks, file), "utf8")),
  );
  const fontClasses = [
    ...new Set(
      [...css.join("\n").matchAll(/\.([\w-]+)\{--font-[\w-]+:/g)].map(
        (match) => match[1],
      ),
    ),
  ].join(" ");
  const links = files
    .map((file) => `<link rel="stylesheet" href="/_next/static/chunks/${file}">`)
    .join("");
  return { fontClasses, links };
}

function appPage({ fontClasses, links }, locale) {
  return `<!doctype html><html lang="${locale}" class="dark ${fontClasses} h-full antialiased"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">${links}</head><body class="bg-background text-foreground min-h-full flex flex-col"><div class="grain-overlay" aria-hidden="true"></div><div id="root" style="display:contents"></div><script type="module" src="/bundle.js"></script></body></html>`;
}

function ogPage({ fontClasses, links }, locale) {
  return `<!doctype html><html lang="${locale}" class="dark ${fontClasses}"><head><meta charset="utf-8">${links}<style>
body{margin:0;width:1200px;height:630px;overflow:hidden;background:#0a0908;color:#eee7dc;font-family:var(--font-body),Georgia,serif}
.og{display:flex;align-items:center;gap:54px;height:100%;padding:0 76px;box-sizing:border-box;background:radial-gradient(ellipse 70% 70% at 25% -10%,rgba(204,167,75,.16),transparent 70%)}
.copy{flex:1;min-width:0}
.mark{font-family:var(--font-display),serif;font-weight:600;font-size:60px;line-height:1;color:#cca74b}
h1{margin:30px 0 0;font-family:var(--font-display),serif;font-weight:600;font-size:82px;line-height:1.04;letter-spacing:-.015em;text-wrap:balance}
.sub{margin:22px 0 0;font-size:34px;line-height:1.2;color:#a39686}
.device{flex:none;width:300px;padding:9px;border-radius:46px;background:#050505;box-shadow:0 0 0 1px rgba(238,231,220,.14),0 40px 80px -30px rgba(0,0,0,.9);transform:translateY(110px)}
.device img{display:block;width:100%;border-radius:37px}
</style></head><body><div class="og"><div class="copy"><div class="mark">Skill Practice</div><h1>${content[locale].socialTitle}</h1><p class="sub">${content[locale].socialSubtitle}</p></div><div class="device"><img src="/screens/${locale}/today.png" alt=""></div></div></body></html>`;
}

async function serveFile(response, root, relative) {
  const file = path.resolve(root, relative);
  if (!file.startsWith(root + path.sep)) {
    response.statusCode = 403;
    return response.end();
  }
  try {
    const body = await fs.readFile(file);
    response.setHeader(
      "Content-Type",
      CONTENT_TYPES[path.extname(file)] ?? "application/octet-stream",
    );
    return response.end(body);
  } catch {
    response.statusCode = 404;
    return response.end();
  }
}

async function assertFontsLoaded(page, name) {
  const missing = await page.evaluate(async (variables) => {
    await document.fonts.ready;
    const styles = getComputedStyle(document.documentElement);
    const loaded = [...document.fonts]
      .filter((font) => font.status === "loaded")
      .map((font) => font.family.replaceAll('"', ""));
    return variables.filter((variable) => {
      const family = styles.getPropertyValue(variable).split(",")[0].trim();
      return !family || !loaded.includes(family.replaceAll('"', ""));
    });
  }, REQUIRED_FONTS);
  if (missing.length > 0) {
    throw new Error(`${name}: font non caricati (${missing.join(", ")})`);
  }
}

const temporary = await fs.mkdtemp(path.join(os.tmpdir(), "app-screens-"));
let server;
let browser;

try {
  const styles = await readAppCss();
  await build({
    entryPoints: [path.join(fixtures, "entry.jsx")],
    outfile: path.join(temporary, "bundle.js"),
    bundle: true,
    format: "esm",
    platform: "browser",
    jsx: "automatic",
    logLevel: "warning",
    define: {
      "process.env.NODE_ENV": '"production"',
      "process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY": '""',
      "process.env": "{}",
    },
    plugins: [appModules],
  });
  const bundle = await fs.readFile(path.join(temporary, "bundle.js"));
  const pages = new Map();
  for (const locale of Object.keys(content)) {
    pages.set(`/${locale}`, appPage(styles, locale));
    pages.set(`/${locale}/og`, ogPage(styles, locale));
  }

  server = http.createServer(async (request, response) => {
    const { pathname } = new URL(request.url, "http://localhost");
    if (pages.has(pathname)) {
      response.setHeader("Content-Type", "text/html; charset=utf-8");
      return response.end(pages.get(pathname));
    }
    if (pathname === "/bundle.js") {
      response.setHeader("Content-Type", CONTENT_TYPES[".js"]);
      return response.end(bundle);
    }
    if (pathname.startsWith("/_next/static/")) {
      return serveFile(response, appStatic, pathname.slice(14));
    }
    if (pathname.startsWith("/screens/")) {
      return serveFile(response, screensDir, pathname.slice(9));
    }
    response.statusCode = 404;
    return response.end();
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;

  await fs.mkdir(screensDir, { recursive: true });
  browser = await chromium.launch();

  for (const locale of Object.keys(content)) {
    const localeDir = path.join(screensDir, locale);
    await fs.mkdir(localeDir, { recursive: true });
    for (const screen of SCREENS.filter((name) => selected.has(name))) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 3,
        colorScheme: "dark",
        reducedMotion: "reduce",
        locale,
        timezoneId: "Europe/Rome",
      });
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.route("**/*", (route) =>
        route.request().url().startsWith(origin) ? route.continue() : route.abort(),
      );
      await page.clock.setFixedTime(FIXED_TIME);
      await page.goto(`${origin}/${locale}?screen=${screen}`);
      await page.waitForFunction(() => window.__ready === true, null, {
        timeout: 20_000,
      });
      if (errors.length > 0) {
        throw new Error(`${screen}: ${errors.join(" | ")}`);
      }
      await assertFontsLoaded(page, screen);
      if (screen === "library") {
        await page.evaluate(() => {
          const lock = document.querySelector("section[aria-label] > div > svg.lucide-lock");
          const nav = document.querySelector(".app-nav");
          if (
            !lock ||
            !nav ||
            window.scrollY !== 0 ||
            lock.getBoundingClientRect().bottom > nav.getBoundingClientRect().top
          ) {
            throw new Error("Il primo lucchetto deve essere visibile a inizio pagina.");
          }
        });
      }
      await page.screenshot({ path: path.join(localeDir, `${screen}.png`) });
      console.log(`Schermata salvata: public/screens/${locale}/${screen}.png`);
      await context.close();
    }

    if (selected.has("og")) {
      const og = await browser.newPage({
        viewport: { width: 1200, height: 630 },
        colorScheme: "dark",
      });
      await og.goto(`${origin}/${locale}/og`);
      await og.waitForFunction(() =>
        [...document.images].every((image) => image.complete && image.naturalWidth > 0),
      );
      await og.evaluate(() => document.fonts.ready);
      await og.screenshot({ path: path.join(localeDir, "social.png") });
      await og.close();
      console.log(`Anteprima salvata: public/screens/${locale}/social.png`);
    }
  }
} finally {
  await browser?.close();
  server?.close();
  await fs.rm(temporary, { recursive: true, force: true });
}
