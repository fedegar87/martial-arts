import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { CurriculumForm } from "@/lib/studied-forms";

// null = migrazione non ancora attiva. Un errore non equivale a zero spunte.
export async function getFormCurriculum() {
  return readCurriculum().catch((error) => {
    console.error("Form curriculum unavailable", error);
    return undefined;
  });
}

async function readCurriculum(): Promise<CurriculumForm[] | null> {
  const db = await createClient();
  const { data, count, error } = await db.rpc(
    "list_form_curriculum",
    {},
    { count: "exact" },
  );
  if (error?.code === "PGRST202") return null;
  if (error || !Array.isArray(data) || count !== data.length) {
    throw new Error("Lettura del programma incompleta", { cause: error });
  }
  return data as CurriculumForm[];
}
