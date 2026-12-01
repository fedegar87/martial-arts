// Dati dimostrativi neutri: nessun utente, video o contenuto reale di una scuola.
const TIME_ZONE = "Europe/Rome";

export function todayKey() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(
    new Date(),
  );
}

export function addDays(key, days) {
  const date = new Date(`${key}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function weekday(key) {
  const day = new Date(`${key}T12:00:00Z`).getUTCDay();
  return day === 0 ? 7 : day;
}

export const profile = {
  id: "demo-user",
  school_id: "demo-school",
  display_name: "Allievo demo",
  assigned_level_shaolin: 6,
  assigned_level_taichi: 5,
  preparing_exam_id: "demo-exam-shaolin",
  preparing_exam_taichi_id: "demo-exam-taichi",
  plan_mode: "exam",
  active_custom_program_id: null,
  role: "student",
  profile_locked: true,
  access_group_id: null,
  content_access_mode: "exam_scope",
  can_view_extra_content: false,
  last_news_seen_at: null,
  created_at: "2026-09-01T09:00:00Z",
};

let order = 0;
function skill(id, name, category, discipline, grade, extra = {}) {
  order += 1;
  return {
    id,
    school_id: profile.school_id,
    name,
    name_italian: null,
    subtitle: null,
    translations: {},
    category,
    discipline,
    practice_mode: "solo",
    description: null,
    video_url: `https://www.youtube.com/watch?v=demoVideo${String(order).padStart(2, "0")}`,
    video_label: null,
    secondary_video_url: null,
    secondary_video_label: null,
    thumbnail_url: null,
    teacher_notes: null,
    estimated_duration_seconds: 180,
    minimum_grade_value: grade,
    is_extra: false,
    display_order: order,
    created_at: "2026-09-01T09:00:00Z",
    ...extra,
  };
}

export const featuredSkillId = "tan-tao-tui-pang-fa";

export const skills = [
  skill("tan-tui", "Tan T'ui", "tui_fa", "shaolin", 8, {
    teacher_notes:
      "Calcio all'altezza giusta, non più alto: conta il ritorno in guardia.",
  }),
  skill("lien-pu-chuan", "Lien Pu Ch'uan", "forme", "shaolin", 7, {
    teacher_notes:
      "Mantieni la linea centrale e il peso basso nei cambi di guardia.",
  }),
  skill("kung-li-chuan", "Kung Li Ch'uan", "forme", "shaolin", 6, {
    teacher_notes:
      "La forza parte dalle gambe: respira sulle chiusure, non sulle aperture.",
  }),
  skill("siao-hu-yen", "Siao Hu Yen", "forme", "shaolin", 5, {
    teacher_notes:
      "Abbassa il baricentro nelle transizioni e lascia che lo sguardo anticipi ogni cambio di direzione.",
  }),
  skill("po-chi-3", "Po Chi 3", "po_chi", "shaolin", 5, {
    practice_mode: "paired",
    teacher_notes:
      "Prima la distanza, poi il ritmo: lavora lento finché l'entrata è pulita.",
  }),
  skill(featuredSkillId, "Tan Tao Tui Pang Fa", "armi_combattimento", "shaolin", 5, {
    subtitle: "Sciabola contro bastone",
    practice_mode: "paired",
    video_label: "Ruolo sciabola",
    secondary_video_url: "https://www.youtube.com/watch?v=demoVideo99",
    secondary_video_label: "Ruolo bastone",
    teacher_notes:
      "Controlla la distanza prima della parata bassa e ruota bene il polso in uscita.",
  }),
  skill("tai-chi-forma-breve", "T'ai Chi Ch'uan, forma breve", "forme", "taichi", 5, {
    teacher_notes: "Radica il piede prima di spostare il peso.",
  }),
  skill("tai-chi-sequenza", "Sequenza a mani nude", "forme", "taichi", 4),
];

function outline(id, name, category, discipline, grade) {
  return {
    id,
    name,
    name_italian: null,
    subtitle: null,
    translations: {},
    category,
    discipline,
    minimum_grade_value: grade,
  };
}

export const lockedOutline = [
  outline("tai-chi-coppia", "Esercizio in coppia", "forme", "taichi", 3),
  outline("mei-hua-chuan", "Mei Hua Ch'uan", "forme", "shaolin", 4),
  outline("po-chi-5", "Po Chi 5", "po_chi", "shaolin", 4),
  outline("shuang-tao", "Shuang Tao", "armi_forma", "shaolin", 4),
  outline("ta-hung-chuan", "Ta Hung Ch'uan", "forme", "shaolin", 3),
  outline("chin-na-2", "Chin Na 2", "chin_na", "shaolin", 3),
];

const planStatuses = {
  "siao-hu-yen": "focus",
  "po-chi-3": "focus",
  "kung-li-chuan": "maintenance",
  "lien-pu-chuan": "maintenance",
  "tan-tui": "maintenance",
  "tai-chi-forma-breve": "maintenance",
};

export function planItems() {
  return skills
    .filter((item) => planStatuses[item.id])
    .map((item) => ({
      id: `plan-${item.id}`,
      user_id: profile.id,
      skill_id: item.id,
      status: planStatuses[item.id],
      source: "exam_program",
      custom_program_id: null,
      is_hidden: false,
      last_practiced_at: null,
      added_at: "2026-10-01T09:00:00Z",
      skill: item,
    }));
}

export function schedule() {
  const today = todayKey();
  return {
    user_id: profile.id,
    weekdays: [2, 4, 6],
    cadence_weeks: 1,
    reps_per_form: 3,
    exam_disciplines: ["shaolin", "taichi"],
    start_date: addDays(today, -15),
    end_date: addDays(today, 40),
    created_at: "2026-11-01T09:00:00Z",
    updated_at: "2026-11-01T09:00:00Z",
  };
}

export function calendarDays() {
  const today = todayKey();
  return Array.from({ length: 90 }, (_, index) => {
    const date = addDays(today, index - 89);
    const day = weekday(date);
    const trainingDay = day === 2 || day === 4 || day === 6;
    const skipped = index % 11 === 5;
    const extraSunday = day === 7 && index % 3 === 0;
    return { date, practiced: (trainingDay && !skipped) || extraSunday };
  });
}

export function topPracticed() {
  const today = todayKey();
  return [
    ["siao-hu-yen", 21, 0],
    ["lien-pu-chuan", 17, -2],
    ["po-chi-3", 14, -4],
    ["kung-li-chuan", 11, -5],
  ].map(([id, practiceDays, offset]) => {
    const item = skills.find((entry) => entry.id === id);
    return {
      skillId: item.id,
      skillName: item.name,
      skillNameItalian: null,
      discipline: item.discipline,
      category: item.category,
      practiceDays,
      lastPracticedDate: addDays(today, offset),
    };
  });
}
