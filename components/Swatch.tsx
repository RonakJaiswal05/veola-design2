import type { SwatchKind } from "@/content/data";

/**
 * A fabric swatch drawn in CSS (see .swatch--* in globals.css): knit stitches
 * and weave interlacings as repeating tiles, cut with a pinked edge.
 */
export default function Swatch({ kind, className }: { kind: SwatchKind; className?: string }) {
  return <span className={`swatch swatch--${kind}${className ? ` ${className}` : ""}`} aria-hidden="true" />;
}
