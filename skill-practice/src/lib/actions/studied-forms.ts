"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function setFormStudied(skillId: string, studied: boolean) {
  if (
    typeof skillId !== "string" ||
    !UUID.test(skillId) ||
    typeof studied !== "boolean"
  ) return false;

  const db = await createClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return false;

  // RLS controlla anche scuola, disciplina e categoria. Una richiesta ripetuta
  // deve lasciare la spunta nello stesso stato e conservare la data originale.
  const key = { user_id: user.id, skill_id: skillId };
  const table = db.from("studied_forms");
  const { error } = studied
    ? await table.upsert(key, {
        onConflict: "user_id,skill_id",
        ignoreDuplicates: true,
      })
    : await table.delete().match(key);
  if (error) return false;

  revalidatePath("/library");
  revalidatePath("/progress");
  return true;
}
