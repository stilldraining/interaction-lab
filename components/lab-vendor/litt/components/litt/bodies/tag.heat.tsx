"use client";
// LAB: vendored from the litt registry item "tag" (https://littmd.vercel.app, no licence stated), 2026-12-03.
// @litt/tag 2026.11.22. What changed: https://littmd.vercel.app/changelog.md

/**
 * Tag, Heat's body (proposals/heat.md; taste/litt-principles.md, Heat): a sharp square telemetry badge.
 *
 * - Square corners (`rounded-none`), zero cast, crisp 1px edges.
 * - Status tags sit in a flat dark cell (`bg-litt-block border border-litt-line`) with a 4px square status indicator bar before
 *   the word (color never carries state alone).
 * - Hue tags use the hue's tint, text tone and 40% mark edge; plain and raised tags sit flat in `--litt-surface-2` / `--litt-block`.
 * - Forced colors keeps borders on every chip.
 */
import type { TagBodyProps, TagHue, TagStatus } from "../tag";

const STATUS: Record<TagStatus, { text: string; bar: string }> = {
  success: { text: "text-litt-success", bar: "bg-litt-success" },
  warning: { text: "text-litt-warning", bar: "bg-litt-warning" },
  danger: { text: "text-litt-danger", bar: "bg-litt-danger" },
  neutral: { text: "text-litt-fg-subtle", bar: "bg-litt-fg-subtle" },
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

const PLAIN = "border border-litt-line bg-litt-surface-2 text-litt-fg-muted";
const RAISED = "border border-litt-line-strong bg-litt-block text-litt-fg";

/** Heat: a sharp square telemetry chip. */
export function TagHeatBody({ status, hue, raised, label, rest, className }: TagBodyProps) {
  const statusLook = status ? STATUS[status] : null;
  const look = hue ? HUE[hue] : statusLook ? "border border-litt-line bg-litt-block " + statusLook.text : raised ? RAISED : PLAIN;
  return (
    <span
      data-body="heat"
      className={"inline-flex h-6 max-w-full shrink-0 items-center gap-1.5 rounded-none whitespace-nowrap px-2 text-litt-caption font-litt-title forced-colors:border " + look + " " + className}
      {...rest}
    >
      {statusLook && <span aria-hidden="true" className={"size-1.5 shrink-0 forced-colors:bg-[CanvasText] " + statusLook.bar} />}
      <span>{label}</span>
    </span>
  );
}
