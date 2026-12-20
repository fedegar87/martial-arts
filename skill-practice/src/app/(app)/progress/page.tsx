import { ActiveCycleSection } from "@/components/progress/sections/ActiveCycleSection";
import { HistorySection } from "@/components/progress/sections/HistorySection";
import { StudiedFormsSection } from "@/components/progress/sections/StudiedFormsSection";
import { PracticeCalendarSection } from "@/components/progress/sections/PracticeCalendarSection";
import { ProgressSectionSkeleton } from "@/components/progress/sections/ProgressSectionSkeleton";
import type { HistoryParams } from "@/lib/practice-history";
import { Button } from "@/components/ui/button";
import { getCurrentProfile } from "@/lib/queries/user-profile";
import { CalendarDays } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export default async function ProgressPage({
  searchParams,
}: {
  searchParams: Promise<HistoryParams>;
}) {
  const tr = await getTranslations("ui");
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login");

  return (
    <div className="space-y-4">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-3xl font-semibold">{tr("progressPlural")}</h1>
        <Button asChild variant="outline" size="sm">
          <Link href="/calendar">
            <CalendarDays className="mr-2 h-3.5 w-3.5" />
            {tr("openCalendar")}
          </Link>
        </Button>
      </header>

      <Suspense fallback={<ProgressSectionSkeleton heightClass="h-80" />}>
        <HistorySection userId={profile.id} params={searchParams} />
      </Suspense>
      <Suspense fallback={<ProgressSectionSkeleton heightClass="h-32" />}>
        <StudiedFormsSection profile={profile} params={searchParams} />
      </Suspense>
      <Suspense fallback={<ProgressSectionSkeleton heightClass="h-10" />}>
        <ActiveCycleSection profile={profile} />
      </Suspense>
      <Suspense fallback={<ProgressSectionSkeleton heightClass="h-16" />}>
        <PracticeCalendarSection userId={profile.id} />
      </Suspense>
    </div>
  );
}
