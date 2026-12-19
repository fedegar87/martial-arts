import { useState } from "react";
import { ChartBar, Pentagon } from "lucide-react";
import { useTranslations } from "next-intl";
import type { HistoryArea, PracticeHistory } from "@/lib/practice-history";
import type { UiMessageKey } from "@/lib/i18n/config";

const labels: Record<HistoryArea, UiMessageKey> = {
  bare: "historyBare",
  weapons: "historyWeapons",
  applications: "historyApplications",
  tui_fa: "tuiFa",
  chin_na: "chinNa",
  po_chi: "poChi",
  chi_kung: "chiKung",
  hands: "historyHands",
  other: "other",
};

type Props = Pick<PracticeHistory, "areas" | "days" | "other">;

export function HistoryAreas({ areas, days, other }: Props) {
  const tr = useTranslations("ui");
  const [preferRadar, setPreferRadar] = useState(false);
  const sparse = areas.filter((a) => a.days > 0).length < 3;
  const radar = preferRadar && !sparse;
  const values = areas.map((item) => ({
    ...item,
    label: tr(labels[item.area]),
    ratio: item.days / days,
  }));

  return (
    <section
      className="flex min-w-0 flex-col gap-2 rounded-xl border bg-card p-3 sm:p-4"
      aria-labelledby="areas-heading"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xl leading-tight font-semibold" id="areas-heading">
          {tr("historyAreas")}
        </h2>
        <div className="flex rounded-lg border bg-muted p-0.5">
          {(
            [
              ["historyBars", ChartBar],
              ["historyRadar", Pentagon],
            ] as const
          ).map(([key, Icon]) => (
            <button
              type="button"
              key={key}
              aria-label={tr(key)}
              title={tr(key)}
              aria-pressed={radar === (key === "historyRadar")}
              disabled={key === "historyRadar" && sparse}
              onClick={() => setPreferRadar(key === "historyRadar")}
              className="tap-feedback grid size-12 place-items-center rounded-md text-muted-foreground aria-pressed:bg-secondary aria-pressed:text-primary aria-pressed:ring-1 aria-pressed:ring-border disabled:opacity-40"
            >
              <Icon className="size-5" aria-hidden />
            </button>
          ))}
        </div>
      </div>
      <p className="text-sm text-muted-foreground">
        {tr("historyAreaCount", { count: days })}
      </p>
      {radar && <AreaRadar values={values} />}
      <dl className={radar ? "sr-only" : "flex flex-1 flex-col justify-evenly"}>
        {values.map(({ area, label, ratio, days: count }) => (
          <div
            className="grid min-h-11 grid-cols-[7rem_1fr] items-center gap-2 text-sm"
            key={area}
          >
            <dt className="leading-tight">{label}</dt>
            <dd className="flex items-center gap-2">
              <span
                className="h-2 flex-1 overflow-hidden rounded-full bg-foreground/10"
                aria-hidden
              >
                <span
                  className="block h-full rounded-full bg-primary"
                  style={{ width: `${ratio * 100}%` }}
                />
              </span>
              <span className="min-w-[3ch] text-right font-mono">{count}</span>
            </dd>
          </div>
        ))}
      </dl>
      {other > 0 && (
        <p className="text-sm">
          {tr("other")} · {tr("historyDayCount", { count: other })}
        </p>
      )}
      <p className="text-sm leading-snug text-muted-foreground">
        {tr(sparse ? "historySparse" : "historyOverlap")}
      </p>
    </section>
  );
}

type Axis = { area: HistoryArea; days: number; label: string; ratio: number };
const anchors = [
  [180, 16],
  [313, 96],
  [275, 240],
  [85, 240],
  [47, 96],
];

function AreaRadar({ values }: { values: Axis[] }) {
  const tr = useTranslations("ui");
  const point = (index: number, ratio: number) => {
    const angle = (2 * Math.PI * index) / values.length;
    return [
      180 + Math.sin(angle) * ratio * 92,
      138 - Math.cos(angle) * ratio * 92,
    ];
  };
  const points = (scale?: number) =>
    values
      .map((value, i) => point(i, scale ?? value.ratio).join(","))
      .join(" ");

  return (
    <svg
      viewBox="0 0 360 268"
      aria-hidden
      className="mx-auto my-auto w-full max-w-sm"
    >
      {[0.25, 0.5, 0.75, 1].map((scale) => (
        <polygon
          key={scale}
          points={points(scale)}
          fill="none"
          stroke="currentColor"
          strokeOpacity={scale === 1 ? 0.5 : 0.18}
        />
      ))}
      {values.map(({ area }, i) => (
        <line
          key={area}
          x1={180}
          y1={138}
          x2={point(i, 1)[0]}
          y2={point(i, 1)[1]}
          stroke="currentColor"
          strokeOpacity=".22"
        />
      ))}
      <polygon
        points={points()}
        className="fill-primary/15 stroke-primary"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {values.map(({ area, ratio, label, days }, i) => {
        const [cx, cy] = point(i, ratio);
        const [x, y] = anchors[i];
        return (
          <g key={area}>
            <circle cx={cx} cy={cy} r={3.5} className="fill-primary" />
            <text
              textAnchor="middle"
              x={x}
              y={y}
              className="fill-foreground text-base"
            >
              {area === "hands" ? (
                <>
                  {tr("tueShou")}
                  <tspan x={x} dy="18">
                    {tr("taLu")}
                  </tspan>
                </>
              ) : (
                label
              )}
              <tspan x={x} dy="20" className="fill-primary font-mono">
                {days}
              </tspan>
            </text>
          </g>
        );
      })}
    </svg>
  );
}
