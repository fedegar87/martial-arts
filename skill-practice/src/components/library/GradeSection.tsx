import { ProgramSkillRow } from "@/components/library/ProgramSkillRow";
import type { PlanStatus, Skill } from "@/lib/types";

type Props = {
  title: string;
  skills: Skill[];
  planStatusBySkillId: Map<string, PlanStatus>;
  studiedById: ReadonlyMap<string, boolean>;
  planStatusLabelPrefix: string;
};

export function GradeSection({
  title,
  skills,
  planStatusBySkillId,
  studiedById,
  planStatusLabelPrefix,
}: Props) {
  if (skills.length === 0) return null;
  const showStudiedColumn = skills.some((skill) => studiedById.has(skill.id));

  return (
    <section className="space-y-2">
      <h2 className="text-sm font-medium">{title}</h2>
      <div className="divide-border rounded-lg border p-1">
        {skills.map((skill) => (
          <ProgramSkillRow
            key={skill.id}
            skill={skill}
            studied={studiedById.get(skill.id)}
            showStudiedColumn={showStudiedColumn}
            planStatus={planStatusBySkillId.get(skill.id)}
            planStatusLabelPrefix={planStatusLabelPrefix}
          />
        ))}
      </div>
    </section>
  );
}
