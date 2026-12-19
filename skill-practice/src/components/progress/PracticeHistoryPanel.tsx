"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Disclosure } from "@/components/primitives/Disclosure";
import { FormSelect } from "@/components/primitives/FormSelect";
import { SegmentedNav } from "@/components/primitives/SegmentedNav";
import { Button } from "@/components/ui/button";
import {
  historyFilter,
  historyHref,
  type PracticeHistory,
} from "@/lib/practice-history";
import { formatHistoryDate } from "@/lib/history-labels";
import { HistoryTimeline } from "./HistoryTimeline";
import { HistoryAreas } from "./HistoryAreas";
import { HistorySkills } from "./HistorySkills";

export function PracticeHistoryPanel({
  history,
}: {
  history: PracticeHistory;
}) {
  const tr = useTranslations("ui");
  const router = useRouter();
  const [pending, start] = useTransition();
  const { filter, range, days, forms, partial } = history;
  const { mode, key, first, today, previous, next } = range;
  const format = (date: string, compact = false) =>
    formatHistoryDate(date, tr("locale"), compact);
  const title =
    mode === "all"
      ? first
        ? tr("historyRange", { p0: format(first), p1: format(today) })
        : tr("historyAll")
      : format(key);
  const boundary =
    mode === "all"
      ? null
      : today.startsWith(key)
        ? tr("historyUntil", { p0: format(today, true) })
        : first?.startsWith(key)
          ? tr("historyFrom", { p0: format(first, true) })
          : null;
  const navigate = (url: string) =>
    start(() => router.replace(url, { scroll: false }));
  const arrow = (destination: string | null, back: boolean) => {
    const Icon = back ? ChevronLeft : ChevronRight;
    const label = tr(back ? "previousPeriod" : "nextPeriod");
    const className =
      "grid size-12 shrink-0 place-items-center rounded-lg hover:bg-muted disabled:opacity-30";
    return destination ? (
      <Link
        className={className}
        href={historyHref(destination, filter)}
        scroll={false}
        prefetch={false}
        replace
        aria-label={label}
      >
        <Icon className="size-5" aria-hidden />
      </Link>
    ) : (
      <button disabled type="button" aria-label={label} className={className}>
        <Icon className="size-5" aria-hidden />
      </button>
    );
  };

  return (
    <div className="space-y-3" aria-busy={pending}>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <SegmentedNav
          fullWidth
          compact
          wrapLabels
          replace
          scroll={false}
          ariaLabel={tr("historyPeriod")}
          className="sm:flex-1 [&_a]:min-h-12 [&_a]:px-1 [&_a]:text-xs [&_a]:normal-case [&_a]:tracking-normal"
          items={[
            {
              label: tr("month"),
              href: historyHref(range.month, filter),
              active: mode === "month",
            },
            {
              label: tr("historyYear"),
              href: historyHref(range.year, filter),
              active: mode === "year",
            },
            {
              label: tr("historyAll"),
              href: historyHref("all", filter),
              active: mode === "all",
            },
          ]}
        />
        <FormSelect
          aria-label={tr("discipline")}
          value={filter}
          disabled={pending}
          className="min-h-12 text-sm"
          onChange={(event) =>
            navigate(historyHref(key, historyFilter(event.target.value)))
          }
        >
          <option value="all">
            {tr("shaolin")} + {tr("taichi")}
          </option>
          <option value="shaolin">{tr("shaolin")}</option>
          <option value="taichi">{tr("taichi")}</option>
        </FormSelect>
      </div>
      <div className="flex min-h-12 items-center justify-between gap-2">
        {mode !== "all" && arrow(previous, true)}
        <div role="status" className="mx-auto text-center">
          <p className="font-heading text-xl leading-tight font-semibold first-letter:uppercase">
            {title}
          </p>
          {boundary && (
            <p className="text-sm text-muted-foreground">{boundary}</p>
          )}
          <span className="sr-only">
            {tr("historyDayCount", { count: days })} ·{" "}
            {tr("historyFormCount", { count: forms })}
          </span>
        </div>
        {mode !== "all" && arrow(next, false)}
      </div>
      {days === 0 ? (
        <div className="space-y-4 rounded-xl border bg-card p-6 text-center">
          <p>
            {tr(
              first
                ? "historyEmpty"
                : filter === "all"
                  ? "historyStart"
                  : "historyNoDiscipline",
            )}
          </p>
          {first || filter !== "all" ? (
            <Button asChild variant="outline">
              <Link href={historyHref("all", first ? filter : "all")}>
                {tr("historyAll")}
              </Link>
            </Button>
          ) : (
            <Button asChild variant="outline">
              <Link href="/today">{tr("goTraining")}</Link>
            </Button>
          )}
        </div>
      ) : (
        <>
          {partial && (
            <p className="text-sm text-muted-foreground">
              {tr("historyPartial")}
            </p>
          )}
          <div className="@container">
            <div
              className={
                history.items.length
                  ? "grid gap-3 @min-[38rem]:grid-cols-2"
                  : ""
              }
            >
              <HistoryTimeline history={history} />
              {history.items.length > 0 && (
                <HistoryAreas
                  areas={history.areas}
                  days={days}
                  other={history.other}
                />
              )}
            </div>
          </div>
          <HistorySkills
            key={key + filter}
            history={history}
            close={() => navigate(historyHref(key, filter))}
          />
          <Disclosure title={tr("historyGuide")}>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>{tr("historyGuideCounts")}</p>
              <p>{tr("historyGuideChart")}</p>
              <p>{tr("historyGuideAreas")}</p>
              <p>{tr("historyGuideGroups")}</p>
            </div>
          </Disclosure>
        </>
      )}
    </div>
  );
}
