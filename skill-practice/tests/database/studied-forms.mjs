import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = fileURLToPath(new URL("../../", import.meta.url));
const requireSql = createRequire(path.join(app, "test-results/sql-tools/package.json"));
const { PGlite } = requireSql("@electric-sql/pglite");
const db = new PGlite();
const rows = async (sql, ...args) => (await db.query(sql, args)).rows;
const first = async (...args) => (await rows(...args))[0];
const login = async (id) => {
  await db.exec("RESET ROLE");
  await rows("SELECT set_config('request.jwt.claim.sub',$1,false),set_config('request.jwt.claim.role','authenticated',false)", id);
  await db.exec("SET ROLE authenticated");
};
const catalog = () => rows("SELECT * FROM public.list_form_curriculum()");
const mark = (user, skill) => rows(
  "INSERT INTO public.studied_forms(user_id,skill_id) VALUES ($1,$2) ON CONFLICT (user_id,skill_id) DO NOTHING", user, skill,
);
try {
  await db.exec(`
    CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role BYPASSRLS;
    CREATE SCHEMA auth;
    CREATE TABLE auth.users(id uuid PRIMARY KEY DEFAULT gen_random_uuid(), email text, raw_user_meta_data jsonb DEFAULT '{}');
    CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$ SELECT NULLIF(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    CREATE FUNCTION auth.role() RETURNS text LANGUAGE sql STABLE AS $$ SELECT COALESCE(NULLIF(current_setting('request.jwt.claim.role', true), ''), 'service_role') $$;
    GRANT USAGE ON SCHEMA public,auth TO authenticated, anon;
  `);
  const directory = path.join(app, "supabase/migrations");
  for (const file of (await fs.readdir(directory)).filter(f => f.endsWith(".sql")).sort()) {
    if (file.startsWith("0059_")) await db.exec("GRANT SELECT ON ALL TABLES IN SCHEMA public TO authenticated");
    try { await db.exec(await fs.readFile(path.join(directory, file), "utf8")); }
    catch (error) { throw new Error(`${file}: ${error.message}`); }
  }
  const school = (await first("SELECT school_id FROM public.access_groups LIMIT 1")).school_id;
  async function provision(email, tai) {
    await rows("SELECT * FROM public.bulk_upsert_user_invites($1::jsonb,$2::uuid)",
      JSON.stringify([{ email, level_shaolin: -1, level_taichi: tai }]), school);
    return (await first("INSERT INTO auth.users(email) VALUES ($1) RETURNING id",email)).id;
  }
  const me = await provision("stage@example.test", 0);
  const other = await provision("other@example.test", -1);
  const shuang = await rows("SELECT id FROM skills WHERE name IN ('Shuang Kuei 1','Shuang Kuei 2')");
  assert.equal(shuang.length, 2);
  const tai = await first("SELECT id FROM skills WHERE discipline='taichi' AND category='forme'");
  const kick = await first("SELECT id FROM skills WHERE category='tui_fa'");
  const foreign = await first("INSERT INTO schools(name) VALUES ('Other') RETURNING id");
  const add = (schoolId, extra) => first(`INSERT INTO skills
    (school_id,name,category,discipline,practice_mode,video_url,minimum_grade_value,display_order,is_extra)
    VALUES ($1,'Other form','forme','shaolin','solo','',-2,0,$2) RETURNING id`,schoolId,extra);
  const foreignForm = await add(foreign.id, false);
  const extra = await add(school, true);
  await db.exec("SET ROLE anon");
  await assert.rejects(catalog(), /permission denied/);
  await login(me);
  const initial = await catalog();
  assert.equal(initial.length, 41);
  assert.ok(initial.every(row => !row.studied && row.discipline === "shaolin"));
  assert.deepEqual(Object.keys(initial[0]), ["skill_id","discipline","minimum_grade_value","studied"]);
  for (const invalid of [kick, tai, foreignForm, extra]) {
    await assert.rejects(mark(me, invalid.id), /row-level security/);
  }
  await assert.rejects(mark(other, shuang[0].id), /row-level security/);
  for (const { id } of shuang) {
    await mark(me, id);
    await mark(me, id);
    assert.deepEqual(await rows("SELECT * FROM skills WHERE id=$1", id), []);
  }
  const marked = await catalog();
  assert.deepEqual(marked.filter(row => row.studied).map(row => row.minimum_grade_value), [-4,-4]);
  assert.ok(marked.some(row => row.minimum_grade_value === -2));
  assert.deepEqual(await rows("SELECT * FROM practice_logs"), []);
  assert.equal((await first("SELECT assigned_level_shaolin FROM user_profiles WHERE id=$1",me)).assigned_level_shaolin, -1);
  await login(other);
  assert.equal((await catalog()).length, 60);
  assert.deepEqual(await rows("SELECT * FROM studied_forms"), []);
  assert.deepEqual(await rows("DELETE FROM studied_forms RETURNING *"), []);
  await login(me);
  assert.equal((await rows("SELECT * FROM studied_forms")).length, 2);
  await rows("DELETE FROM studied_forms WHERE user_id=$1 AND skill_id=$2", me, shuang[0].id);
  assert.equal((await catalog()).filter(row => row.studied).length, 1);
  await db.exec("RESET ROLE");
  await rows("SELECT set_config('request.jwt.claim.sub','',false),set_config('request.jwt.claim.role','service_role',false)");
  await rows("UPDATE user_profiles SET assigned_level_shaolin = -2 WHERE id=$1",me);
  await login(me);
  assert.deepEqual((await catalog()).filter(row => row.studied).map(row => row.skill_id), [shuang[1].id]);
  console.log("OK • programma completo, stage, isolamento, revoca e cambio di grado");
} finally {
  await db.close();
}
