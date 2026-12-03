"use client";
// LAB: vendored from the litt registry item "button" (https://littmd.vercel.app, no licence stated), 2026-12-03.
// @litt/button 2026.12.01. What changed: https://littmd.vercel.app/changelog.md

/**
 * Button, Rack's body (proposals/rack.md): a flat key in a 1px outline, as an instrument's buttons are. Nothing casts,
 * glows or sinks, and nothing moves.
 *
 * - Every button is a fill inside the 1px outline of --litt-block-lift, at the control radius, with the label at the title
 *   weight. Secondary is a key in the panel's grey (--litt-block). Primary is the accent fill with --litt-accent-fg words inside
 *   the same outline, the one lit key in a view (R6). Ghost is words alone, with no fill and no outline until the hand
 *   is over it. Danger is the key with its words in --litt-danger; in a dialog's footer it is the confirm, the one red fill.
 *   Icon-only is a round key, the same fill and outline.
 * - A press answers on the frame: the outline darkens to --litt-block-press and the fill takes a step, and the label stays
 *   where it is. A press shows on a touch screen too, since the finger's press takes the hover fill. Loading keeps the
 *   label mounted at opacity 0 behind the spinner, so the width holds, and does not answer a press.
 * - A disabled button lies flat: --litt-surface-2 with a --litt-line hairline and --litt-fg-disabled words.
 * - Forced colors: a real border, since box-shadow is dropped.
 * - The contract (props, aria-busy, aria-disabled, sizes, label, spinner) is button.tsx's. This file only says what the
 *   key is made of. Fun mode has no sink here, since a Rack key does not move.
 */
import type { ButtonBodyProps, ButtonVariant } from "../button";

const base =
  "litt-target relative inline-flex shrink-0 items-center justify-center gap-litt-control whitespace-nowrap select-none font-litt-title " +
  "cursor-pointer transition-[background-color,color,box-shadow] duration-(--litt-dur-instant) ease-litt " +
  "[-webkit-tap-highlight-color:transparent] " +
  "disabled:cursor-not-allowed data-loading:cursor-wait " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-litt-focus";

const press = "enabled:not-data-loading:active:shadow-(--litt-block-press)";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-litt-accent text-litt-accent-fg shadow-(--litt-block-lift) hover:bg-litt-accent-hover forced-colors:border " + press +
    " enabled:not-data-loading:active:bg-litt-accent-hover",
  secondary:
    "bg-litt-block text-litt-fg shadow-(--litt-block-lift) hover:bg-(--litt-block-hover) forced-colors:border " + press +
    " enabled:not-data-loading:active:bg-(--litt-block-hover)",
  ghost:
    "bg-transparent text-litt-fg-muted shadow-none hover:text-litt-fg hover:bg-[color-mix(in_oklab,var(--litt-fg)_6%,transparent)] " +
    "enabled:not-data-loading:active:text-litt-fg enabled:not-data-loading:active:bg-[color-mix(in_oklab,var(--litt-fg)_10%,transparent)]",
  danger:
    "bg-litt-block text-litt-danger shadow-(--litt-block-lift) hover:bg-(--litt-block-hover) forced-colors:border " + press +
    " enabled:not-data-loading:active:bg-(--litt-block-hover) " +
    /* A dialog's confirm. These rules sort after the key's, so they win its ties (hover, press). */
    "in-[[data-dialog-footer]]:enabled:bg-litt-danger in-[[data-dialog-footer]]:enabled:text-litt-danger-fg " +
    "in-[[data-dialog-footer]]:enabled:hover:bg-[color-mix(in_oklab,var(--litt-danger),var(--litt-fg)_10%)] " +
    "in-[[data-dialog-footer]]:enabled:not-data-loading:active:bg-[color-mix(in_oklab,var(--litt-danger),var(--litt-fg)_18%)]",
};

const disabledLook = "disabled:bg-litt-surface-2 disabled:text-litt-fg-disabled disabled:shadow-[inset_0_0_0_1px_var(--litt-line)]";

export function ButtonRackBody({ variant, sizeClass, shapeClass, blockClass, className, children, spinner, loading, rootProps }: ButtonBodyProps) {
  const { style, ...root } = rootProps;
  return (
    <button
      {...root}
      data-body="rack"
      className={[base, sizeClass, variants[variant], disabledLook, shapeClass, blockClass, className].join(" ")}
      style={style}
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
