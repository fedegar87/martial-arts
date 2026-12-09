import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

export function PoweredByAttribution({ className }: { className?: string }) {
  const tr = useTranslations("ui");
  if (!brand.platform.showPoweredBy) return null;

  const label = tr("poweredBy", { p0: brand.platform.name });
  const baseClass = cn(
    "label-font text-xs tracking-wide text-muted-foreground/75",
    className,
  );

  if (brand.platform.url) {
    return (
      <a
        href={brand.platform.url}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(baseClass, "transition-colors hover:text-foreground")}
      >
        {label}
      </a>
    );
  }

  return <p className={baseClass}>{label}</p>;
}
