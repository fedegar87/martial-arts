import { ChevronRight, CircleCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { gradeLabel } from "@/lib/grades";
import { disciplineLabel } from "@/lib/labels";
import type { studiedSummary } from "@/lib/studied-forms";
import { SectionHeader } from "./SectionHeader";

type Props = { summary: ReturnType<typeof studiedSummary> };

export function StudiedForms({ summary }: Props) {
  const tr = useTranslations("ui");
  const { studied, total, percent, disciplines } = summary;
  if (!total) return null;
  const count = tr("studiedCount", { p0: studied, p1: total });

  return (
    <section className="space-y-3 rounded-xl border bg-card p-4">
      <SectionHeader
        icon={CircleCheck}
        title={tr("studiedForms")}
        right={<span className="text-xl font-semibold tabular-nums text-primary">{percent}%</span>}
      />
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="text-muted-foreground">{tr("studiedProgram")}</span>
          <span className="font-medium tabular-nums">{count}</span>
        </div>
        <div
          role="progressbar"
          aria-label={tr("studiedForms")}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={studied}
          aria-valuetext={count}
          className="h-2 overflow-hidden rounded-full bg-muted"
        >
          <div className="h-full rounded-full bg-primary" style={{ width: `${100 * studied / total}%` }} />
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">{tr("studiedGuide")}</p>
      </div>
      <div className="divide-y border-t">
        {disciplines.map((item) => {
          const label = disciplineLabel(item.discipline, tr);
          return (
            <Link
              key={item.discipline}
              href={`/library?d=${item.discipline}&category=forme&category=armi_forma`}
              className="tap-feedback flex min-h-12 items-center gap-2 py-2 text-sm hover:text-primary"
            >
              <span className="min-w-0 flex-1">
                <span className="font-medium">{label}</span>
                {item.next && (
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {tr("studiedNextGrade", {
                      p0: gradeLabel(item.next.grade, tr),
                      p1: item.next.studied,
                      p2: item.next.total,
                    })}
                  </span>
                )}
              </span>
              {disciplines.length > 1 && (
                <span className="tabular-nums">
                  {tr("studiedCount", { p0: item.studied, p1: item.total })}
                </span>
              )}
              <span className="sr-only">{tr("studiedEdit", { p0: label })}</span>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
