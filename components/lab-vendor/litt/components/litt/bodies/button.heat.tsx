"use client";
// LAB: vendored from the litt registry item "button" (https://littmd.vercel.app, no licence stated), 2026-12-03.
// @litt/button 2026.12.01. What changed: https://littmd.vercel.app/changelog.md

/**
 * Button, Heat's body (proposals/heat.md; taste/litt-principles.md, Heat): a flat square racing-menu key.
 *
 * - Square corners (`rounded-none`), zero cast, zero bevel, zero bottom wall. Press answers on the frame
 *   (`active:scale-[var(--litt-press-scale)]`).
 * - Primary is the amber fill (`bg-litt-accent text-litt-accent-fg`) in a crisp 1px control line, with ink corner brackets
 *   appearing under the hand.
 * - Secondary is a flat dark cell (`bg-litt-block text-litt-fg border border-litt-line`) whose four 8px amber corner brackets
 *   (`text-litt-accent-text`) snap on under hover and press.
 * - Ghost is plain flat words (`text-litt-fg-muted hover:text-litt-fg`) that take four 6px amber corner brackets under the hand.
 * - Danger is the flat cell with danger words, flipping to solid danger fill inside a dialog footer (confirm).
 * - Disabled lies flat on `--litt-surface-2` with `--litt-fg-disabled` words and no brackets.
 * - The contract (props, aria-busy, aria-disabled, sizes, label, spinner) is button.tsx's.
 */
import type { ButtonBodyProps, ButtonSize, ButtonVariant } from "../button";

const base =
  "litt-target group relative inline-flex shrink-0 items-center justify-center gap-litt-control whitespace-nowrap select-none font-litt-title rounded-none " +
  "cursor-pointer transition-[background-color,color,border-color,transform] duration-(--litt-dur-instant) ease-litt " +
  "[-webkit-tap-highlight-color:transparent] enabled:not-data-loading:active:scale-[var(--litt-press-scale)] " +
  "disabled:cursor-not-allowed data-loading:cursor-wait " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-litt-focus";

const pads: Record<ButtonSize, string> = {
  sm: "px-litt-control-pad-sm",
  md: "px-litt-control-pad-md",
  lg: "px-litt-button-pad-lg",
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "border border-litt-line-control bg-litt-accent text-litt-accent-fg hover:bg-litt-accent-hover enabled:pointer-coarse:active:bg-litt-accent-hover forced-colors:border",
  secondary:
    "border border-litt-line bg-litt-block text-litt-fg hover:border-litt-line-strong hover:bg-(--litt-block-hover) enabled:pointer-coarse:active:bg-(--litt-block-hover) forced-colors:border",
  ghost:
    "border border-transparent bg-transparent text-litt-fg-muted hover:bg-litt-surface-1 hover:text-litt-fg enabled:pointer-coarse:active:bg-litt-surface-1 enabled:pointer-coarse:active:text-litt-fg",
  danger:
    "border border-litt-line bg-litt-block text-litt-danger hover:border-litt-line-strong hover:bg-(--litt-block-hover) enabled:pointer-coarse:active:bg-(--litt-block-hover) forced-colors:border " +
    "in-[[data-dialog-footer]]:enabled:border-litt-danger in-[[data-dialog-footer]]:enabled:bg-litt-danger in-[[data-dialog-footer]]:enabled:text-litt-danger-fg " +
    "in-[[data-dialog-footer]]:enabled:hover:bg-[color-mix(in_oklab,var(--litt-danger),var(--litt-fg)_10%)] " +
    "in-[[data-dialog-footer]]:enabled:pointer-coarse:active:bg-[color-mix(in_oklab,var(--litt-danger),var(--litt-fg)_10%)]",
};

const disabledLook =
  "disabled:border-litt-line disabled:bg-litt-surface-2 disabled:text-litt-fg-disabled";

/* Four 8px corner marks that snap in on hover/active/focus-visible (never on disabled). */
const brackets =
  "pointer-events-none absolute inset-0 opacity-0 bg-no-repeat " +
  "transition-opacity duration-(--litt-dur-instant) ease-litt " +
  "group-enabled:group-hover:opacity-100 group-enabled:group-active:opacity-100 group-enabled:group-focus-visible:opacity-100 " +
  "[background-image:linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor)] " +
  "[background-size:8px_2px,2px_8px,8px_2px,2px_8px,8px_2px,2px_8px,8px_2px,2px_8px] " +
  "[background-position:left_top,left_top,right_top,right_top,left_bottom,left_bottom,right_bottom,right_bottom]";

export function ButtonHeatBody({ variant, size, iconOnly, sizeClass, shapeClass, blockClass, className, fun, children, spinner, loading, rootProps }: ButtonBodyProps) {
  const { style, ...root } = rootProps;
  const bracketTone = variant === "primary" ? " text-litt-accent-fg" : variant === "danger" ? " text-litt-danger" : " text-litt-accent-text";
  const squareShape = shapeClass.replace(/\brounded-\S+/g, "rounded-none");
  return (
    <button
      {...root}
      data-body="heat"
      className={[base, sizeClass, iconOnly ? "px-0" : pads[size], variants[variant], disabledLook, squareShape, blockClass, className].join(" ")}
      style={fun ? { ...fun, ...style } : style}
    >
      <span aria-hidden="true" className={brackets + bracketTone} />
      <span className="inline-flex items-center justify-center">{children}</span>
      {loading && (
        <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
          {spinner}
        </span>
      )}
    </button>
  );
}
