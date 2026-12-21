import { historyAccumulator, historyWindow } from "@/lib/practice-history";
import { isFormCategory } from "@/lib/session-progress";
import {
  getScheduledPlanItems,
  getScheduledSession,
} from "@/lib/session-scheduler";
import { locale } from "./locale.js";
import {
  calendarDays,
  lockedOutline,
  planItems,
  profile,
  schedule,
  skills,
  todayKey,
  topPracticed,
} from "./data.js";

function log(skillId, date, repsDone, completed) {
  return {
    id: `log-${skillId}-${date}`,
    user_id: profile.id,
    skill_id: skillId,
    date,
    completed,
    personal_note: null,
    reps_target: 3,
    reps_done: repsDone,
    created_at: `${date}T18:00:00Z`,
  };
}

function weekLogs() {
  const today = todayKey();
  const items = getScheduledPlanItems(planItems(), schedule(), profile.plan_mode);
  const session = getScheduledSession(today, schedule(), items);
  if (session.kind !== "training") return [];
  const logs = [];
  const [firstFocus] = session.focus;
  const [firstMaintenance] = session.maintenance;
  if (firstFocus) logs.push(log(firstFocus.skill_id, today, 2, false));
  if (firstMaintenance) logs.push(log(firstMaintenance.skill_id, today, 3, true));
  return logs;
}

function cycleProgress() {
  const { start_date: start, end_date: end } = schedule();
  const format = (key) =>
    new Date(`${key}T00:00:00Z`).toLocaleDateString(locale, {
      day: "numeric",
      month: "short",
    });
  return {
    periodLabel: `${format(start)} - ${format(end)}`,
    respectedUntilToday: 6,
    dueUntilToday: 7,
    respectedTotal: 6,
    sessionTotal: 24,
  };
}

export const getCurrentProfile = async () => profile;
export const getCurrentProfileAccount = async () => ({
  ...profile,
  email: "allievo@example.com",
  school_name: "Scuola dimostrativa",
});
export const getCurrentUserLocale = async () => locale;
export const getCustomProgram = async () => null;
export const listCustomPrograms = async () => [];
export const getUserPlanItems = async (_userId, discipline, source) =>
  planItems().filter(
    (item) =>
      (!discipline || item.skill.discipline === discipline) &&
      (!source || item.source === source),
  );
export const getUserPlanItemsBySkill = async (_userId, skillId) =>
  planItems().filter((item) => item.skill_id === skillId);
export const getSelectedSkillIds = async () => new Set();
export const getThisWeekLogs = async () => weekLogs();
export const getTodayLogForSkill = async (_userId, skillId) =>
  weekLogs().find(
    (entry) => entry.skill_id === skillId && entry.date === todayKey(),
  ) ?? null;
export const getPersonalNotesForSkill = async () => [];
export const getUnreadNewsCount = async () => 0;
export const listNewsForSchool = async () => [];
export const getTrainingReminderSettings = async () => null;
export const getTrainingSchedule = async () => schedule();
export const getSkillById = async (id) =>
  skills.find((entry) => entry.id === id) ?? null;
export const listVisibleSkillsForDiscipline = async (discipline) =>
  skills.filter((entry) => entry.discipline === discipline);
export const listVisibleSkillOptionsForDiscipline =
  listVisibleSkillsForDiscipline;
export const listLockedSkillOutlineForDiscipline = async (discipline) =>
  lockedOutline.filter((entry) => entry.discipline === discipline);
export const getFormCurriculum = async () => {
  const studied = new Set(planItems().map((item) => item.skill_id));
  return [...skills, ...lockedOutline]
    .filter((entry) => isFormCategory(entry.category))
    .map(({ id, discipline, minimum_grade_value }) => ({
      skill_id: id,
      discipline,
      minimum_grade_value,
      studied: studied.has(id),
    }));
};
export const listSkillsAtGrade = async () => [];
export const listSkillsForExam = async () => [];
export const getExamProgramById = async () => null;
export const listExamProgramsForSchool = async () => [];
export const getActiveCycleProgress = async () => cycleProgress();
export const getPracticeHistory = async () => {
  const days = calendarDays().filter((day) => day.practiced);
  const range = historyWindow(undefined, days[0].date, todayKey());
  const history = historyAccumulator(range, "all");
  const items = planItems();
  days.forEach(({ date }, index) => {
    for (const offset of [0, 2]) {
      const { skill } = items[(index + offset) % items.length];
      history.add({ ...log(skill.id, date, 3, true), skill });
    }
  });
  return history.result();
};
export const getGeneralProgress = async () => ({
  practicedDaysTotal: 46,
  currentStreak: 3,
});
export const getPracticeCalendarDays = async () => calendarDays();
export const getTopPracticedSkills = async () => topPracticed();
export const getPendingAccountDeletionRequest = async () => null;
export const getFederationCalendarData = async () => ({
  events: [],
  unavailable: false,
  reminderTime: "09:00",
});
export const getCalendarSkillOptions = async () => [];
export const getCalendarDataInRange = async () => ({
  days: [],
  eventsUnavailable: false,
  eventReminderTime: "09:00",
});
