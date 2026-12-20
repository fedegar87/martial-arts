import type { SkillOption } from "@/lib/types";
import { Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import { StudiedFormToggle } from "./StudiedFormToggle";

type Props = {
  title: string;
  skills: SkillOption[];
  studiedById: ReadonlyMap<string, boolean>;
};

export function LockedGradeSection({ title, skills, studiedById }: Props) {
  const tr = useTranslations("ui");
  if (skills.length === 0) return null;

  return (
    <section
      className="space-y-2"
      aria-label={tr("lockedLabel", { p0: title })}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-muted-foreground text-sm font-medium">{title}</h2>
        <Lock
          className="text-muted-foreground/70 h-3.5 w-3.5"
          aria-hidden="true"
        />
      </div>
      <div className="border-border/60 rounded-lg border border-dashed p-1">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="flex min-h-12 flex-wrap items-center gap-x-3 rounded-md pl-2 text-sm"
          >
            <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0" />
            <span className="min-w-0 flex-1 py-2 pr-2">
              <span className="text-muted-foreground block wrap-break-word font-medium">
                {skill.name}
              </span>
              {(skill.subtitle ?? skill.name_italian) && (
                <span className="text-muted-foreground block wrap-break-word text-xs">
                  {skill.subtitle ?? skill.name_italian}
                </span>
              )}
            </span>
            {studiedById.has(skill.id) && (
              <StudiedFormToggle
                skillId={skill.id}
                name={skill.name}
                studied={studiedById.get(skill.id) === true}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
