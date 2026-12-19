import "server-only";
import { createClient } from "@/lib/supabase/server";
import {
  historyAccumulator,
  historyFilter,
  historyWindow,
  type HistoryLog,
  type HistoryParams,
} from "@/lib/practice-history";
import { localDateKey } from "@/lib/date";

const meaningful = "completed.eq.true,reps_done.gt.0";

// A project can cap the returned rows below the requested page size.
export async function readPracticePages<T>(
  read: (
    offset: number,
    end: number,
  ) => PromiseLike<{
    data: unknown[] | null;
    count: number | null;
    error: { message: string } | null;
  }>,
  accept: (row: T) => void,
) {
  let offset = 0;
  let total = 0;
  do {
    const { data, error, count } = await read(offset, offset + 999);
    if (error || !data || (offset === 0 && count === null)) {
      throw new Error("Impossibile leggere lo storico della pratica", {
        cause: error,
      });
    }
    if (offset === 0) total = count ?? 0;
    if (data.length === 0 && offset < total) {
      throw new Error("Lo storico è cambiato durante la lettura");
    }
    for (const row of data) accept(row as T);
    offset += data.length;
  } while (offset < total);
}

export async function getPracticeHistory(
  userId: string,
  params: HistoryParams,
) {
  const db = await createClient();
  const today = localDateKey();
  const filter = historyFilter(params.discipline);
  const firstQuery = db
    .from("practice_logs")
    .select(filter === "all" ? "date" : "date,skill:skills!inner(discipline)")
    .eq("user_id", userId)
    .or(meaningful)
    .lte("date", today)
    .order("date")
    .limit(1);
  if (filter !== "all") firstQuery.eq("skill.discipline", filter);
  const { data: first, error } = await firstQuery.maybeSingle<{
    date: string;
  }>();
  if (error)
    throw new Error("Impossibile leggere la prima pratica", { cause: error });

  const range = historyWindow(params.period, first?.date ?? null, today);
  const summary = historyAccumulator(
    range,
    filter,
    typeof params.skill === "string" ? params.skill : undefined,
  );
  if (!first) return summary.result();

  // A left join keeps the day of a now-hidden skill. Only visible skills can
  // be attributed to a specific discipline or produce a name or detail link.
  const relation = filter === "all" ? "skills" : "skills!inner";
  await readPracticePages<HistoryLog>((offset, end) => {
    const query = db
      .from("practice_logs")
      .select(
        `date,skill_id,completed,reps_done,skill:${relation}(id,name,discipline,category)`,
        { count: offset === 0 ? "exact" : undefined },
      )
      .eq("user_id", userId)
      .or(meaningful)
      .gte("date", range.from)
      .lte("date", range.to)
      .order("date")
      .order("skill_id")
      .range(offset, end);
    if (filter !== "all") query.eq("skill.discipline", filter);
    return query;
  }, summary.add);
  return summary.result();
}
