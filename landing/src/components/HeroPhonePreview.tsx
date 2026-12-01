"use client";

import {
  BookOpen,
  Calendar,
  Check,
  Flame,
  Lightbulb,
  Minus,
  Plus,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";

const TARGET_REPS = 3;

export function HeroPhonePreview() {
  const [reps, setReps] = useState(2);
  const [maintenanceDone, setMaintenanceDone] = useState(true);

  const focusCompleted = reps >= TARGET_REPS;
  const completedCount = (focusCompleted ? 1 : 0) + (maintenanceDone ? 1 : 0);

  return (
    <div className="relative mx-auto max-w-[356px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(204,167,75,0.2),transparent_68%)] blur-2xl"
      />

      <div
        aria-label="Anteprima interattiva schermata Oggi di Skill Practice"
        className="relative overflow-hidden rounded-[2.2rem] border border-white/15 bg-[#0a0908] p-3 shadow-[0_28px_70px_-16px_rgba(0,0,0,0.88)]"
      >
        <div className="mx-auto mb-2.5 h-1.5 w-16 rounded-full bg-white/15" />

        <div className="overflow-hidden rounded-[1.6rem] border border-border/80 bg-[#0d0c0b]">
          <div className="flex items-center justify-between border-b border-border/70 bg-[#121110] px-4 py-3">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Oggi · Esame 6° Chi
              </p>
              <p className="font-display text-xl font-semibold leading-tight text-foreground">
                Sessione del giorno
              </p>
            </div>
            <span className="rounded-md border border-primary/35 bg-primary/10 px-2.5 py-0.5 font-mono text-xs font-bold text-primary">
              {completedCount}/2
            </span>
          </div>

          <div className="space-y-3 p-3.5">
            <div
              className={`rounded-lg p-3.5 transition-all duration-300 ${
                focusCompleted
                  ? "border border-[#2ea869]/60 bg-[#2ea869]/[0.05]"
                  : "surface-card-focus"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-display text-2xl font-semibold leading-tight text-foreground">
                    Lien Pu Ch&apos;uan
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Forma · Shaolin
                  </p>
                </div>
                <span
                  className={`rounded-sm border px-2 py-0.5 text-xs font-semibold ${
                    focusCompleted
                      ? "border-[#2ea869]/50 bg-[#2ea869]/15 text-[#2ea869]"
                      : "border-primary/45 bg-primary/10 text-primary"
                  }`}
                >
                  {focusCompleted ? "Completata" : "Focus"}
                </span>
              </div>

              <div className="surface-inset mt-3 flex gap-2 rounded-sm border-l-2 border-l-primary/70 p-2.5 text-xs">
                <Lightbulb
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <p className="font-editorial italic leading-relaxed text-muted-foreground">
                  Mantenere la linea centrale e il peso basso nei cambi di
                  guardia.
                </p>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setReps((r) => Math.max(0, r - 1))}
                  disabled={reps === 0}
                  aria-label="Riduci una ripetizione"
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:border-primary/40 disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-12 text-center font-mono text-xs font-bold tabular-nums text-foreground">
                  {reps} / {TARGET_REPS}
                </span>
                <button
                  type="button"
                  onClick={() => setReps((r) => Math.min(TARGET_REPS, r + 1))}
                  className={
                    focusCompleted
                      ? "flex h-10 flex-1 items-center justify-center gap-1.5 rounded-md border border-[#2ea869]/55 bg-[#2ea869]/15 px-3 text-xs font-semibold text-[#2ea869]"
                      : "btn-primary !min-h-10 flex-1 !px-3 !py-1.5 !text-xs"
                  }
                >
                  {focusCompleted ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Fatto</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" />
                      <span>Ripetizione</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div
              className={`rounded-lg p-3.5 transition-all duration-300 ${
                maintenanceDone
                  ? "border border-[#2ea869]/50 bg-[#2ea869]/[0.04]"
                  : "surface-card"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-display text-xl font-semibold leading-tight text-foreground">
                    Chi Pen Kung
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Fondamentali · Mantenimento
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMaintenanceDone((done) => !done)}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-md border px-3 text-xs font-semibold transition-colors ${
                    maintenanceDone
                      ? "border-[#2ea869]/55 bg-[#2ea869]/15 text-[#2ea869]"
                      : "border-border bg-secondary text-foreground hover:border-primary/40"
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>{maintenanceDone ? "Fatto" : "Segna"}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="material-bar grid grid-cols-4 border-t border-border/80 px-2 py-2 text-center">
            {[
              { label: "Oggi", Icon: Flame, active: true },
              { label: "Calendario", Icon: Calendar, active: false },
              { label: "Scuola", Icon: BookOpen, active: false },
              { label: "Progressi", Icon: TrendingUp, active: false },
            ].map(({ label, Icon, active }) => (
              <div
                key={label}
                className="relative flex flex-col items-center gap-1 py-1"
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-0.5 h-1 w-1 rounded-full bg-primary shadow-[0_0_8px_var(--tint)]"
                  />
                )}
                <Icon
                  className={`h-4 w-4 ${
                    active ? "text-primary" : "text-muted-foreground"
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`text-[11px] font-medium leading-none ${
                    active ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        Anteprima interattiva — prova a completare la forma
      </p>
    </div>
  );
}
