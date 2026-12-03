"use client";
// LAB: vendored from the litt registry item "tag" (https://littmd.vercel.app, no licence stated), 2026-12-03.
// @litt/tag 2026.11.22. What changed: https://littmd.vercel.app/changelog.md

/**
 * Tag, the Device body (proposals/worlds.md, Bodies; material.md, 8): the word engraved in capitals on a small plate.
 *
 * - A plate (--litt-block with --litt-plate-lift; `data-part="plate"`) at the control radius, 24px tall, the word in --litt-fg-muted
 *   as a legend (litt-legend: --litt-label-case, --litt-label-tracking, --litt-engrave). A hue tag is the same plate with its word in
 *   the ink: under Device's color rule (plans/024) a hue is never a tint.
 * - A status tag adds the chip's glyph before the word (`data-part="light"`), never green or amber: success an ink dot
 *   (ready), warning an orange dot (a hand needed, the one place orange is a lamp), danger a red square (a fault, the
 *   stop's shape so it never reads as a run), neutral an unlit dot. The word still says the status (R5); the glyph is
 *   aria-hidden. The orange dot carries a rim of the orange darkened 40%, so its edge holds 3:1 on the light plate,
 *   where the orange alone does not.
 * - A raised tag (a value in a field) is a small key: --litt-block with --litt-key-lift, the word in --litt-fg.
 * - Static: nothing moves. Forced colors drops shadows, so the plate and the key keep a border.
 */
import type { TagBodyProps, TagStatus } from "../tag";

/* The chip's glyphs: a dot is round, a fault is the stop's square. */
const LAMP: Record<TagStatus, string> = {
  success: "rounded-litt-pill bg-litt-lamp-on",
  warning: "rounded-litt-pill bg-litt-accent shadow-[0_0_0_1px_color-mix(in_oklab,var(--litt-accent),black_40%),0_0_0.45em_var(--litt-accent)]",
  danger: "rounded-none bg-litt-signal shadow-[0_0_0.45em_var(--litt-signal)]",
  neutral: "rounded-litt-pill bg-litt-lamp-off shadow-(--litt-lamp-recess)",
};

const PLATE = "rounded-litt-control bg-litt-block shadow-(--litt-plate-lift) ";
const KEY = "rounded-[max(calc(var(--litt-radius-control)-4px),min(calc(var(--litt-radius-control)-2px),2px))] bg-litt-block shadow-(--litt-key-lift) ";

/** Device, the engraved plate. */
export function TagDeviceBody({ status, hue, raised, label, rest, className }: TagBodyProps) {
  const surface = (raised ? KEY : PLATE) + (status || raised || hue ? "text-litt-fg" : "text-litt-fg-muted");
  return (
    <span
      data-body="device"
      data-part={raised ? "key" : "plate"}
      className={"inline-flex h-6 max-w-full shrink-0 items-center gap-1.5 whitespace-nowrap text-litt-caption litt-legend forced-colors:border " + (status ? "pl-2.5 pr-2 " : "px-2 ") + surface + " " + className}
      {...rest}
    >
      {status ? <span aria-hidden="true" data-part="light" className={"size-1.5 shrink-0 forced-colors:bg-[CanvasText] " + LAMP[status]} /> : null}
      {label}
    </span>
  );
}
