import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = fileURLToPath(new URL("../../", import.meta.url));
const requireTools = createRequire(
  path.resolve(app, "../tools/video/package.json"),
);
process.env.PLAYWRIGHT_BROWSERS_PATH = "0";
const { build } = requireTools("esbuild");
const { chromium } = requireTools("playwright");
const out = path.join(app, "test-results/progress");
await fs.mkdir(out, { recursive: true });
const staticRoot = path.join(app, ".next/static");
const sheets = (await fs.readdir(staticRoot, { recursive: true })).filter(
  (file) => file.endsWith(".css"),
);
assert.ok(sheets.length, "Eseguire prima npm run build");
const css = (
  await Promise.all(
    sheets.map((file) => fs.readFile(path.join(staticRoot, file), "utf8")),
  )
).join("\n");
const fonts = [...css.matchAll(/\.([^{}\s]+)\{--font-[^}]+\}/g)]
  .map((m) => m[1])
  .join(" ");
const navigation = `
  export const useRouter = () => ({ replace: url=>window.renderHistory(url) });
  export const redirect = () => { throw Error("Unexpected redirect") };
  export default function Link({href,prefetch,replace,scroll,onClick,...props}) {
    return <a href={href} {...props} onClick={e=>{
      onClick?.(e);
      if(href.startsWith('/progress')) {e.preventDefault();window.renderHistory(href);}
    }}/>;
  }
`;
const fixture = `
  import {createRoot} from "react-dom/client";
  import {createTranslator, NextIntlClientProvider} from "next-intl";
  import Library from "@/app/(app)/library/page";
  import {StudiedForms} from "@/components/progress/StudiedForms";
  import {studiedSummary} from "@/lib/studied-forms";
  import {PracticeHistoryPanel} from "@/components/progress/PracticeHistoryPanel";
  import {historyWindow, historyAccumulator, historyFilter} from "@/lib/practice-history";
  import it from "@/lib/i18n/it.json";
  import fr from "@/lib/i18n/fr.json";
  const root = createRoot(document.querySelector("main"));
  const locale = new URLSearchParams(location.search).get("locale") || "it";
  const empty = location.search.includes("empty");
  const messages = locale==="it"?it:fr;
  const profile = { assigned_level_shaolin:-1, assigned_level_taichi:1, plan_mode:"exam" };
  const visible = [
    { id:"base", name:"Shaolin 1 Lu", category:"forme", minimum_grade_value:6, video_url:"" },
    { id:"next", name:"Shaolin 6 Lu", category:"forme", minimum_grade_value:-2, video_url:"https://youtu.be/abcd1234ABC" },
    { id:"kick", name:"Tui Fa", category:"tui_fa", minimum_grade_value:6, video_url:"" },
  ];
  const locked = [1,2].map(n=>({id:"locked"+n,name:"Shuang Kuei "+n,category:"armi_forma",
    name_italian:"Martelli doppi",minimum_grade_value:-4}));
  const forms = [...visible.slice(0,2), ...locked, { id:"tai",minimum_grade_value:-1 }].map(skill=>({
    skill_id:skill.id, studied:skill.id==="base"||skill.id==="locked1",
    minimum_grade_value:skill.minimum_grade_value, discipline:skill.id==="tai"?"taichi":"shaolin"
  }));
  async function renderLibrary() {
    const query = Object.fromEntries(new URLSearchParams(location.search));
    const page = await Library({searchParams:Promise.resolve(query)});
    root.render(<NextIntlClientProvider locale={locale} messages={messages} timeZone="Europe/Rome">
      {page}
    </NextIntlClientProvider>);
  }
  window.school = { visible, locked, forms, profile, tr:createTranslator({locale,messages,namespace:"ui"}),
    async save(id, checked) {
      if (location.search.includes("fail")) return false;
      forms.find(f=>f.skill_id===id).studied=checked;
      await renderLibrary();
      return true;
    }
  };
  const skills = [
    ["Shaolin 1 Lu","forme"], ["Lien Pu Ch'uan 1 Lu","forme"], ["Tui Fa 1","tui_fa"],
    ["Pang Fa 1 Lu","armi_forma"], ["Po Chi 1 (Lu-Tao)","po_chi"], ["Chinna 1 (Lu-Tao)","chin_na"],
    ["Tai Chi 1 Lu","forme"], ["Tai Chi 2 Lu","forme"], ["Tue Shou 1 Tao","tue_shou"],
    ["T'ai Chi Tao","armi_forma"], ["Chi Kung Chi Pen Kung Chia","chi_kung"], ["Chinna 1 (Lu-Tao)","chin_na"],
  ].map(([name,category],i)=>({id:String(i),name,category,discipline:i<6?"shaolin":"taichi"}));
  window.renderHistory = url=>{
    history.replaceState(null,"",url);
    const query = new URL(url,location.href).searchParams;
    const filter = historyFilter(query.get("discipline"));
    const range = historyWindow(query.get("period"),empty?null:"2024-02-01","2026-12-19");
    const acc = historyAccumulator(range,filter,query.get("skill"));
    if(!empty)for(let i=0;i<1053;i++){
      const date=new Date(Date.UTC(2024,1,i+1)).toISOString().slice(0,10);
      if(date.startsWith("2025-08")||i%3!==0||date.endsWith("-31"))continue;
      for(const [j,skill] of skills.entries()){
        if((i*7+j*11)%23 > [18,13,11,8,7,5,12,10,9,7,4,3][j])continue;
        acc.add({date,skill_id:skill.id,skill,completed:true,reps_done:i%4});
      }
    }
    root.render(<NextIntlClientProvider locale={locale} messages={messages} timeZone="Europe/Rome">
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold">{messages.ui.progressPlural}</h1>
        <PracticeHistoryPanel history={acc.result()}/>
        <StudiedForms summary={studiedSummary(forms,filter,profile)}/>
      </div>
    </NextIntlClientProvider>);
  };
  if(location.pathname==="/library")renderLibrary();
  else window.renderHistory(location.href);
`;
const { outputFiles } = await build({
  stdin: { contents: fixture, loader: "tsx", resolveDir: app },
  bundle: true,
  jsx: "automatic",
  platform: "browser",
  write: false,
  define: { "process.env.NODE_ENV": '"production"', "process.env": "{}" },
  alias: { "@": path.join(app, "src") },
  plugins: [
    {
      name: "navigation",
      setup(builder) {
        builder.onResolve({ filter: /^(next-intl\/server|@\/lib\/(actions\/studied-forms|queries\/.*))$/ },
          args => ({ path: args.path, namespace: "school" }));
        builder.onLoad({filter:/.*/,namespace:"school"},()=>({
          contents: `
            export const getTranslations=async()=>window.school.tr;
            export const getCurrentProfile=async()=>window.school.profile;
            export const getUserPlanItems=async()=>[];
            export const listVisibleSkillsForDiscipline=async()=>window.school.visible;
            export const listLockedSkillOutlineForDiscipline=async()=>window.school.locked;
            export const getFormCurriculum=async()=>location.search.includes("beforeMigration")?null:window.school.forms;
            export const setFormStudied=(id,checked)=>window.school.save(id,checked);
          `
        }));
        builder.onResolve({ filter: /^next\/(link|navigation)$/ }, (args) => ({
          path: args.path,
          namespace: "test",
        }));
        builder.onLoad({ filter: /.*/, namespace: "test" }, () => ({
          contents: navigation,
          loader: "tsx",
          resolveDir: app,
        }));
      },
    },
  ],
});
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.setDefaultTimeout(5000);
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== "http://fixture.test") return route.abort();
    if (url.pathname === "/bundle.js")
      return route.fulfill({
        contentType: "text/javascript",
        body: Buffer.from(outputFiles[0].contents),
      });
    if (url.pathname === "/style.css")
      return route.fulfill({ contentType: "text/css", body: css });
    if (url.pathname.startsWith("/_next/static/")) {
      const file = path.resolve(
        staticRoot,
        url.pathname.slice("/_next/static/".length),
      );
      if (file.startsWith(staticRoot + path.sep))
        return route.fulfill({ path: file });
    }
    return route.fulfill({
      contentType: "text/html",
      body: `<!doctype html><html class="dark ${fonts}"><head>
      <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
      <link rel="stylesheet" href="/style.css"></head>
      <body><main class="app-main"></main><script src="/bundle.js"></script></body></html>`,
    });
  });
  const button = (name) => page.getByRole("button", { name });
  const link = (name) => page.getByRole("link", { name });
  const snap = (file) =>
    page.screenshot({ path: path.join(out, file + ".png"), fullPage: true });
  const fit = async () =>
    assert.deepEqual(
      await page.evaluate(() =>
        [
          ...document.querySelectorAll(
            "body,main,section,nav,[role=dialog],nav a span",
          ),
        ]
          .filter((el) => el.clientWidth && el.scrollWidth > el.clientWidth + 1)
          .map((el) => el.tagName + " " + el.className),
      ),
      [],
    );
  for (const locale of ["it", "fr"]) {
    for (const width of [320, 375, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(
        `http://fixture.test/progress?period=2026&locale=${locale}`,
      );
      await button("Radar").waitFor();
      const coverage = page.getByRole("progressbar");
      assert.equal(await coverage.getAttribute("aria-valuemax"), "5");
      assert.equal(await coverage.getAttribute("aria-valuenow"), "2");
      await page.evaluate(() => document.fonts.ready);
      await fit();
      if (width === 390) await snap(locale + "-bars");
      await button("Radar").click();
      await page.locator('svg[viewBox="0 0 360 268"]').waitFor();
      await fit();
      if (width === 320 || width === 1280)
        await snap(locale + "-radar-" + width);
      await page.locator("select").selectOption("taichi");
      await page.locator('a[href*="discipline=taichi"]').first().waitFor();
      assert.equal(await coverage.getAttribute("aria-valuemax"), "1");
      await fit();
      if (width === 320) await snap(locale + "-taichi");
      await page.locator('a[href*="period=2026-09"]').first().click();
      await page.locator("#history-exercises a").first().click();
      await page.getByRole("dialog").waitFor();
      await fit();
      assert.equal(await page.locator('a[href^="/skill/"]').count(), 1);
      assert.ok((await page.locator('a[href^="/calendar?"]').count()) > 0);
      if (width === 375) await snap(locale + "-form");
      await page.keyboard.press("Escape");
      await page.getByRole("dialog").waitFor({ state: "hidden" });
      await page.locator('a[href*="period=all"]').first().click();
      await link(/2025/).first().click();
      await page.locator('a[href*="period=2025-08"]').first().click();
      await page.locator("#areas-heading").waitFor({ state: "hidden" });
      await fit();
      await page.goto(`http://fixture.test/library?locale=${locale}`);
      const first = button(/Shuang Kuei 1/);
      const second = button(/Shuang Kuei 2/);
      await first.waitFor();
      await fit();
      assert.equal(await page.locator("a button[aria-pressed], [aria-disabled] button").count(), 0);
      assert.equal(await page.locator('a[href^="/skill/locked"]').count(), 0);
      assert.equal(await page.locator("button[aria-pressed]").count(), 4);
      assert.equal(await first.getAttribute("aria-pressed"), "true");
      assert.equal(await second.getAttribute("aria-pressed"), "false");
      if (width === 390) await snap(locale + "-school");
      await second.click();
      await page.locator('button[aria-label*="Kuei 2"][aria-busy=false][aria-pressed=true]').waitFor();
      await first.focus();
      await page.keyboard.press("Space");
      await page.locator('button[aria-label*="Kuei 1"][aria-busy=false][aria-pressed=false]').waitFor();
      await button(/Shaolin 6/).click();
      await page.locator('button[aria-label*="Shaolin 6"][aria-busy=false][aria-pressed=true]').waitFor();
      assert.equal(new URL(page.url()).pathname, "/library");
    }
  }
  await page.goto("http://fixture.test/progress?period=2026");
  await button(/Forme diverse/).click();
  assert.equal(
    await button(/Forme diverse/).getAttribute("aria-pressed"),
    "true",
  );
  await button("Dettaglio per mese").click();
  await page.getByRole("dialog").getByRole("link", { name: /marzo/ }).click();
  await button("Giorno per giorno").click();
  await page.getByRole("dialog").locator("summary").first().click();
  assert.ok((await page.getByRole("dialog").locator("li").count()) > 0);
  await page.keyboard.press("Escape");
  await button("Tutti gli esercizi").click();
  await button(/Mostra elenco/).click();
  assert.ok((await page.locator("#history-exercises li").count()) > 3);
  await page.goto("http://fixture.test/progress?empty");
  await page.locator('a[href="/today"]').waitFor();
  assert.equal(await page.locator("#areas-heading").count(), 0);
  assert.equal(await page.getByRole("progressbar").getAttribute("aria-valuenow"), "2");
  await page.goto("http://fixture.test/library?fail&q=Shuang+Kuai");
  await button(/Shuang Kuei 2/).click();
  await page.getByRole("alert").waitFor();
  await page.locator('button[aria-label*="Kuei 2"][aria-busy=false]').waitFor();
  assert.equal(await button(/Shuang Kuei 2/).getAttribute("aria-pressed"), "false");
  await page.getByText("2 di 5 contenuti").waitFor();
  await page.goto("http://fixture.test/library?withVideo=1");
  await button(/Shaolin 6/).waitFor();
  assert.equal(await page.locator("button[aria-pressed]").count(), 1);
  await page.goto("http://fixture.test/library?beforeMigration");
  await page.getByText("Shuang Kuei 1").waitFor();
  assert.equal(await page.locator("button[aria-pressed]").count(), 0);
  assert.deepEqual(errors, []);
  console.log(
    "PASS · Progressi e Scuola IT/FR, 5 larghezze, barre, radar, filtri, dettagli, stage, rollback e tastiera",
  );
} finally {
  await browser.close();
}
