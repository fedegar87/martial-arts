"use client";

import {
  Bell,
  BellRing,
  Check,
  Gauge,
  Lightbulb,
  Lock,
  Play,
} from "lucide-react";
import { useState } from "react";

type FeatureKey = "video" | "curriculum" | "progress" | "today";

const features: ReadonlyArray<{
  key: FeatureKey;
  shortLabel: string;
  number: string;
  title: string;
  summary: string;
}> = [
  {
    key: "video",
    shortLabel: "Video",
    number: "01",
    title: "I video della tua scuola, al ritmo giusto",
    summary:
      "Rallentatore 0,5x e 0,75x, doppio video per i lavori in coppia e le note del maestro sempre sotto agli occhi.",
  },
  {
    key: "curriculum",
    shortLabel: "Gradi",
    number: "02",
    title: "Programma per grado con livelli protetti",
    summary:
      "Ogni allievo vede solo fino al prossimo esame; i gradi successivi restano bloccati. Niente link che circolano fuori contesto.",
  },
  {
    key: "progress",
    shortLabel: "Progressi",
    number: "03",
    title: "Continuità, calendario e promemoria",
    summary:
      "Avanzamento del ciclo di preparazione, calendario settimanale, eventi della scuola e notifiche sul telefono.",
  },
  {
    key: "today",
    shortLabel: "Oggi",
    number: "04",
    title: "Ogni giorno sai subito cosa praticare",
    summary:
      "Quando hai 15 minuti a casa, l'app propone già l'equilibrio tra tecniche d'esame (Focus) e ripasso (Mantenimento).",
  },
];

