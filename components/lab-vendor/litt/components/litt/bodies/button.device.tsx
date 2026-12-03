"use client";
// LAB: vendored from the litt registry item "button" (https://littmd.vercel.app, no licence stated), 2026-12-03.
// @litt/button 2026.12.01. What changed: https://littmd.vercel.app/changelog.md

/**
 * Button, Device's body (proposals/worlds.md, Bodies; proposals/device.md): a key.
 *
 * - Anatomy: the button is the 44px target. Behind it sits the skirt, its own element, the key's face darkened and
 *   stepped 2px down; on it stands the face, on the Device key tokens (--litt-block, --litt-highlight, the dark rim). The label
 *   is in the mono at the title weight and rides on the face.
 * - Press: the face and its label sink the whole --litt-press-depth (2px) onto the skirt on the instant tier, and the lit
 *   edge gives way to the shade of a key that is down. Under reduced motion the depth is 0, so the key does not
 *   travel, and the fill still darkens to show the press. Fun mode's deeper sink is not used: a key's travel is its
 *   2px.
 * - Variants: primary is the ink key, --litt-fg with --litt-canvas words (Device's color rule, plans/024: orange is a hand on it,
 *   never a key's fill), so in dark it is the light key. Secondary is a key in the
 *   body's grey (--litt-block). Danger is that key with its words in --litt-danger; in a dialog's footer it is the confirm, the
 *   one red key. Ghost is a flat label with no key; pressed, it sinks into a well (--litt-tray with --litt-tray-shade), the
 *   label a half step down.
 * - A disabled button lies flat: no skirt, a hairline, --litt-fg-disabled words. Loading keeps the label mounted at
 *   opacity 0 and puts the spinner behind a small well of LCD glass (--litt-field, --litt-field-ink), so the width holds.
 * - Corners: the key's own em radius, --litt-radius-key (0.7em of its label's size, R9's exception for Device); an
 *   icon-only key stays round. The face is `data-part="key"`.
 * - The contract (props, aria-busy, aria-disabled, sizes, label, spinner) is button.tsx's.
 */
import type { KeyboardEvent, PointerEvent } from "react";
import type { ButtonBodyProps, ButtonVariant } from "../button";
import { useSound } from "../../../lib/litt/motion/sound";

const base =
  "litt-target group relative inline-flex shrink-0 items-center justify-center whitespace-nowrap select-none font-litt-title font-litt-mono " +
  "cursor-pointer [-webkit-tap-highlight-color:transparent] disabled:cursor-not-allowed data-loading:cursor-wait " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-litt-focus";

/* The face's edge: the lit top, a darker lower edge and the rim. Down, the lit edge gives way to the shade of a key that is pressed. */
const edgeUp =
  "[--key-edge:var(--litt-highlight),inset_0_-1px_0_color-mix(in_oklab,black_10%,transparent),0_0_0_1px_color-mix(in_oklab,black_18%,transparent)]";
const edgeDown =
  "enabled:not-data-loading:active:[--key-edge:inset_0_1px_2px_color-mix(in_oklab,black_14%,transparent),0_0_0_1px_color-mix(in_oklab,black_18%,transparent)]";
const edgeDisabled = "disabled:[--key-edge:inset_0_0_0_1px_var(--litt-line)]";

const keyed =
  edgeUp + " " + edgeDown + " " + edgeDisabled + " disabled:[--key:var(--litt-surface-2)] disabled:text-litt-fg-disabled";

