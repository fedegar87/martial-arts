import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  peek?: boolean;
  className?: string;
};

// Gli screenshot sono catturati a 390×844 con densità 3 (vedi scripts/app-screens).
const SCREEN_WIDTH = 1170;
const SCREEN_HEIGHT = 2532;

export function DeviceFrame({
  src,
  alt,
  sizes,
  priority = false,
  peek = false,
  className = "",
}: Props) {
  return (
    <div className={`device ${className}`}>
      <div className={peek ? "device-peek" : undefined}>
        <div className="device-frame">
          <Image
            src={src}
            alt={alt}
            width={SCREEN_WIDTH}
            height={SCREEN_HEIGHT}
            sizes={sizes}
            priority={priority}
            className="device-screen"
          />
        </div>
      </div>
    </div>
  );
}
