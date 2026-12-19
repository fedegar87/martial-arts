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
  entryPoints: [path.join(app, "src/lib/queries/practice-history.ts")],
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
          { filter: /^(server-only|@\/lib\/supabase\/server)$/ },
          (args) => ({ path: args.path, namespace: "fixture" }),
        );
        builder.onLoad({ filter: /.*/, namespace: "fixture" }, () => ({
          contents:
            "export const createClient = async () => globalThis.historyClient;",
        }));
      },
    },
  ],
});
const { getPracticeHistory } = await import(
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
