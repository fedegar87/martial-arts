import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const app = fileURLToPath(new URL("../../", import.meta.url));
const requireTools = createRequire(
  path.resolve(app, "../tools/video/package.json"),
);
const { build } = requireTools("esbuild");
const { outputFiles } = await build({
  stdin: {
    contents: `
      export {getPracticeHistory} from "@/lib/queries/practice-history";
      export {getFormCurriculum} from "@/lib/queries/studied-forms";
      export {setFormStudied} from "@/lib/actions/studied-forms";
    `,
    resolveDir: app,
  },
  platform: "node",
  format: "esm",
  bundle: true,
  write: false,
  alias: { "@": path.join(app, "src") },
  plugins: [
    {
      name: "history-fixture",
      setup(builder) {
        builder.onResolve(
          { filter: /^(server-only|next\/cache|@\/lib\/supabase\/server)$/ },
          (args) => ({ path: args.path, namespace: "fixture" }),
        );
        builder.onLoad({ filter: /.*/, namespace: "fixture" }, () => ({
          contents:
            `export const createClient = async () => globalThis.historyClient;
             export const revalidatePath = path => globalThis.refreshed.push(path);`,
        }));
      },
    },
  ],
});
const { getPracticeHistory, getFormCurriculum, setFormStudied } = await import(
  "data:text/javascript;base64," +
    Buffer.from(outputFiles[0].contents).toString("base64")
);

const form = { id: "a", name: "Lu", discipline: "shaolin", category: "forme" };
const logs = Array.from({ length: 1203 }, (_, i) => ({
  date: new Date(Date.UTC(2020, 0, i + 1)).toISOString().slice(0, 10),
  skill_id: form.id,
  skill: form,
  completed: true,
  reps_done: 0,
}));
logs.push({ ...logs.at(-1), skill_id: "hidden", skill: null });
const offsets = [];
let fail = false;
globalThis.historyClient = createClient("https://fixture.invalid", "fixture", {
  auth: { persistSession: false, autoRefreshToken: false },
  global: {
    fetch: async (input) => {
      const url = new URL(input);
      const params = url.searchParams;
      assert.equal(url.pathname, "/rest/v1/practice_logs");
      assert.equal(params.get("user_id"), "eq.owner");
      assert.equal(params.get("or"), "(completed.eq.true,reps_done.gt.0)");
      assert.doesNotMatch(params.get("select"), /personal_note|video_url|\*/);
      const filter = params.get("skill.discipline");
      assert.equal(params.get("select").includes("!inner"), !!filter);
      const rows = logs.filter(
        (row) => !filter || "eq." + row.skill?.discipline === filter,
      );
      if (params.get("limit") === "1") {
        return Response.json(rows.length ? [{ date: rows[0].date }] : []);
      }
      assert.equal(params.get("order"), "date.asc,skill_id.asc");
      assert.ok(params.getAll("date").includes("gte.2020-01-01"));
      assert.ok(
        params.getAll("date").some((value) => value.startsWith("lte.")),
      );
      const offset = Number(params.get("offset"));
      offsets.push(offset);
      if (fail && offset)
        return Response.json({ message: "page unavailable" }, { status: 400 });
      const page = rows.slice(offset, offset + 421);
      return Response.json(page, {
        headers: {
          "content-range": `${offset}-${offset + page.length - 1}/${rows.length}`,
        },
      });
    },
  },
});
const all = await getPracticeHistory("owner", { period: "all", skill: "a" });
assert.deepEqual(offsets, [0, 421, 842]);
assert.equal(all.partial, true);
assert.equal(all.days, 1203);
assert.equal(all.selected.dates.length, 1203);
assert.equal(JSON.stringify(all).includes("hidden"), false);
const shaolin = await getPracticeHistory("owner", {
  period: "all",
  discipline: "shaolin",
  skill: "hidden",
});
assert.equal(shaolin.partial, false);
assert.equal(shaolin.selected, null);
const taichi = await getPracticeHistory("owner", {
  period: "all",
  discipline: "taichi",
});
assert.equal(taichi.days, 0);
fail = true;
await assert.rejects(
  getPracticeHistory("owner", { period: "all" }),
  /Impossibile leggere/,
);
console.log(
  "PASS · Supabase JS con trasporto simulato, pagine ridotte, filtri, contenuti nascosti e errore parziale",
);

const skillId = "22222222-2222-4222-8222-222222222222";
const row = { skill_id: skillId, discipline:"shaolin", minimum_grade_value:-4, studied:false };
const requests = [];
globalThis.refreshed = [];
let state = "ready";
globalThis.historyClient = createClient("https://fixture.invalid", "fixture", {
  auth: { persistSession: false, autoRefreshToken: false },
  global: {
    fetch: async (input, init) => {
      const url = new URL(input);
      requests.push({ url, init });
      if (url.pathname === "/rest/v1/rpc/list_form_curriculum") {
        if (state === "missing") return Response.json({code:"PGRST202"},{status:404});
        return Response.json([row], { headers: { "content-range": "0-0/1" } });
      }
      if (state === "denied") return Response.json({code:"42501"},{status:403});
      return new Response(null, {status:204});
    },
  },
});
assert.deepEqual(await getFormCurriculum(), [row]);
assert.match(requests.at(-1).init.headers.get("prefer"), /count=exact/);
state = "missing";
assert.equal(await getFormCurriculum(), null);
state = "ready";
globalThis.historyClient.auth.getUser = async () => ({data:{user:null}});
assert.equal(await setFormStudied(skillId,true), false);
globalThis.historyClient.auth.getUser = async () => ({data:{user:{id:"owner"}}});
assert.equal(await setFormStudied("malformed",true), false);
assert.equal(await setFormStudied(skillId,"false"), false);
assert.equal(requests.length, 2);
assert.equal(await setFormStudied(skillId,true), true);
const insert = requests.at(-1);
assert.equal(insert.url.pathname, "/rest/v1/studied_forms");
assert.equal(insert.init.method,"POST");
assert.deepEqual(JSON.parse(insert.init.body), {user_id:"owner",skill_id:skillId});
assert.match(insert.init.headers.get("prefer"), /resolution=ignore-duplicates/);
assert.equal(await setFormStudied(skillId,false), true);
assert.equal(requests.at(-1).init.method, "DELETE");
assert.equal(requests.at(-1).url.searchParams.get("user_id"), "eq.owner");
assert.equal(requests.at(-1).url.searchParams.get("skill_id"), "eq."+skillId);
state = "denied";
assert.equal(await setFormStudied(skillId,true),false);
assert.deepEqual(globalThis.refreshed, ["/library","/progress","/library","/progress"]);
console.log("PASS · spunte personali, sessione, conferma, revoca e aggiornamento delle due pagine");
