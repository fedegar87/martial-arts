import { PoweredByAttribution } from "@/components/shared/PoweredByAttribution";
import { SchoolMark } from "@/components/shared/SchoolMark";
import { localizedBrand } from "@/lib/brand";
import { useTranslations } from "next-intl";
import { EnterButton } from "./EnterButton";

export function FeskLandingHero({ ctaHref }: { ctaHref: string }) {
  const tr = useTranslations("ui");
  const activeBrand = localizedBrand(tr("locale"));
  const { ideogram, motto, subtitle } = activeBrand.landing;

  return (
    <main
      className="
        landing-hero
        min-h-svh flex flex-col items-center justify-between px-6
        pt-[max(2rem,env(safe-area-inset-top))]
        pb-[max(2rem,env(safe-area-inset-bottom))]
      "
    >
      <div className="landing-hero__content my-auto flex w-full max-w-md flex-col items-center py-4 text-center">
        <SchoolMark
          variant="hero"
          className="landing-hero__brand-logo landing-anim-horse"
        />

        <h1 className="landing-hero__brand-title landing-anim-ideogram mt-8 text-4xl font-display font-semibold text-foreground">
          {activeBrand.appName}
        </h1>

        {ideogram && (
          <p
            className="landing-hero__brand-symbol landing-anim-citation mt-5 text-5xl text-accent font-serif-tc font-medium tracking-[0.15em]"
            lang="zh-Hant"
          >
            {ideogram}
          </p>
        )}

        {motto && (
          <p className="landing-hero__brand-motto landing-anim-translation mt-3 text-xl italic text-muted-foreground">
            {motto}
          </p>
        )}

        {subtitle && (
          <p className="landing-anim-translation mt-3 max-w-xs text-sm text-muted-foreground">
            {subtitle}
          </p>
        )}

        <div className="landing-hero__cta landing-anim-cta mt-12">
          <EnterButton href={ctaHref} />
        </div>
      </div>

      <PoweredByAttribution className="pt-4" />
    </main>
  );
}
