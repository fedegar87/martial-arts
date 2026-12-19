import { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { SheetClose } from "@/components/ui/sheet";
import { HistorySheet } from "./HistorySheet";
import { formatHistoryDate } from "@/lib/history-labels";
import { historyHref, type PracticeHistory } from "@/lib/practice-history";
import { cn } from "@/lib/utils";

type Metric = "days" | "forms";
type Props = { history: PracticeHistory };

export function HistoryTimeline({ history }: Props) {
  const tr = useTranslations("ui");
  const [metric, setMetric] = useState<Metric>("days");
  const { range, parts, filter, items } = history;
  const monthly = range.mode === "month";
  const label = tr(
    monthly
      ? "historyDates"
      : range.mode === "year"
        ? "historyMonths"
        : "historyYears",
  );
  const names = new Map(items.map(({ skill }) => [skill.id, skill]));
  const peak = Math.max(...parts.map((p) => p[metric]));
  const step = peak <= 10 ? 2 : peak <= 40 ? 10 : 50;
  const max = Math.ceil(peak / step) * step;
  const strip = monthly && metric === "days";
  const currentLabel = (key: string) =>
    formatHistoryDate(key, tr("locale"), true);

  return (
    <section
      aria-label={tr("historyMetric")}
      className="flex min-w-0 flex-col gap-4 rounded-xl border bg-card px-3 pt-4 sm:px-4"
    >
      <div
        className="grid grid-cols-2 border-b"
        role="group"
        aria-label={tr("historyMetric")}
      >
        {(["days", "forms"] as const).map((key) => (
          <button
            type="button"
            key={key}
            aria-pressed={metric === key}
            onClick={() => setMetric(key)}
            className="tap-feedback flex flex-col items-center gap-1 border-b-2 border-transparent pb-3 text-center text-sm aria-pressed:border-primary aria-pressed:text-primary"
          >
            <span className="font-heading text-4xl font-semibold tabular-nums">
              {history[key]}
            </span>
            {tr(key === "days" ? "practiceDays" : "historyForms")}
          </button>
        ))}
      </div>
      {!peak ? (
        <p className="my-auto py-6 text-center text-muted-foreground">
          {tr("historyNoForms")}
        </p>
      ) : (
        <div
          className="flex min-h-32 flex-1 items-stretch pt-3 pb-6"
          aria-hidden={monthly || undefined}
        >
          {!strip && (
            <div className="relative mr-2 w-6 shrink-0 text-right font-mono text-xs text-muted-foreground">
              {[0, 0.5, 1].map((f) => (
                <span
                  className="absolute right-0 translate-y-1/2"
                  key={f}
                  style={{ bottom: f * 100 + "%" }}
                >
                  {max * f}
                </span>
              ))}
            </div>
          )}
          <div
            className={cn(
              "relative flex flex-1",
              strip && "h-12 self-center gap-0.5",
            )}
          >
            {!strip &&
              [0, 0.5, 1].map((f) => (
                <span
                  className="pointer-events-none absolute inset-x-0 border-t border-dashed border-foreground/20"
                  key={f}
                  style={{ bottom: f * 100 + "%" }}
                />
              ))}
            {parts.map((p, i) => {
              const ongoing = !monthly && range.today.startsWith(p.key);
              const tick = monthly
                ? i % 7 === 0 && i < parts.length - 1
                  ? i + 1
                  : ""
                : range.mode === "year"
                  ? i % 2 === 0
                    ? currentLabel(p.key).slice(0, 3)
                    : ""
                  : i % Math.ceil(parts.length / 5) === 0
                    ? p.key
                    : "";
              const note =
                currentLabel(p.key) +
                " · " +
                tr(metric === "days" ? "historyDayCount" : "historyFormCount", {
                  count: p[metric],
                });
              const content = (
                <>
                  <span
                    className={cn(
                      "rounded-t-sm bg-primary group-focus-visible:bg-foreground group-hover:bg-foreground",
                      strip ? "w-full rounded-sm" : "w-3/5 max-w-12",
                      strip && !p.days && "bg-foreground/15",
                      ongoing &&
                        "bg-[repeating-linear-gradient(130deg,var(--primary)_0_4px,var(--tint-muted)_4px_6px)]",
                      p.before &&
                        "bg-transparent bg-[repeating-linear-gradient(130deg,transparent_0_4px,var(--border)_4px_6px)]",
                      p.future &&
                        "border border-dashed border-foreground/25 bg-transparent",
                    )}
                    style={{
                      height:
                        strip || p.before
                          ? "100%"
                          : (100 * p[metric]) / max + "%",
                    }}
                  />
                  <span className="absolute top-full mt-1 text-xs text-muted-foreground capitalize">
                    {tick}
                  </span>
                </>
              );
              const classes =
                "relative flex min-w-0 flex-1 items-end justify-center";
              return monthly || p.before || p.future ? (
                <div key={p.key} className={classes}>
                  {content}
                </div>
              ) : (
                <Link
                  key={p.key}
                  href={historyHref(p.key, filter)}
                  prefetch={false}
                  scroll={false}
                  aria-label={note}
                  title={note}
                  className={cn(classes, "group")}
                >
                  {content}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-4 z-10 hidden rounded bg-foreground px-1 text-xs text-background group-hover:block group-focus-visible:block"
                  >
                    {p[metric]}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
      <HistorySheet
        key={range.key}
        title={label}
        trigger={
          <button
            type="button"
            className="tap-feedback flex min-h-12 items-center justify-between border-t text-sm text-primary"
          >
            {label}
            <ChevronRight aria-hidden className="size-4" />
          </button>
        }
      >
        {parts.map((p) => {
          if (monthly && !p.days) return null;
          const text = currentLabel(p.key);
          const counts =
            tr("historyDayCount", { count: p.days }) +
            " · " +
            tr("historyFormCount", { count: p.forms });
          if (monthly)
            return (
              <details key={p.key} className="border-t">
                <summary className="cursor-pointer py-4">
                  {text} · {tr("historyFormCount", { count: p.forms })}
                </summary>
                <ul className="space-y-2 pb-2">
                  {p.skills.map((id) => {
                    const skill = names.get(id);
                    return (
                      skill && (
                        <li key={id}>
                          {skill.name} · {tr(skill.discipline)}
                        </li>
                      )
                    );
                  })}
                </ul>
                <Link
                  className="inline-flex min-h-12 items-center text-primary"
                  prefetch={false}
                  href={`/calendar?view=month&date=${p.key}`}
                >
                  {tr("openCalendar")}
                </Link>
              </details>
            );
          if (p.before || p.future)
            return (
              <p key={p.key} className="border-t py-4 text-muted-foreground">
                {text}
                {p.before ? " · " + tr("historyBefore") : ""}
              </p>
            );
          return (
            <SheetClose asChild key={p.key}>
              <Link
                href={historyHref(p.key, filter)}
                scroll={false}
                prefetch={false}
                className="flex min-h-14 flex-wrap items-center justify-between gap-1 border-t py-2"
              >
                <span className="capitalize">{text}</span>
                <span className="text-muted-foreground">{counts}</span>
              </Link>
            </SheetClose>
          );
        })}
      </HistorySheet>
    </section>
  );
}
