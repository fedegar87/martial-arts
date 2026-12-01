import React from "react";

const NEXT_ONLY_PROPS = ["prefetch", "replace", "scroll"];

export default function Link({ href, children, ...props }) {
  for (const key of NEXT_ONLY_PROPS) delete props[key];
  const target = typeof href === "string" ? href : (href?.pathname ?? "#");
  return (
    <a href={target} {...props}>
      {children}
    </a>
  );
}
