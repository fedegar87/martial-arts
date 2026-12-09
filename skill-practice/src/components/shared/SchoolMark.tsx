import { brand, type LogoShape, type LogoSurface } from "@/lib/brand";
import { cn } from "@/lib/utils";

type SchoolMarkVariant = "hero" | "login" | "badge";

type SchoolMarkProps = {
  variant: SchoolMarkVariant;
  className?: string;
  logoUrl?: string;
  iconMarkUrl?: string;
  alt?: string;
  surface?: LogoSurface;
  shape?: LogoShape;
};

const SURFACE_CLASSES: Record<LogoSurface, string> = {
  transparent: "",
  // Piastra avorio caldo per loghi con fondo bianco o tratti scuri su tema ossidiana.
  "light-badge": "bg-[#f5f0e7] border border-primary/50 shadow-sm",
  "dark-badge": "bg-card border border-primary/40 shadow-sm",
};

export function SchoolMark({
  variant,
  className,
  logoUrl = brand.logoUrl,
  iconMarkUrl = brand.iconMarkUrl,
  alt = brand.shortName,
  surface = brand.logoSurface,
  shape = brand.logoShape,
}: SchoolMarkProps) {
  const isWordmark = shape === "wordmark";
  const surfaceClass = SURFACE_CLASSES[surface];

  if (variant === "hero") {
    if (isWordmark) {
      return (
        <div
          className={cn(
            "flex h-28 max-w-60 items-center justify-center overflow-hidden",
            surface !== "transparent" && "rounded-2xl px-5 py-3.5",
            surfaceClass,
            className,
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoUrl}
            alt={alt}
            width={240}
            height={112}
            className="max-h-full max-w-full object-contain"
          />
        </div>
      );
    }

    return (
      <div
        className={cn(
          "flex h-44 w-44 items-center justify-center overflow-hidden",
          surface !== "transparent" && "rounded-full p-3",
          surfaceClass,
          className,
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoUrl}
          alt={alt}
          width={176}
          height={176}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  if (variant === "login") {
    if (isWordmark) {
      return (
        <div
          className={cn(
            "flex h-10 max-w-28 shrink-0 items-center justify-center overflow-hidden",
            surface !== "transparent" && "rounded-lg px-2 py-1",
            surfaceClass,
            className,
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoUrl}
            alt={alt}
            width={112}
            height={40}
            className="max-h-full max-w-full object-contain"
          />
        </div>
      );
    }

    return (
      <div
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full",
          surface !== "transparent" && "p-1",
          surfaceClass,
          className,
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={iconMarkUrl}
          alt={alt}
          width={40}
          height={40}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-full",
        surface !== "transparent" && "p-0.5",
        surfaceClass,
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={iconMarkUrl}
        alt=""
        aria-hidden="true"
        width={20}
        height={20}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
