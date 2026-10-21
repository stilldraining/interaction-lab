# Reveal to copy: spec

Source: the video in `reference/x-nitishkmrk-2100473828035932433/`, from https://x.com/nitishkmrk/status/2100473828035932433 ("reveal to copy interaction"). It's someone else's work, so the media stays out of git and out of published pages. `MOTION.md` there has the timeline.

The video is 960 × 960 at 60fps, about 3× scale (the field is 680 × 116 video px). CSS px below.

## What it is

A masked card number with a single button. The button's job changes with the state:

1. **Masked:** "4485 ×××× ×××× 7516", with an indigo eye button.
2. **Tap the eye (revealed):**
   - Each hidden digit rolls in like a slot machine: the × slides down and out while the digit drops in from above, with a little blur, staggered left to right.
   - A soft dim band then sweeps across the whole number once.
   - The button becomes a mint copy button, outlined by a green countdown ring that drains around it over about 4s.
3. **Tap copy (copied):** the number goes to the clipboard and the button flashes a white check on solid green. After about a second it re-masks.
4. **Ring runs out:** it re-masks without copying. The digits roll back to ×, and the eye returns.

## Layout and sizes

- **Field:** 228 × 40, 8px radius, fill `#faf9fe`, 1px `#e5e3eb` border, 12px left padding. The page is white.
- **Number:** 13px / 500, tabular digits, `#1c1b22`. Groups of four, separated by a space. Masked digits show "×".
- **Button:** 28 × 28 with an 8px radius, 6px from the field's right edge, holding a 15px icon.

| State | Fill | Icon |
|---|---|---|
| Eye | `#e4e1fc` | `#5241c6` |
| Copy | `#cbf6d2` | `#36c459`, plus the green countdown ring: 2px, on the button's outline |
| Check | `#34c759` | white |

## Components

- shadcn `Button` for the action, with lucide `Eye`, `Copy` and `Check`.
- The digits are plain spans (`aria-hidden`). The field's accessible text is the masked or full number, and a live region announces "Copied".

## Motion (from the frames; guesses noted)

| Move | Plan |
|---|---|
| Digit roll | The outgoing character slides down 8px and fades with a 2px blur. The incoming one comes from 8px above. 0.22s, 0.04s apart, left to right. |
| Sweep | After the reveal, each character dips to 35% opacity and back (0.3s), starting 0.05s apart, left to right |
| Button | Colours cross-fade (0.2s). The icon swaps through a scale and blur. |
| Countdown | The ring drains from full over 4s, linearly. Re-masks at the end. |
| Copied | The check holds 1.1s, then re-masks |
| Reduced motion | No roll or sweep; characters swap directly. The countdown still runs. |
