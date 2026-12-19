import { addDaysToDateKey, isDateKey } from "./date.ts";
import {
  isPracticeActivityLog,
  type PracticeActivityLog,
} from "./progress-logic.ts";
import { isFormCategory } from "./session-progress.ts";
import type { Discipline, Skill, SkillCategory } from "./types";

export type HistoryFilter = Discipline | "all";
export type HistoryParams = Record<string, string | string[] | undefined>;
export type HistorySkill = Pick<
  Skill,
  "id" | "name" | "discipline" | "category"
>;
export type HistoryLog = PracticeActivityLog & { skill: HistorySkill | null };

export const areaKeys = {
  all: ["bare", "tui_fa", "weapons", "applications", "chi_kung"],
  shaolin: ["bare", "tui_fa", "weapons", "po_chi", "chin_na"],
  taichi: ["bare", "hands", "weapons", "chin_na", "chi_kung"],
} as const;
export type HistoryArea = (typeof areaKeys)[HistoryFilter][number] | "other";

export function practiceArea(
  category: SkillCategory,
  filter: HistoryFilter,
): HistoryArea {
  switch (category) {
    case "forme":
      return "bare";
    case "armi_forma":
    case "armi_combattimento":
      return "weapons";
    case "preparatori":
      return "other";
    case "tue_shou":
    case "ta_lu":
      return filter === "all" ? "applications" : "hands";
    case "po_chi":
    case "chin_na":
      return filter === "all" ? "applications" : category;
    default:
      return category;
  }
}

export function historyFilter(value: HistoryParams[string]): HistoryFilter {
  return value === "shaolin" || value === "taichi" ? value : "all";
}

function shiftMonth(month: string, delta: number) {
  const date = new Date(`${month}-01T00:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + delta);
  return date.toISOString().slice(0, 7);
}

export function historyWindow(
  raw: HistoryParams[string],
  first: string | null,
  today: string,
) {
  const start = first ?? today;
  const valid =
    typeof raw === "string" &&
    ((raw.length === 4 && isDateKey(raw + "-01-01")) ||
      (raw.length === 7 && isDateKey(raw + "-01")));
  const fallback = today.slice(
    0,
    start.slice(0, 7) === today.slice(0, 7) ? 7 : 4,
  );
  const requested = valid ? raw : fallback;
  const earliest = start.slice(0, requested.length);
  const latest = today.slice(0, requested.length);
  const key =
    raw === "all"
      ? "all"
      : requested < earliest
        ? earliest
        : requested > latest
          ? latest
          : requested;
  const mode = key === "all" ? "all" : key.length === 4 ? "year" : "month";
  const month =
    mode === "month"
      ? key
      : mode === "all" || today.startsWith(key)
        ? today.slice(0, 7)
        : key + "-12";
  const year = month.slice(0, 4);
  const shift = (delta: number) =>
    mode === "month"
      ? shiftMonth(month, delta)
      : String(Number(year) + delta).padStart(4, "0");
  const from =
    mode === "all" || start.startsWith(key)
      ? start
      : mode === "year"
        ? key + "-01-01"
        : key + "-01";
  const to =
    mode === "all" || today.startsWith(key)
      ? today
      : mode === "year"
        ? key + "-12-31"
        : addDaysToDateKey(shift(1) + "-01", -1);
  return {
    key,
    mode,
    first,
    today,
    from,
    to,
    month,
    year,
    previous: mode !== "all" && key > earliest ? shift(-1) : null,
    next: mode !== "all" && key < latest ? shift(1) : null,
  } as const;
}

export type HistoryWindow = ReturnType<typeof historyWindow>;

export function historyHref(
  key: string,
  filter: HistoryFilter,
  skill?: string,
) {
  const params = new URLSearchParams({ period: key });
  if (filter !== "all") params.set("discipline", filter);
  if (skill) params.set("skill", skill);
  return "/progress?" + params.toString();
}

function periodKeys(range: HistoryWindow) {
  if (range.mode === "all") {
    const year = Number(range.from.slice(0, 4));
    return Array.from({ length: Number(range.year) - year + 1 }, (_, i) =>
      String(year + i).padStart(4, "0"),
    );
  }
  const end = new Date(range.month + "-01T00:00:00Z");
  end.setUTCMonth(end.getUTCMonth() + 1, 0);
  const length = range.mode === "year" ? 12 : end.getUTCDate();
  return Array.from(
    { length },
    (_, i) => range.key + "-" + String(i + 1).padStart(2, "0"),
  );
}

type Bucket = { dates: Set<string>; forms: Set<string>; skills: Set<string> };
type SkillStats = { skill: HistorySkill; days: number; last: string };
export type SkillDate = { date: string; reps: number };

// The query orders by (date, skill_id). Keep only aggregates and the open skill's detail.
export function historyAccumulator(
  range: HistoryWindow,
  filter: HistoryFilter,
  selectedId?: string,
) {
  const dates = new Set<string>();
  const skills = new Map<string, SkillStats>();
  const buckets = new Map<string, Bucket>();
  const areas = new Map<HistoryArea, Set<string>>();
  const detail: SkillDate[] = [];
  let partial = false;

  function add(row: HistoryLog) {
    const { date, skill } = row;
    if (date < range.from || date > range.to || !isPracticeActivityLog(row))
      return;
    if (filter !== "all" && skill?.discipline !== filter) return;
    const key = date.slice(
      0,
      range.mode === "all" ? 4 : range.mode === "year" ? 7 : 10,
    );
    const bucket = buckets.get(key) ?? {
      dates: new Set<string>(),
      forms: new Set<string>(),
      skills: new Set<string>(),
    };
    buckets.set(key, bucket);
    bucket.dates.add(date);
    dates.add(date);
    if (!skill) {
      // The practice date belongs to the user even if access to its content changed.
      partial = true;
      return;
    }

    const stats = skills.get(skill.id) ?? { skill, days: 0, last: "" };
    if (stats.last === date) return;
    stats.days++;
    stats.last = date;
    skills.set(skill.id, stats);
    if (isFormCategory(skill.category)) bucket.forms.add(skill.id);
    if (range.mode === "month") bucket.skills.add(skill.id);
    if (skill.id === selectedId) detail.push({ date, reps: row.reps_done });

    const area = practiceArea(skill.category, filter);
    const active = areas.get(area) ?? new Set<string>();
    active.add(date);
    areas.set(area, active);
  }

  function result() {
    const items = [...skills.values()].sort(
      (a, b) =>
        b.days - a.days ||
        b.last.localeCompare(a.last) ||
        a.skill.name.localeCompare(b.skill.name) ||
        a.skill.id.localeCompare(b.skill.id),
    );
    const parts = periodKeys(range).map((key) => {
      const bucket = buckets.get(key);
      return {
        key,
        before: !!range.first && key < range.first.slice(0, key.length),
        future: key > range.today.slice(0, key.length),
        days: bucket?.dates.size ?? 0,
        forms: bucket?.forms.size ?? 0,
        skills: [...(bucket?.skills ?? [])],
      };
    });
    return {
      range,
      filter,
      partial,
      parts,
      items,
      days: dates.size,
      forms: items.filter((item) => isFormCategory(item.skill.category)).length,
      areas: areaKeys[filter].map((area) => ({
        area,
        days: areas.get(area)?.size ?? 0,
      })),
      other: areas.get("other")?.size ?? 0,
      selected:
        selectedId && skills.has(selectedId)
          ? { id: selectedId, dates: detail.slice().reverse() }
          : null,
    };
  }
  return { add, result };
}

export type PracticeHistory = ReturnType<
  ReturnType<typeof historyAccumulator>["result"]
>;
