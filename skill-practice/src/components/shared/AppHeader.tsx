import { SchoolMark } from "@/components/shared/SchoolMark";
import { Button } from "@/components/ui/button";
import { brand } from "@/lib/brand";
import { Bell, House } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";

export function AppHeader({ newsActive = false }: { newsActive?: boolean }) {
  const tr = useTranslations("ui");
  return (
    <header className="material-bar hairline flex min-h-14 items-center justify-between gap-2 border-b px-5 pt-[env(safe-area-inset-top)]">
      <Button
        asChild
        variant="ghost"
        size="icon"
        className="min-h-12 min-w-12 shrink-0 text-primary"
      >
        <Link href="/hub" aria-label={tr("backHome")}>
          <House className="h-5 w-5" aria-hidden />
        </Link>
      </Button>
      <div className="flex min-w-0 items-center justify-center gap-2">
        <SchoolMark variant="badge" />
        <span className="label-font truncate text-xs font-medium tracking-[0.14em] uppercase text-muted-foreground">
          {brand.shortName}
        </span>
      </div>
      <Button
        asChild
        variant="ghost"
        size="icon"
        className={`min-h-12 min-w-12 shrink-0 ${newsActive ? "text-primary" : "text-muted-foreground"}`}
      >
        <Link
          href="/news"
          aria-label={tr("news")}
          title={tr("news")}
          aria-current={newsActive ? "page" : undefined}
        >
          <Bell className="h-5 w-5" aria-hidden />
        </Link>
      </Button>
    </header>
  );
}