export function FeatureShowcase() {
  const [active, setActive] = useState<FeatureKey>("video");
  const currentFeature =
    features.find((item) => item.key === active) ?? features[0];

  return (
    <section
      id="funzionalita"
      className="scroll-mt-20 border-t border-border/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="section-label">Dentro l&apos;app</p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Quattro schermate chiare. Zero confusione.
          </h2>
        </div>

        {/* Selettore compatto per smartphone e tablet: subito sopra il telefono */}
        <div className="mt-8 lg:hidden">
          <div
            role="tablist"
            aria-label="Schermate principali dell'app"
            className="grid grid-cols-4 gap-1 rounded-lg border border-border bg-[#121110] p-1"
          >
            {features.map((item) => {
              const isSelected = active === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(item.key)}
                  className={`min-h-10 rounded-md px-2 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "bg-primary text-[#0a0908]"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="mt-4">
            <h3 className="font-display text-2xl font-semibold text-foreground">
              {currentFeature.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {currentFeature.summary}
            </p>
          </div>
        </div>

        <div className="mt-8 grid items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Lista editoriale pulita su desktop: niente scatole pesanti */}
          <div
            role="tablist"
            aria-label="Funzionalità principali di Skill Practice"
            className="hidden flex-col divide-y divide-border/70 border-y border-border/70 lg:col-span-6 lg:flex"
          >
            {features.map((item) => {
              const isSelected = active === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${item.key}`}
                  id={`tab-${item.key}`}
                  onClick={() => setActive(item.key)}
                  className={`relative py-5 pl-6 pr-4 text-left transition-colors ${
                    isSelected ? "bg-white/[0.02]" : "hover:bg-white/[0.01]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 w-0.5 transition-colors ${
                      isSelected ? "bg-primary" : "bg-transparent"
                    }`}
                  />
                  <div className="flex items-baseline gap-3.5">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isSelected ? "text-primary" : "text-muted-foreground"
                      }`}
                    >
                      {item.number}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`font-display text-2xl font-semibold leading-snug transition-colors ${
                          isSelected
                            ? "text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {item.title}
                      </h3>
                      {isSelected && (
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                          {item.summary}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Telefono libero su sfondo scuro senza card contenitore ridondante */}
          <div
            role="tabpanel"
            id={`panel-${active}`}
            aria-labelledby={`tab-${active}`}
            className="relative lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mx-auto h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(204,167,75,0.16),transparent_70%)] blur-2xl"
            />

            <div className="relative mx-auto max-w-[366px] rounded-[2.2rem] border border-white/15 bg-[#0a0908] p-3 shadow-[0_26px_64px_-16px_rgba(0,0,0,0.88)]">
              <div className="mx-auto mb-2.5 h-1.5 w-16 rounded-full bg-white/15" />
              <div className="min-h-[430px] overflow-hidden rounded-[1.55rem] border border-border/80 bg-[#0d0c0b]">
                {active === "video" && <VideoPreview />}
                {active === "curriculum" && <CurriculumPreview />}
                {active === "progress" && <ProgressPreview />}
                {active === "today" && <TodayPreview />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function VideoPreview() {
  const [variant, setVariant] = useState<"primary" | "secondary">("primary");
  const [speed, setSpeed] = useState<"0.5" | "0.75" | "1">("0.75");

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border/70 bg-[#121110] px-4 py-3">
        <p className="text-xs text-muted-foreground">
          Scheda tecnica · Armi in coppia
        </p>
        <p className="font-display text-xl font-semibold text-foreground">
          Tan Tao Tui Pang Fa
        </p>
      </div>

      <div className="space-y-3 p-4">
        <div
          role="group"
          aria-label="Selettore variante video"
          className="grid grid-cols-2 gap-1 rounded-md border border-border bg-[#060505] p-1"
        >
          {[
            { id: "primary" as const, label: "Ruolo Sciabola" },
            { id: "secondary" as const, label: "Ruolo Bastone" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setVariant(opt.id)}
              className={`min-h-9 rounded-sm px-2 text-xs font-semibold transition-colors ${
                variant === opt.id
                  ? "border border-border bg-card text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="relative flex aspect-video flex-col items-center justify-center overflow-hidden rounded-md border border-border bg-[radial-gradient(ellipse_at_50%_30%,rgba(204,167,75,0.2),#080706_72%)]">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-primary/50 bg-black/60 text-primary shadow-[0_0_24px_var(--tint-glow)]">
            <Play className="ml-0.5 h-5 w-5" />
          </div>
          <p className="mt-2.5 font-display text-lg font-medium text-foreground">
            {variant === "primary"
              ? "Sequenza completa — Sciabola"
              : "Sequenza completa — Bastone"}
          </p>
          <span className="mt-0.5 font-mono text-xs text-primary">
            Velocità {speed.replace(".", ",")}x
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-md border border-border bg-card px-3 py-2">
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <Gauge className="h-3.5 w-3.5 text-primary" />
            <span>Velocità</span>
          </span>
          <div className="flex items-center gap-1.5">
            {(["0.5", "0.75", "1"] as const).map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => setSpeed(rate)}
                className={`min-h-8 rounded-sm border px-2.5 font-mono text-xs transition-colors ${
                  speed === rate
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {rate.replace(".", ",")}x
              </button>
            ))}
          </div>
        </div>

        <div className="surface-inset flex gap-2 rounded-sm border-l-2 border-l-primary/70 p-2.5 text-xs">
          <Lightbulb
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
            aria-hidden="true"
          />
          <p className="font-editorial italic leading-relaxed text-muted-foreground">
            Controllare la distanza prima della parata bassa e ruotare bene il
            polso in uscita.
          </p>
        </div>
      </div>
    </div>
  );
}

function CurriculumPreview() {
  const [discipline, setDiscipline] = useState<"shaolin" | "taichi">("shaolin");

  const unlocked =
    discipline === "shaolin"
      ? [
          { name: "Lien Pu Ch'uan", sub: "Forma fondamentale · Focus" },
          { name: "Tan T'ui 1-6", sub: "Tui Fa · Mantenimento" },
        ]
      : [
          { name: "T'ai Chi 24 posizioni", sub: "Forma · Focus" },
          { name: "Tui Shou base", sub: "Lavoro in coppia · Mantenimento" },
        ];

  const locked =
    discipline === "shaolin"
      ? ["Kung Li Ch'uan", "Mei Hua Ch'uan", "Po Chi 5"]
      : ["T'ai Chi 48 posizioni", "Spada T'ai Chi 32"];

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border/70 bg-[#121110] px-4 py-3">
        <p className="text-xs text-muted-foreground">
          Libreria tecnica · Scuola Chang
        </p>
        <p className="font-display text-xl font-semibold text-foreground">
          Programma per grado
        </p>
      </div>

      <div className="space-y-3.5 p-4">
        <div className="grid grid-cols-2 gap-1 rounded-md border border-border bg-[#060505] p-1">
          {[
            { id: "shaolin" as const, label: "Shaolin" },
            { id: "taichi" as const, label: "T'ai Chi" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setDiscipline(item.id)}
              className={`min-h-9 rounded-sm px-2 text-xs font-semibold transition-colors ${
                discipline === item.id
                  ? "border border-border bg-card text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-bold text-primary">
              {discipline === "shaolin"
                ? "6° Chi · In preparazione"
                : "4° Chi · In preparazione"}
            </span>
            <span className="text-muted-foreground">Visibile</span>
          </div>
          <div className="surface-card divide-y divide-border/60 rounded-lg">
            {unlocked.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center justify-between px-3.5 py-2.5"
              >
                <div>
                  <p className="font-display text-lg font-semibold leading-tight text-foreground">
                    {skill.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{skill.sub}</p>
                </div>
                <span className="h-2 w-2 rounded-full bg-primary" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {discipline === "shaolin"
                ? "5° Chi · Grado successivo"
                : "3° Chi · Grado successivo"}
            </span>
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
          <div className="rounded-lg border border-dashed border-border/70 p-2 opacity-65">
            {locked.map((name) => (
              <div
                key={name}
                className="flex items-center justify-between px-2.5 py-2 text-xs text-muted-foreground"
              >
                <span className="font-medium">{name}</span>
                <span>Protetto</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProgressPreview() {
  const [reminded, setReminded] = useState(true);

  const week = [
    { day: "L", done: true },
    { day: "M", done: false },
    { day: "M", done: true },
    { day: "G", done: false },
    { day: "V", done: true },
    { day: "S", done: true },
    { day: "D", done: false },
  ];

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border/70 bg-[#121110] px-4 py-3">
        <p className="text-xs text-muted-foreground">Continuità e calendario</p>
        <p className="font-display text-xl font-semibold text-foreground">
          I tuoi progressi
        </p>
      </div>

      <div className="space-y-3 p-4">
        <div className="surface-card rounded-lg p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-muted-foreground">
              Ciclo attivo
            </span>
            <span className="font-mono font-bold text-primary">83%</span>
          </div>
          <p className="mt-1.5 text-sm text-foreground">
            <span className="font-mono font-bold">10 / 12</span> sessioni
            completate
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-sm border border-border/50 bg-[#060505]">
            <div className="h-full w-5/6 bg-primary" />
          </div>
        </div>

        <div className="surface-card rounded-lg p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-muted-foreground">
              Questa settimana
            </span>
            <span className="font-mono text-foreground">6 sett. di fila</span>
          </div>
          <div className="mt-3 grid grid-cols-7 gap-1.5 text-center">
            {week.map((item, idx) => (
              <div
                key={`${item.day}-${idx}`}
                className="flex flex-col items-center gap-1"
              >
                <span className="font-mono text-[11px] text-muted-foreground">
                  {item.day}
                </span>
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-md border text-xs ${
                    item.done
                      ? "border-primary/50 bg-primary/15 text-primary"
                      : "border-border/70 bg-[#060505] text-muted-foreground/40"
                  }`}
                >
                  {item.done ? <Check className="h-3.5 w-3.5" /> : "·"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card rounded-lg p-3.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-primary">
                Calendario scuola
              </p>
              <p className="mt-0.5 font-display text-lg font-semibold leading-tight text-foreground">
                Stage di primavera · Esami
              </p>
              <p className="text-xs text-muted-foreground">
                Domenica 18 · Promemoria 09:00
              </p>
            </div>
            <button
              type="button"
              onClick={() => setReminded((r) => !r)}
              aria-pressed={reminded}
              className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-md border px-3 text-xs font-semibold transition-colors ${
                reminded
                  ? "border-primary/50 bg-primary/12 text-primary"
                  : "border-border bg-secondary text-muted-foreground"
              }`}
            >
              {reminded ? (
                <>
                  <BellRing className="h-3.5 w-3.5" />
                  <span>Attivo</span>
                </>
              ) : (
                <>
                  <Bell className="h-3.5 w-3.5" />
                  <span>Avvisami</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TodayPreview() {
  const [checked, setChecked] = useState<Record<string, boolean>>({
    pochi: true,
    taichi: false,
  });

  const toggle = (id: string) =>
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border/70 bg-[#121110] px-4 py-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-primary">Ciclo 2 settimane</span>
          <span className="font-mono text-muted-foreground">
            Lun · Mer · Ven
          </span>
        </div>
        <p className="mt-0.5 font-display text-xl font-semibold text-foreground">
          Piano del giorno
        </p>
      </div>

      <div className="space-y-3 p-4">
        <div className="surface-card-focus rounded-lg p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-display text-xl font-semibold text-foreground">
              Siao Hu Yen
            </span>
            <span className="rounded-sm border border-primary/45 bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
              Focus
            </span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Forma · Prossimo esame 5° Chi · 3 ripetizioni
          </p>
        </div>

        {[
          {
            id: "pochi",
            name: "Po Chi 3",
            meta: "Tecniche a coppie · Focus",
          },
          {
            id: "taichi",
            name: "T'ai Chi 24 posizioni",
            meta: "Forma · Mantenimento",
          },
        ].map((item) => {
          const isDone = checked[item.id];
          return (
            <div
              key={item.id}
              className={`rounded-lg p-3.5 transition-colors ${
                isDone
                  ? "border border-[#2ea869]/50 bg-[#2ea869]/[0.05]"
                  : "surface-card"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-display text-lg font-semibold leading-tight text-foreground">
                    {item.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.meta}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-md border px-3 text-xs font-semibold transition-colors ${
                    isDone
                      ? "border-[#2ea869]/55 bg-[#2ea869]/15 text-[#2ea869]"
                      : "border-border bg-secondary text-foreground hover:border-primary/40"
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>{isDone ? "Fatto" : "Segna"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
