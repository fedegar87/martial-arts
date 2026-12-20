import "server-only";
import { getTranslations } from "next-intl/server";
import { historyFilter, type HistoryParams } from "@/lib/practice-history";
import { getFormCurriculum } from "@/lib/queries/studied-forms";
import { studiedSummary } from "@/lib/studied-forms";
import type { UserProfile } from "@/lib/types";
import { StudiedForms } from "../StudiedForms";

type Props = { profile: UserProfile; params: Promise<HistoryParams> };

export async function StudiedFormsSection({ profile, params }: Props) {
  const [forms, query] = await Promise.all([getFormCurriculum(), params]);
  if (forms === null) return null;
  if (forms === undefined) {
    const tr = await getTranslations("ui");
    return <p role="status" className="text-sm text-muted-foreground">{tr("studiedUnavailable")}</p>;
  }
  const summary = studiedSummary(forms, historyFilter(query.discipline), profile);
  return <StudiedForms summary={summary} />;
}
