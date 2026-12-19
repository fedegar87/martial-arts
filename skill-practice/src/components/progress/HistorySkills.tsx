import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { HistorySheet } from "./HistorySheet";
import { formatHistoryDate } from "@/lib/history-labels";
import { isFormCategory } from "@/lib/session-progress";
import {
  historyHref,
  type PracticeHistory,
  type SkillDate,
} from "@/lib/practice-history";

type Props = { history: PracticeHistory; close: () => void };
type Item = PracticeHistory["items"][number];

export function HistorySkills({ history, close }: Props) {
  const tr = useTranslations("ui");
  const { items, filter, range, forms, selected } = history;
  const current = items.find((item) => item.skill.id === selected?.id);
  const [formsOnly, setFormsOnly] = useState(
    !current || isFormCategory(current.skill.category),
  );
  const [expanded, setExpanded] = useState(!!selected);
  const previous = useRef<HTMLAnchorElement>(null);
  const hasOther = items.length > forms;
  const onlyForms = forms > 0 && formsOnly;
  const list = onlyForms
    ? items.filter((item) => isFormCategory(item.skill.category))
    : items;
  if (!items.length) return null;

  return (
    <section
      className="rounded-xl border bg-card px-3 py-1 sm:px-4"
      aria-labelledby="history-skills"
    >
      <div className="flex min-h-14 flex-wrap items-center justify-between gap-x-2">
        <h2 className="py-2 text-xl font-semibold" id="history-skills">
          {tr(onlyForms ? "historyFormList" : "historySkillList")}
        </h2>
        {forms > 0 && hasOther && (
          <button
            type="button"
            className="tap-feedback min-h-12 text-sm text-primary"
            onClick={() => {
              setFormsOnly(!formsOnly);
              setExpanded(false);
            }}
          >
            {tr(onlyForms ? "historyShowAll" : "historyOnlyForms")}
          </button>
        )}
      </div>
      <ul id="history-exercises">
        {list.slice(0, expanded ? list.length : 3).map(({ skill, days }) => (
          <li key={skill.id} className="border-t">
            <Link
              href={historyHref(range.key, filter, skill.id)}
              prefetch={false}
              scroll={false}
              replace
              aria-haspopup="dialog"
              onClick={(event) => {
                previous.current = event.currentTarget;
              }}
              className="tap-feedback flex min-h-14 items-center gap-2 py-2 hover:text-primary"
            >
              <span className="min-w-0 flex-1 leading-snug wrap-anywhere">
                {skill.name}
                {filter === "all" && (
                  <span className="block text-sm text-muted-foreground">
                    {tr(skill.discipline)}
                  </span>
                )}
              </span>
              <span className="text-sm tabular-nums">
                {tr("historyDayCount", { count: days })}
              </span>
              <ChevronRight
                className="size-4 shrink-0 text-muted-foreground"
                aria-hidden
              />
            </Link>
          </li>
        ))}
      </ul>
      {list.length > 3 && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="history-exercises"
          className="tap-feedback min-h-12 w-full border-t text-sm text-primary"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded
            ? tr("historyCollapse")
            : tr("historyExpand", { count: list.length })}
        </button>
      )}
      {current && selected && (
        <HistorySheet
          title={current.skill.name}
          onClose={close}
          returnFocus={() => previous.current?.focus({ preventScroll: true })}
        >
          <SkillDetail item={current} dates={selected.dates} />
        </HistorySheet>
      )}
    </section>
  );
}

function SkillDetail({ item, dates }: { item: Item; dates: SkillDate[] }) {
  const tr = useTranslations("ui");
  const { skill, days, last } = item;
  const form = isFormCategory(skill.category);
  const months = new Map<string, SkillDate[]>();
  let total = 0;
  let missing = 0;
  for (const entry of dates) {
    total += entry.reps;
    if (!entry.reps) missing++;
    const key = entry.date.slice(0, 7);
    if (!months.has(key)) months.set(key, []);
    months.get(key)?.push(entry);
  }

  return (
    <>
      <p>
        {tr(skill.discipline)} · {tr("historyDayCount", { count: days })}
      </p>
      <p className="text-muted-foreground">
        {tr("historyLast", { p0: formatHistoryDate(last, tr("locale")) })}
      </p>
      {form && (
        <div className="mt-3 space-y-1">
          {total > 0 && (
            <p className="font-medium text-primary">
              {tr("historyRecorded", { count: total })}
            </p>
          )}
          {missing > 0 && <p>{tr("historyMissing", { count: missing })}</p>}
          {total > 0 && (
            <p className="text-muted-foreground">{tr("historyRepCaution")}</p>
          )}
        </div>
      )}
      <Link
        href={`/skill/${skill.id}`}
        className="inline-flex min-h-12 items-center text-primary"
        prefetch={false}
      >
        {tr("historyOpenSkill")}
        <ChevronRight className="size-4" aria-hidden />
      </Link>
      {[...months].map(([month, entries]) => (
        <details key={month} className="border-t" open={months.size === 1}>
          <summary className="cursor-pointer py-4">
            {formatHistoryDate(month, tr("locale"))} ·{" "}
            {tr("historyDayCount", { count: entries.length })}
          </summary>
          {entries.map(({ date, reps }) => (
            <Link
              key={date}
              href={`/calendar?view=month&date=${date}`}
              prefetch={false}
              className="flex min-h-12 items-center gap-2 hover:text-primary"
            >
              <span className="flex-1">
                {formatHistoryDate(date, tr("locale"), true)}
              </span>
              {form && (
                <span className="text-muted-foreground">
                  {tr("historyReps", { count: reps })}
                </span>
              )}
              <ChevronRight className="size-4" aria-hidden />
            </Link>
          ))}
        </details>
      ))}
    </>
  );
}
