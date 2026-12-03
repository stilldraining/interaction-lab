---
name: NumberFlow
use_it_for: Rolling-digit readouts for prices, totals, timers and headings that keep their formatting as they change
category: [Numbers and split-flap]
tags: [plain ui, rolling digits, smooth, morph, css]
tried: yes
made_with: []
link: "https://number-flow.barvian.me"
price: Free
---

# NumberFlow

## What it is

An animated number component by Maxwell Barvian. It formats a value with `Intl.NumberFormat`, then rolls each digit to its new value. It's a custom element (`<number-flow-react>`) with a shadow root, wrapped for React; the only other dependency is the `number-flow` core. Found through [Skecher UI](skecher-ui.md), whose add-to-cart, spring-slider and halftone-chart components use it.

Source: https://github.com/barvian/number-flow · MIT

## How to recognise it

- **On screen** (seen): numbers whose digits roll vertically to their new value, with formatting (currency, grouping, percent) intact and the width easing as digits are added.
- **Gives it away** (read; the pane throttled frames, so the roll wasn't checked frame by frame): each digit rolls on its own, separators stay put, and digits slide up or down by trend, with a soft mask at the top and bottom of the digits.
- **Not to confuse with** (read): odometers that carry (Tactile UI), or drum wheels with printed figures (Bevel).
- **Our frames** (seen): `/lab/motion-extras` (a compass readout and figures) and the readout in `/lab/visx`.

## What it can do, and what it can't

**Formatting** (seen) through `format` and `locales`: currency (`{ style: "currency", currency: "GBP" }` with `en-GB` gave £4,820.00), percent with fixed decimals (99.90%), compact notation (1.3m), zero-padding (`minimumIntegerDigits: 3` gave 000°), `prefix` and `suffix`.

**Motion controls:**
- (seen) `trend` (`1`, `-1` or a function) sets which way the digits roll.
- (seen) `digits={{ 2: { max: 3 } }}` makes a digit wrap: for a heading, the hundreds digit wraps 3 to 0, so 359 rolls to 000 rather than back through every number.
- (seen) `plugins={[continuous]}` spins through the numbers in between.
- (seen) `NumberFlowGroup` keeps several readouts animating in step.
- (read) Timing is set through `transformTiming`, `spinTiming` and `opacityTiming`.
- (read) It respects reduced motion by default (`respectMotionPreference`).

**What we checked** (seen):
- The values, formats and suffix rendered correctly.
- A new value replaced the old one (the Shuffle button).
- The heading readout followed the dial through drag and keys.

**Where it fits** (read, our judgement):
- Any changing number in the UI: totals, prices, timers, headings, scores. Prefer it to our hand-built slot roll (Reveal to Copy) for anything formatted.
- Use `trend` and `digits` max for values that wrap or move both ways.

**Watch out:**
- (seen) **The digits live in a shadow root.** The light-DOM `textContent` is a stale style string plus the first value, so read values from your own state, or name the control with ARIA, rather than scraping the element.
- (read) **It can't animate non-numeric text.** For words or icons, use [Motion](motion.md) (the blur text swap).

## What we tried

### 2026-12-02: Compass heading and readouts in the lab

- **Version:** 0.6.2, in Next 16.4 and React 19.3.
- **Install:** `npm i -E @number-flow/react@0.6.2`.
- **Route:** `app/lab/motion-extras/`, at http://localhost:3010/lab/motion-extras.
- **Heading dial** (`_components/compass-readout.tsx`): a flickable compass's parts, without the motion blur.
  - An SVG compass card you drag round, using pointer angle maths. A flick coasts on and settles on the nearest 5°: the throw is projected from its release speed, snapped, and reached with a Motion spring carrying that speed.
  - A fixed amber needle, and a NumberFlow heading (`000°`) with a cardinal point.
  - It's a `role="slider"` with arrow keys (5°, or 15° with Shift).
- **Readouts** (`_components/readouts.tsx`): spend in GBP, uptime in percent, compact requests and an error count, grouped with `NumberFlowGroup`. A Shuffle button, and a switch for the `continuous` plugin.
- **Also used** for the readout in `/lab/visx`.
- **What we saw:** values, formats and the suffix rendered correctly, and the heading followed the dial. The roll animation wasn't checked frame by frame, because the pane throttled frames.
- **What bit us:** the digits live in a shadow root, so scraping `textContent` gives a stale string.
