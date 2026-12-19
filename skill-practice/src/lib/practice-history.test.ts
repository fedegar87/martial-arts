import assert from "node:assert/strict";
import test from "node:test";
import {
  historyAccumulator,
  historyFilter,
  historyHref,
  historyWindow,
  practiceArea,
  type HistoryFilter,
  type HistoryLog,
  type HistorySkill,
} from "./practice-history.ts";

const first = "2024-02-28";
const today = "2026-03-08";
const form: HistorySkill = {
  id: "a",
  name: "Lu",
  discipline: "shaolin",
  category: "forme",
};
const weapon: HistorySkill = {
  ...form,
  id: "b",
  discipline: "taichi",
  category: "armi_forma",
};
const kick: HistorySkill = { ...form, id: "c", category: "tui_fa" };
function log(
  date: string,
  skill: HistorySkill | null,
  reps = 0,
  completed = true,
): HistoryLog {
  return {
    date,
    skill_id: skill?.id ?? "hidden",
    skill,
    completed,
    reps_done: reps,
  };
}

const sample = [
  log(first, form),
  log("2024-02-29", form, 1, false),
  log("2024-02-29", kick),
  log("2024-02-29", { ...kick, id: "second" }),
  log("2024-02-29", weapon),
  log("2024-03-01", form, 3),
  log("2024-03-02", form, 0, false),
  log("2025-01-01", null),
  log("2026-03-09", weapon),
];
function summary(period: string, discipline: HistoryFilter = "all") {
  const aggregate = historyAccumulator(
    historyWindow(period, first, today),
    discipline,
    "a",
  );
  for (const row of sample) aggregate.add(row);
  return aggregate.result();
}

test("lo storico unisce giorni e forme per ID, mantenendo le date fuori dal catalogo", () => {
  const result = summary("all");
  assert.equal(result.days, 4);
  assert.equal(result.forms, 2);
  assert.deepEqual(
    result.parts.map((p) => [p.key, p.days, p.forms]),
    [
      ["2024", 3, 2],
      ["2025", 1, 0],
      ["2026", 0, 0],
    ],
  );
  assert.equal(result.partial, true);
  assert.equal(JSON.stringify(result).includes("hidden"), false);
  assert.deepEqual(
    result.areas.map((a) => a.days),
    [3, 1, 1, 0, 0],
  );
  assert.deepEqual(
    result.items.map((item) => item.days),
    [3, 1, 1, 1],
  );
  assert.deepEqual(result.selected?.dates, [
    { date: "2024-03-01", reps: 3 },
    { date: "2024-02-29", reps: 1 },
    { date: first, reps: 0 },
  ]);
});

test("periodi civili, anno bisestile, date future e intervalli senza pratica", () => {
  const feb = summary("2024-02");
  assert.equal(feb.parts.length, 29);
  assert.equal(feb.range.to, "2024-02-29");
  assert.equal(feb.range.previous, null);
  assert.equal(feb.parts[26].before, true);
  assert.deepEqual(feb.parts[28].skills, ["a", "c", "second", "b"]);
  assert.equal(feb.days, 2);
  assert.equal(feb.partial, false);
  assert.equal(summary("2024").forms, 2);
  assert.equal(
    summary("2024").parts.reduce((sum, p) => sum + p.forms, 0),
    3,
  );
  assert.equal(summary("2025-01").range.previous, "2024-12");
  assert.equal(summary("2024-12").range.next, "2025-01");
  assert.equal(summary("2025-02").days, 0);
  assert.equal(summary("2026-03").parts[8].future, true);
  assert.equal(summary("2026").range.next, null);
});

test("filtri per disciplina, categorie e dettaglio solo per contenuti accessibili", () => {
  const result = summary("all", "taichi");
  assert.equal(result.days, 1);
  assert.equal(result.forms, 1);
  assert.equal(result.partial, false);
  assert.equal(result.selected, null);
  assert.equal(summary("all", "shaolin").days, 3);
  assert.equal(practiceArea("tue_shou", "taichi"), "hands");
  assert.equal(practiceArea("ta_lu", "all"), "applications");
  assert.equal(practiceArea("chin_na", "shaolin"), "chin_na");
  assert.equal(practiceArea("armi_combattimento", "shaolin"), "weapons");
  assert.equal(practiceArea("preparatori", "all"), "other");
  const acc = historyAccumulator(
    historyWindow("all", first, today),
    "all",
    "hidden",
  );
  acc.add(log(first, null));
  acc.add(log(first, { ...weapon, category: "armi_combattimento" }));
  acc.add(log(first, { ...kick, category: "preparatori" }));
  assert.equal(acc.result().selected, null);
  assert.equal(acc.result().forms, 0);
  assert.equal(acc.result().other, 1);
});

test("valida i parametri, limita la navigazione e parte dal mese per chi inizia", () => {
  for (const raw of ["", "2024-13", "0000", "yesterday", ["2024", "2025"]]) {
    assert.equal(historyWindow(raw, first, today).key, "2026");
  }
  assert.equal(historyWindow("2030-10", first, today).key, "2026-03");
  assert.equal(historyWindow("2020", first, today).key, "2024");
  assert.equal(historyWindow(undefined, today, today).key, "2026-03");
  assert.equal(historyWindow("all", null, today).first, null);
  assert.equal(historyFilter(["shaolin", "taichi"]), "all");
  assert.equal(
    historyHref("2024-02", "taichi", "a"),
    "/progress?period=2024-02&discipline=taichi&skill=a",
  );
});

test("più di mille esercizi su due anni non sommano due volte i giorni o le forme", () => {
  const acc = historyAccumulator(historyWindow("all", first, today), "all");
  for (const year of ["2024", "2025"]) {
    for (let month = 3; month <= 12; month++) {
      for (let i = 0; i < 65; i++)
        acc.add(
          log(year + "-" + String(month).padStart(2, "0") + "-01", {
            ...form,
            id: String(i),
          }),
        );
    }
  }
  const result = acc.result();
  assert.equal(result.items.length, 65);
  assert.equal(result.days, 20);
  assert.equal(result.forms, 65);
  assert.equal(
    result.items.every((item) => item.days === 20),
    true,
  );
});
