---
name: NumberFlow
url: https://number-flow.barvian.me
repo: https://github.com/barvian/number-flow
licence: MIT
cost: free
layers: [motion]
install: npm i -E @number-flow/react@0.6.2
status: adopted
verdict: adopt
good_for: [numbers that roll digit by digit, Intl-formatted readouts (currency, percent, compact), headings and timers that wrap (per-digit max), counters that roll the direction of change (trend)]
tried_on: 2026-12-02
example: app/lab/motion-extras/
---

# NumberFlow

## What it is

An animated number component by Maxwell Barvian. It formats a value with `Intl.NumberFormat`, then rolls each digit to its new value. It's a custom element (`<number-flow-react>`) with a shadow root, wrapped for React; the only other dependency is the `number-flow` core. Found through [Skecher UI](skecher-ui.md), whose add-to-cart, spring-slider and halftone-chart components use it.

## How to recognise it

- **On screen:** numbers whose digits roll vertically to their new value, with formatting (currency, grouping, percent) intact and the width easing as digits are added.
- **Gives it away:** each digit rolls on its own, separators stay put, and digits slide up or down by trend, with a soft mask at the top and bottom of the digits.
- **Not to confuse with:** odometers that carry (Tactile UI), or drum wheels with printed figures (Bevel).
- **Our frames:** `/lab/motion-extras` (a compass readout and figures) and the readout in `/lab/visx`.

## What it can do, and what it can't

Tried on 2 December 2026 with 0.6.2 in Next 16.4 and React 19.3.

**Formatting** through `format` and `locales`: currency (`{ style: "currency", currency: "GBP" }` with `en-GB` gave £4,820.00), percent with fixed decimals (99.90%), compact notation (1.3m), zero-padding (`minimumIntegerDigits: 3` gave 000°), `prefix` and `suffix`.

**Motion controls:**
- `trend` (`1`, `-1` or a function) sets which way the digits roll.
- `digits={{ 2: { max: 3 } }}` makes a digit wrap: for a heading, the hundreds digit wraps 3 to 0, so 359 rolls to 000 rather than back through every number.
- `plugins={[continuous]}` spins through the numbers in between.
- `NumberFlowGroup` keeps several readouts animating in step.
- Timing is set through `transformTiming`, `spinTiming` and `opacityTiming`.
- It respects reduced motion by default (`respectMotionPreference`).

**What we checked:**
- The values, formats and suffix rendered correctly.
- A new value replaced the old one (the Shuffle button).
- The heading readout followed the dial through drag and keys.

**Not checked:** the roll animation frame by frame, because the pane throttled frames.

**Watch out:**
- **The digits live in a shadow root.** The light-DOM `textContent` is a stale style string plus the first value, so read values from your own state, or name the control with ARIA, rather than scraping the element.
- **It can't animate non-numeric text.** For words, use Motion (the blur text swap).

## What we made with it

`app/lab/motion-extras/`, at http://localhost:3011/lab/motion-extras:
- **Heading dial** (`_components/compass-readout.tsx`): a flickable compass's parts, without the motion blur.
  - An SVG compass card you drag round, using pointer angle maths. A flick coasts on and settles on the nearest 5°: the throw is projected from its release speed, snapped, and reached with a Motion spring carrying that speed.
  - A fixed amber needle, and a NumberFlow heading (`000°`) with a cardinal point.
  - It's a `role="slider"` with arrow keys (5°, or 15° with Shift).
- **Readouts** (`_components/readouts.tsx`): spend in GBP, uptime in percent, compact requests and an error count, grouped with `NumberFlowGroup`. A Shuffle button, and a switch for the `continuous` plugin.

## When to reach for it

- **Any changing number in the UI:** totals, prices, timers, headings, scores. Prefer it to our hand-built slot roll (Reveal to Copy) for anything formatted.
- **Use `trend` and `digits` max** for values that wrap or move both ways.
- **For words or icons,** use [Motion](motion.md).
