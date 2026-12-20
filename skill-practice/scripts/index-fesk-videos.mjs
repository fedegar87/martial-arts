// I link non in elenco arrivano da stdin, mai da Git. Una riga per video:
// ID o URL YouTube | titolo di Studio | durata m:ss | data facoltativa.
// node --env-file=.env.local scripts/index-fesk-videos.mjs [--apply]
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { extractYouTubeId } from "../src/lib/youtube.ts";

const series = [
  ["23 Tui Fa Ti Szu Lu", "0:54", "Tui Fa Lu 4", "tui_fa"],
  ["24 Tui Fa Ti Wu Lu", "0:45", "Tui Fa Lu 5", "tui_fa"],
  ["25 Po Chi Ti I Lu", "1:35", "Po Chi 1 (Lu-Tao)", "po_chi"],
  ["26 Po Chi Ti Ehr Lu", "1:28", "Po Chi 2 (Lu-Tao)", "po_chi"],
  ["27 Po Chi Ti San Lu", "1:14", "Po Chi 3 (Lu-Tao)", "po_chi"],
  ["28 Po Chi Ti Szu Lu", "1:22", "Po Chi 4 (Lu-Tao)", "po_chi"],
  ["29 Po Chi Ti Wu Lu", "1:24", "Po Chi 5 (Lu-Tao)", "po_chi"],
  ["32 Po Chi Ti Pa Lu", "1:09", "Po Chi 8 (Lu-Tao)", "po_chi"],
  ["33 Po Chi Ti Chiu Lu", "1:26", "Po Chi 9 (Lu-Tao)", "po_chi"],
  // I titoli di aprile e maggio coincidono. La durata distingue le esecuzioni.
  ["Pang Fa Ti I Lu", "1:04", "Pang Fa 1 Lu", "armi_forma", "1:54"],
  ["Pang Fa Ti Ehr Lu", "0:56", "Pang Fa 2 Lu", "armi_forma", "1:30"],
];

function planUpdates(input, rows) {
  function findVideo(title, duration) {
    const matches = input.filter(([, t, d]) => t === title && d === duration);
    const id = matches.length === 1 && extractYouTubeId(matches[0][0]);
    if (!id) throw new Error(`Filmato assente o ambiguo per ${title} (${duration})`);
    return id;
  }

  const used = new Set();
  return series.map(([title, duration, name, category, primaryDuration]) => {
    const id = findVideo(title, duration);
    if (used.has(id)) throw new Error(`Filmato ripetuto per ${name}`);
    used.add(id);
    const matches = rows.filter(r => r.name === name && r.category === category);
    if (matches.length !== 1) throw new Error(`Scheda assente o ambigua per ${name}`);
    const row = matches[0];
    const column = primaryDuration ? "secondary_video_url" : "video_url";
    if (primaryDuration && extractYouTubeId(row.video_url) !== findVideo(title, primaryDuration)) {
      throw new Error(`Video principale inatteso per ${name}`);
    }
    const current = row[column];
    if (extractYouTubeId(current ?? "") === id) return null;
    if (current && current !== "https://www.youtube.com/watch?v=PLACEHOLDER") {
      throw new Error(`Campo già occupato per ${name}`);
    }
    if (rows.some(r => [r.video_url, r.secondary_video_url].some(url => extractYouTubeId(url ?? "") === id))) {
      throw new Error(`Filmato già associato altrove per ${name}`);
    }
    return { row, column, url: `https://www.youtube.com/watch?v=${id}` };
  }).filter(Boolean);
}

async function main() {
  const input = readFileSync(0, "utf8").trim().split(/\r?\n/).map(line =>
    line.split("|").map(value => value.trim()),
  );
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: school } = await db.from("schools").select("id")
    .eq("name", 'FESK — Federazione Europea Scuola Kung Fu "Fong Ttai"').single().throwOnError();

  async function pending() {
    const { data, count } = await db.from("skills")
      .select("id,name,category,video_url,secondary_video_url", { count: "exact" })
      .eq("school_id", school.id).eq("discipline", "shaolin").eq("is_extra", false)
      .throwOnError();
    if (count !== data.length) throw new Error("Lettura del programma incompleta");
    return planUpdates(input, data);
  }

  const changes = await pending();
  console.log(`${changes.length} collegamenti da aggiungere su ${series.length}`);
  if (!process.argv.includes("--apply")) return;

  for (const { row, column, url } of changes) {
    // Impedisce di sovrascrivere una modifica intervenuta dopo la verifica.
    let update = db.from("skills").update({ [column]: url })
      .eq("school_id", school.id).eq("discipline", "shaolin").eq("is_extra", false)
      .eq("id", row.id).eq("name", row.name).eq("category", row.category)
      .eq("video_url", row.video_url);
    update = row.secondary_video_url === null
      ? update.is("secondary_video_url", null)
      : update.eq("secondary_video_url", row.secondary_video_url);
    await update.select("id").single().throwOnError();
    console.log(`${row.name} · ${column === "video_url" ? "principale" : "secondario"}`);
  }
  if ((await pending()).length) throw new Error("Verifica finale incompleta");
  console.log("Tutti i collegamenti sono presenti.");
}

main().catch(error => {
  console.error(error.code ?? error.message);
  process.exitCode = 1;
});
