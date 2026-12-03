"use client";
// LAB: vendored from the litt registry item "tag" (https://littmd.vercel.app, no licence stated), 2026-12-03.
// @litt/tag 2026.11.22. What changed: https://littmd.vercel.app/changelog.md

/**
 * Tag, the Rack body (proposals/rack.md): a small key, 24px tall and square at the control radius.
 *
 * - A hue tag files the thing under a category, so it is a clip: the hue's tint as the fill, its -text tone for the word
 *   (4.5:1 on the tint, check 5) and a 1px edge of the hue's mark tone at 40%, drawn inside the box. One hue, one category.
 * - A plain tag is a grey key (--litt-surface-3) with its word in --litt-fg-muted, no outline.
 * - A status tag is a flat outlined key: --litt-block inside a 1px line of --litt-line-control, the word in the status colour. The
 *   word says the status, so colour never carries it alone.
 * - A raised tag (a value lifted out of a field) is the key itself: --litt-block in the 1px outline of --litt-block-lift, the word in
 *   --litt-fg, at the field's radius less 4px (never under 2px) so it sits concentric in its field.
 * - Nothing moves, and it takes no focus. Forced colors drops shadows, so every key keeps a border.
 */
import type { TagBodyProps, TagHue, TagStatus } from "../tag";

const STATUS: Record<TagStatus, string> = {
  success: "text-litt-success",
  warning: "text-litt-warning",
  danger: "text-litt-danger",
  neutral: "text-litt-fg-subtle",
};

const HUE: Record<TagHue, string> = {
  blue: "bg-litt-data-blue-tint text-litt-data-blue-text shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--litt-data-blue)_40%,transparent)]",
  amber: "bg-litt-data-amber-tint text-litt-data-amber-text shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--litt-data-amber)_40%,transparent)]",
  teal: "bg-litt-data-teal-tint text-litt-data-teal-text shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--litt-data-teal)_40%,transparent)]",
  violet: "bg-litt-data-violet-tint text-litt-data-violet-text shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--litt-data-violet)_40%,transparent)]",
  rose: "bg-litt-data-rose-tint text-litt-data-rose-text shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--litt-data-rose)_40%,transparent)]",
  sky: "bg-litt-data-sky-tint text-litt-data-sky-text shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--litt-data-sky)_40%,transparent)]",
  bubblegum: "bg-litt-data-bubblegum-tint text-litt-data-bubblegum-text shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--litt-data-bubblegum)_40%,transparent)]",
  sun: "bg-litt-data-sun-tint text-litt-data-sun-text shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--litt-data-sun)_40%,transparent)]",
};

const PLAIN = "rounded-litt-control bg-litt-surface-3 text-litt-fg-muted";
const OUTLINED = "rounded-litt-control bg-litt-block shadow-[inset_0_0_0_1px_var(--litt-line-control)] ";
const RAISED = "rounded-[max(calc(var(--litt-radius-control)-4px),min(calc(var(--litt-radius-control)-2px),2px))] bg-litt-block text-litt-fg shadow-(--litt-block-lift)";

/** Rack: a small key, a clip for a category. */
export function TagRackBody({ status, hue, raised, label, rest, className }: TagBodyProps) {
  const look = hue ? "rounded-litt-control " + HUE[hue] : status ? OUTLINED + STATUS[status] : raised ? RAISED : PLAIN;
  return (
    <span
      data-body="rack"
      className={"inline-flex h-6 max-w-full shrink-0 items-center whitespace-nowrap px-2 text-litt-caption forced-colors:border " + look + " " + className}
      {...rest}
    >
      {label}
    </span>
  );
}
