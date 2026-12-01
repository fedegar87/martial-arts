import React from "react";

const NEXT_ONLY_PROPS = ["unoptimized", "priority", "sizes", "quality", "placeholder"];

export default function Image({ src, alt, fill, style, ...props }) {
  for (const key of NEXT_ONLY_PROPS) delete props[key];
  const fillStyle = fill
    ? { position: "absolute", inset: 0, width: "100%", height: "100%" }
    : undefined;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={typeof src === "string" ? src : src?.src}
      alt={alt}
      style={{ ...fillStyle, ...style }}
      {...props}
    />
  );
}