const variants: Record<ButtonVariant, string> = {
  primary:
    keyed + " text-litt-canvas [--key:var(--litt-fg)] hover:[--key:color-mix(in_oklab,var(--litt-fg),var(--litt-canvas)_12%)] " +
    "enabled:active:[--key:color-mix(in_oklab,var(--litt-fg),var(--litt-canvas)_20%)]",
  secondary:
    keyed + " text-litt-fg [--key:var(--litt-block)] hover:[--key:var(--litt-block-hover)] " +
    "enabled:active:[--key:color-mix(in_oklab,var(--litt-block),var(--litt-fg)_10%)]",
  danger:
    /* The red words lean a third toward --litt-fg and the key goes darker under the hand, so the words keep 4.5:1 on the key in both themes. */
    keyed + " text-[color-mix(in_oklab,var(--litt-danger),var(--litt-fg)_35%)] [--key:var(--litt-block)] hover:[--key:color-mix(in_oklab,var(--litt-block),black_6%)] " +
    "enabled:active:[--key:color-mix(in_oklab,var(--litt-block),black_14%)] " +
    /* A dialog's confirm: the one red key. These rules sort after the key's, so they win its ties (hover, press). */
    "in-[[data-dialog-footer]]:enabled:text-litt-danger-fg in-[[data-dialog-footer]]:enabled:[--key:var(--litt-danger)] " +
    "in-[[data-dialog-footer]]:enabled:hover:[--key:color-mix(in_oklab,var(--litt-danger),var(--litt-fg)_10%)] " +
    "in-[[data-dialog-footer]]:enabled:active:[--key:color-mix(in_oklab,var(--litt-danger),var(--litt-fg)_18%)]",
  ghost:
    "text-litt-fg-muted [--key:transparent] [--key-edge:0_0_0_0_transparent] disabled:text-litt-fg-disabled disabled:[--key:var(--litt-surface-2)] " +
    "disabled:[--key-edge:inset_0_0_0_1px_var(--litt-line)] " +
    "hover:text-litt-fg hover:[--key:color-mix(in_oklab,var(--litt-fg)_6%,transparent)] " +
    "enabled:not-data-loading:active:text-litt-fg enabled:not-data-loading:active:[--key:var(--litt-tray)] enabled:not-data-loading:active:[--key-edge:var(--litt-tray-shade)]",
};

const down = "group-[:enabled:not([data-loading]):active]:translate-y-(--litt-press-depth)";
const downHalf = "group-[:enabled:not([data-loading]):active]:translate-y-[calc(var(--litt-press-depth)/2)]";

export function ButtonDeviceBody({ variant, iconOnly, sizeClass, shapeClass, blockClass, className, children, spinner, loading, disabled, rootProps }: ButtonBodyProps) {
  const { style, onPointerDown, onPointerUp, onKeyDown, onKeyUp, ...root } = rootProps;
  const { play } = useSound();
  const quiet = !!disabled || loading || "data-silent" in root;
  const ghost = variant === "ghost";
  const round = iconOnly ? "rounded-litt-pill" : "rounded-litt-key";
  return (
    <button
      {...root}
      onPointerDown={(e: PointerEvent<HTMLButtonElement>) => {
        onPointerDown?.(e);
        if (!quiet && !e.defaultPrevented && e.button === 0) play("key-down");
      }}
      onPointerUp={(e: PointerEvent<HTMLButtonElement>) => {
        onPointerUp?.(e);
        if (!quiet && !e.defaultPrevented && e.button === 0) play("key-up");
      }}
      onKeyDown={(e: KeyboardEvent<HTMLButtonElement>) => {
        onKeyDown?.(e);
        if (!quiet && !e.defaultPrevented && !e.repeat && (e.key === "Enter" || e.key === " ")) play("key-down");
      }}
      onKeyUp={(e: KeyboardEvent<HTMLButtonElement>) => {
        onKeyUp?.(e);
        if (!quiet && !e.defaultPrevented && (e.key === "Enter" || e.key === " ")) play("key-up");
      }}
      data-body="device"
      className={[base, sizeClass, variants[variant], shapeClass, blockClass, className].join(" ")}
      style={style}
    >
      {!ghost && (
        <span
          aria-hidden="true"
          className={
            "pointer-events-none absolute inset-0 translate-y-[2px] bg-[color-mix(in_oklab,black_42%,var(--key))] " + round +
            " shadow-[0_0_0_1px_color-mix(in_oklab,black_22%,transparent)] " +
            "group-disabled:hidden forced-colors:hidden"
          }
        />
      )}
      <span
        data-part={ghost ? undefined : "key"}
        className={
          "pointer-events-none absolute inset-0 bg-(--key) shadow-(--key-edge) " + round + " " +
          "transition-[background-color,translate] duration-(--litt-dur-instant) ease-litt " +
          (ghost ? "" : down + " ") +
          "forced-colors:border"
        }
      />
      <span
        className={
          "relative inline-flex items-center justify-center gap-litt-control transition-[translate] duration-(--litt-dur-instant) ease-litt " +
          (ghost ? downHalf : down)
        }
      >
        {children}
        {loading && (
          <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
            <span className="grid size-6 place-items-center rounded-litt-pill bg-litt-field text-litt-field-ink shadow-(--litt-field-shade) forced-colors:border">
              {spinner}
            </span>
          </span>
        )}
      </span>
    </button>
  );
}
