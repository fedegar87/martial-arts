import "server-only";
import { getTranslations } from "next-intl/server";
import { PracticeHistoryPanel } from "../PracticeHistoryPanel";
import { getPracticeHistory } from "@/lib/queries/practice-history";
import type { HistoryParams } from "@/lib/practice-history";

export async function HistorySection({
  userId,
  params,
}: {
  userId: string;
  params: Promise<HistoryParams>;
}) {
  const history = await getPracticeHistory(userId, await params).catch(
    (error) => {
      console.error("Practice history unavailable", error);
      return null;
    },
  );
  if (!history) {
    const tr = await getTranslations("ui");
    return (
      <div role="alert" className="space-y-2 rounded-lg border p-4">
        <p>{tr("historyUnavailable")}</p>
        <form action="/progress">
          <button className="min-h-12 text-primary" type="submit">
            {tr("retry")}
          </button>
        </form>
      </div>
    );
  }
  return <PracticeHistoryPanel history={history} />;
}
