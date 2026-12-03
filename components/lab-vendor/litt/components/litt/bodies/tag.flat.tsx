"use client";
// LAB: vendored from the litt registry item "tag" (https://littmd.vercel.app, no licence stated), 2026-12-03.
// @litt/tag 2026.11.22. What changed: https://littmd.vercel.app/changelog.md

/**
 * Tag, the Flat body (proposals/worlds.md, Bodies; material.md, 7): the word in a pill, 24px tall, nothing raised.
 * The block for a plain tag (white on the ground, the grey bubble on paper, v1.17), the hue's tint for a category, a
 * --litt-surface-1 pill for a value raised out of a field. No hairline and no shadow. A status tag is a small circle in the
 * status's color and its word in the ink, with no pill (v1.17, Flat's call 6; Nick, 2026-11-18, "I like the tags"):
 * the color sits only where it says something, and the word says the status (R5). Forced colors drops fills, so a pill
 * keeps a border and the circle takes the text color.
 */
import type { TagBodyProps, TagHue, TagStatus } from "../tag";

/** The status's circle: 8px, round, in the status's color; the neutral one in the quiet ink. */
const MARK: Record<TagStatus, string> = {
  success: "bg-litt-success",
  warning: "bg-litt-warning",
  danger: "bg-litt-danger",
  neutral: "bg-litt-fg-subtle",
};

const HUE: Record<TagHue, string> = {
  blue: "bg-litt-data-blue-tint text-litt-data-blue-text",
  amber: "bg-litt-data-amber-tint text-litt-data-amber-text",
  teal: "bg-litt-data-teal-tint text-litt-data-teal-text",
  violet: "bg-litt-data-violet-tint text-litt-data-violet-text",
  rose: "bg-litt-data-rose-tint text-litt-data-rose-text",
  sky: "bg-litt-data-sky-tint text-litt-data-sky-text",
  bubblegum: "bg-litt-data-bubblegum-tint text-litt-data-bubblegum-text",
  sun: "bg-litt-data-sun-tint text-litt-data-sun-text",
};

const PLAIN = "rounded-litt-control bg-litt-block ";
const RAISED = "rounded-[max(calc(var(--litt-radius-control)-4px),min(calc(var(--litt-radius-control)-2px),2px))] bg-litt-surface-1 forced-colors:border ";

/** Flat: a pill for a label or a value, a circle and a word for a status. */
export function TagFlatBody({ status, hue, raised, label, rest, className }: TagBodyProps) {
  const shape = hue
    ? "px-3 forced-colors:border rounded-litt-control " + HUE[hue]
    : status
      ? "gap-2 text-litt-fg"
      : "px-3 forced-colors:border " + (raised ? RAISED + "text-litt-fg" : PLAIN + "text-litt-fg-muted");
  return (
    <span
      data-body="flat"
      className={"inline-flex h-6 max-w-full shrink-0 items-center whitespace-nowrap text-litt-caption font-normal " + shape + " " + className}
      {...rest}
    >
      {status && !hue && (
        <span aria-hidden="true" data-status-mark="" className={"size-2 shrink-0 rounded-litt-pill forced-colors:[forced-color-adjust:none] forced-colors:bg-[CanvasText] " + MARK[status]} />
      )}
      {label}
    </span>
  );
}
