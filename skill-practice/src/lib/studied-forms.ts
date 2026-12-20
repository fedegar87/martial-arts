import { nextGradeValue } from "./grades.ts";
import type { HistoryFilter } from "./practice-history";
import type { Discipline, UserProfile } from "./types";

export type CurriculumForm = {
  skill_id: string;
  discipline: Discipline;
  minimum_grade_value: number;
  studied: boolean;
};

function coverage(forms: CurriculumForm[]) {
  const total = forms.length;
  const studied = forms.filter((form) => form.studied).length;
  return { total, studied, percent: total ? Math.round((studied * 100) / total) : 0 };
}

export function studiedSummary(
  forms: CurriculumForm[],
  filter: HistoryFilter,
  profile: Pick<UserProfile, "assigned_level_shaolin" | "assigned_level_taichi">,
) {
  const selected = forms.filter((form) => filter === "all" || form.discipline === filter);
  const disciplines = (["shaolin", "taichi"] as const).flatMap((discipline) => {
    const program = selected.filter((form) => form.discipline === discipline);
    if (!program.length) return [];

    const grade = nextGradeValue(profile[`assigned_level_${discipline}`]);
    const next = program.filter((form) => form.minimum_grade_value === grade);
    return [{
      discipline,
      ...coverage(program),
      next: grade !== null && next.length ? { grade, ...coverage(next) } : null,
    }];
  });
  return { ...coverage(selected), disciplines };
}
