import assert from "node:assert/strict";
import test from "node:test";
import { studiedSummary, type CurriculumForm } from "./studied-forms.ts";

const profile = { assigned_level_shaolin: -1, assigned_level_taichi: 1 };
const forms: CurriculumForm[] = [
  { skill_id: "base", discipline: "shaolin", minimum_grade_value: 2, studied: false },
  { skill_id: "next", discipline: "shaolin", minimum_grade_value: -2, studied: false },
  { skill_id: "kuei1", discipline: "shaolin", minimum_grade_value: -4, studied: true },
  { skill_id: "kuei2", discipline: "shaolin", minimum_grade_value: -4, studied: true },
  { skill_id: "tai", discipline: "taichi", minimum_grade_value: -1, studied: true },
];

test("lo stage conta nel totale anche se il grado successivo è ancora da studiare", () => {
  const summary = studiedSummary(forms, "shaolin", profile);
  assert.equal(summary.total, 4);
  assert.equal(summary.studied, 2);
  assert.equal(summary.percent, 50);
  assert.deepEqual(summary.disciplines[0].next, { grade: -2, studied: 0, total: 1, percent: 0 });
});

test("la quota complessiva pesa ogni forma una volta, anche con discipline di dimensioni diverse", () => {
  const summary = studiedSummary(forms, "all", profile);
  assert.equal(summary.percent, 60);
  assert.equal(summary.disciplines[1].next?.grade, -1);
  assert.equal(summary.disciplines[1].percent, 100);
  assert.equal(studiedSummary(forms, "taichi", profile).total, 1);
});

test("una promozione non aggiunge spunte e un programma assente non ha barre", () => {
  const summary = studiedSummary(forms, "all", { ...profile, assigned_level_shaolin: -7 });
  assert.equal(summary.studied, 3);
  assert.equal(summary.disciplines[0].next, null);
  assert.deepEqual(studiedSummary([], "all", profile).disciplines, []);
});
