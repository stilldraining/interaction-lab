# Action split: spec

Source: the video in `reference/x-withanimationui-2099386664506581042/`, from https://x.com/withAnimationUI/status/2099386664506581042 ("contextual action split"). It's someone else's work, so the media stays out of git and out of published pages. `MOTION.md` there has the timeline.

The video is 720 × 720 at about 58fps, roughly 3× scale (a 108px pill height gives 36 CSS px). Sizes below are CSS px.

## What it is

Two actions that split into contextual follow-ups:

| State | Left | Middle | Right |
|---|---|---|---|
| Idle | **Pay** (green ↗ circle) | (none) | **Request** (blue ↙ circle) |
| After Pay | Contact | Scan QR | ✕ |
| After Request | ✕ | Contact | My QR |

- **Pay:** the Pay pill becomes Contact, Scan QR grows out of the gap, and Request shrinks to its icon circle, which turns into ✕.
- **Request:** the mirror image. Pay shrinks to an ✕ on the left, Contact grows out of the gap, and Request becomes My QR.
- **✕:** reverses back to idle.

## Layout and sizes

- **Row:** centred, 6px between pills.
- **Pills:** 36px tall, fully rounded.
  - Pay and Request: a 28px coloured circle inset 4px, a 6px gap, the label, and 14px right padding.
  - Contact, Scan QR and My QR: 10px side padding, a 16px icon, a 6px gap, then the label.
  - ✕: a 36px circle with a 16px ✕.
- **Type:** 13px / 500, ink `#111`. Icons are 2px strokes in ink, and the arrows sit inside the colour circles.
- **Pill surface:** `#f4f4f4` on a `#f1f1f1` page, with a 1px top highlight, a hairline edge and a soft drop shadow. A low-contrast, soft "neumorphic" look.

## Colours

`--split-stage #f1f1f1`, `--split-pill #f5f5f5`, `--split-ink #111111`, `--split-pay #1de667`, `--split-request #52aaf1`.

## Components (shadcn mapping)

- `Button` for every slot.
- Lucide icons: `ArrowUpRight`, `ArrowDownLeft`, `CircleUserRound`, `QrCode` and `X`.
- Choosing a follow-up action (Contact, Scan QR or My QR) shows a sonner toast. The reference doesn't show what those do.
- The state lives in the URL: `?split=pay|request`, via nuqs.

## Motion (from the frames; guesses noted)

The structure is three fixed slots (left, middle, right). Each slot's width springs to fit its content, which keeps the row centred and lets the middle slot grow out of the gap.

| Move | Plan |
|---|---|
| Press | The pressed pill scales to 0.96 |
| Width | Spring, `visualDuration 0.38`, `bounce 0.25`. A little bouncier than the reference, so the pills jostle and kiss as they settle. |
| Content swap | Old content blurs out (0.15s). New content blurs in (0.25s, after 0.08s). Content is left-anchored, so a pill shrinking to a circle clips its label away on the right while the icon circle stays put. |
| Circle → ✕ | The colour circle fades as the ✕ fades in at the same centre (18px in), with the same blur. |
| Middle slot | Grows from 0 width, and its 6px gap opens with it |
| Goo (jelly join) | The pill shapes are drawn on their own layer behind the buttons (`action-split-goo.tsx`), through an SVG filter: Gaussian blur 4px, then alpha × 18 − 9. Pills at rest (6px apart) stay separate. Within about 5px they melt together; the middle pill starts tucked 20px under the pill it belongs to (Scan QR under Request, Contact under Pay; a transform, so neighbours don't move) and slides out. As they pass close (the middle pill growing out of the gap, or collapsing on close), they melt together through a neck and pinch apart, as in the reference. Shadows are added after the filter, and the content sits on top, unfiltered. Each blob follows its button with the same width spring. |
| Reduced motion | Swaps without the width spring or blur |
