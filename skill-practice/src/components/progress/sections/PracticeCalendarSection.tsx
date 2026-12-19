import "server-only";
import { Disclosure } from "@/components/primitives/Disclosure";
import { getTranslations } from "next-intl/server";
import {
  getGeneralProgress,
  getPracticeCalendarDays,
} from "@/lib/queries/progress";
import { PracticeCalendar } from "@/components/progress/PracticeCalendar";

export async function PracticeCalendarSection({ userId }: { userId: string }) {
  const [tr, days, general] = await Promise.all([
    getTranslations("ui"),
    getPracticeCalendarDays(userId),
    getGeneralProgress(userId),
  ]);
  if (!general.practicedDaysTotal) return null;
  return (
    <Disclosure
      title={tr("historyContinuity")}
      summary={tr("historyStreak", { count: general.currentStreak })}
    >
      <PracticeCalendar days={days} />
    </Disclosure>
  );
}
