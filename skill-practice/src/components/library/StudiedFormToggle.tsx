"use client";

import { Circle, CircleCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { useOptimistic, useState, useTransition } from "react";
import { setFormStudied } from "@/lib/actions/studied-forms";

type Props = {
  skillId: string;
  name: string;
  studied: boolean;
};

export function StudiedFormToggle({ skillId, name, studied }: Props) {
  const tr = useTranslations("ui");
  const [optimistic, setChecked] = useOptimistic(studied);
  const [failed, setFailed] = useState(false);
  const [pending, start] = useTransition();
  const checked = failed ? studied : optimistic;
  const Icon = checked ? CircleCheck : Circle;

  function toggle() {
    setFailed(false);
    start(async () => {
      setChecked(!studied);
      try {
        setFailed(!(await setFormStudied(skillId, !studied)));
      } catch {
        setFailed(true);
      }
    });
  }

  return (
    <>
      <button
        type="button"
        aria-label={tr("studiedFormLabel", { p0: name })}
        aria-pressed={checked}
        aria-busy={pending}
        disabled={pending}
        onClick={toggle}
        title={tr(checked ? "unmarkStudied" : "markStudied")}
        className="tap-feedback grid size-12 shrink-0 place-items-center rounded-lg text-muted-foreground/70 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60 aria-pressed:text-primary"
      >
        <Icon className="size-5" strokeWidth={checked ? 2.4 : 1.5} aria-hidden />
      </button>
      {failed && (
        <p role="alert" className="basis-full px-2 pb-2 text-xs text-destructive">
          {tr("studiedSaveFailed")}
        </p>
      )}
    </>
  );
}
