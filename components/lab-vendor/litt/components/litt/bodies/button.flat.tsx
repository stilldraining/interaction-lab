"use client";
// LAB: vendored from the litt registry item "button" (https://littmd.vercel.app, no licence stated), 2026-12-03.
// @litt/button 2026.12.01. What changed: https://littmd.vercel.app/changelog.md

/**
 * Button, Flat's body (proposals/worlds.md, Bodies; proposals/flat-pill.md): a pill drawn by fill alone. Nothing casts,
 * catches the light or keeps a hairline, so the press shows in the fill: a step darker under the hand (hover, and the
 * finger's press on a touch screen).
 *
 * - Every button takes the control radius, which Flat opens at the pill (the one shape for what a hand touches), and
 *   follows a shape the Customize panel asks for. Primary is an ink pill (the accent fill where an accent is set), a step softer under the hand, with no
 *   glow and no highlight (Flat has no light, R2). Secondary is a grey pill (--litt-block is --litt-surface-3 under Flat),
 *   icon-only a grey circle. Ghost is words alone: no fill, even under the hand, which only brings the words to --litt-fg.
 *   Danger is the grey pill with red words; in a dialog's footer it is the confirm, the one red fill.
 * - A press shrinks the pill to --litt-press-scale (0.96 under Flat, v1.22, as the Flat studies' do) on the instant tier; a
 *   disabled or busy button stays put, and reduced motion sets the scale to 1.
 * - A disabled button is a grey fill with --litt-fg-disabled words and no hairline.
 * - The contract (props, aria-busy, aria-disabled, sizes, label, spinner) is button.tsx's. This file only says what the
 *   pill is made of. Fun mode's deeper sink still applies, since it is a movement and not a look.
 */
import type { ButtonBodyProps, ButtonVariant } from "../button";

const base =
  "litt-target relative inline-flex shrink-0 items-center justify-center gap-litt-control whitespace-nowrap select-none font-litt-title " +
  "cursor-pointer transition-[background-color,color,translate,scale] duration-(--litt-dur-instant) ease-litt " +
  "[-webkit-tap-highlight-color:transparent] enabled:not-data-loading:active:scale-[var(--litt-press-scale)] " +
  "active:translate-y-(--litt-press-depth) disabled:cursor-not-allowed disabled:active:translate-y-0 " +
  "data-loading:cursor-wait data-loading:active:translate-y-0 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-litt-focus";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-litt-accent text-litt-accent-fg hover:bg-litt-accent-hover enabled:pointer-coarse:active:bg-litt-accent-hover",
  secondary: "bg-litt-block text-litt-fg forced-colors:border hover:bg-(--litt-block-hover) enabled:pointer-coarse:active:bg-(--litt-block-hover)",
  ghost: "bg-transparent text-litt-fg-muted hover:text-litt-fg enabled:pointer-coarse:active:text-litt-fg",
  danger:
    "bg-litt-block text-litt-danger forced-colors:border hover:bg-(--litt-block-hover) enabled:pointer-coarse:active:bg-(--litt-block-hover) " +
    /* A dialog's confirm. These rules sort after the pill's, so they win its ties (hover, a finger's press). */
    "in-[[data-dialog-footer]]:enabled:bg-litt-danger in-[[data-dialog-footer]]:enabled:text-litt-danger-fg " +
    "in-[[data-dialog-footer]]:enabled:hover:bg-[color-mix(in_oklab,var(--litt-danger),var(--litt-fg)_10%)] " +
    "in-[[data-dialog-footer]]:enabled:pointer-coarse:active:bg-[color-mix(in_oklab,var(--litt-danger),var(--litt-fg)_10%)]",
};

const disabledLook = "disabled:bg-litt-surface-3 disabled:text-litt-fg-disabled disabled:shadow-none disabled:inset-shadow-none";

export function ButtonFlatBody({ variant, iconOnly, sizeClass, shapeClass, blockClass, className, fun, children, spinner, loading, rootProps }: ButtonBodyProps) {
  const { style, ...root } = rootProps;
  const flatShape = iconOnly
    ? shapeClass.replace("rounded-litt-pill", "rounded-[calc(var(--litt-radius-surface)-8px)]")
    : "rounded-[calc(var(--litt-radius-surface)-8px)]";
  return (
    <button
      {...root}
      data-body="flat"
      className={[base, sizeClass, variants[variant], disabledLook, flatShape, blockClass, className].join(" ")}
      style={fun ? { ...fun, ...style } : style}
    >
      {children}
      {loading && (
        <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
          {spinner}
        </span>
      )}
    </button>
  );
}
