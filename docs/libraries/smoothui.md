---
name: SmoothUI
use_it_for: Depth stacks with focus pull, swipe decks, steppers, holographic foil cards and WebGL shader transitions between views
category: [Kits and sections, Toasts and card stacks]
tags: [plain ui, toast stack, swipe deck, drag, blur, tilt, iridescent, shader, chrome, glass, webgl]
tried: yes
made_with: []
link: "https://smoothui.dev"
price: Free
---

# SmoothUI

## What it is

A shadcn registry of 278 items by Edu Calvo (educlopez on GitHub). The repo is MIT, has about 1,100 stars, was pushed 2 December 2026, and is in Vercel's open-source programme. It holds:
- motion components: stacks, decks, steppers, text effects, transitions;
- shader and WebGL pieces: shader reveals, SDF transitions, liquid metal, dither;
- material effects: holographic foil, emboss, glass;
- page sections and AI chat parts.

It's built with React, Tailwind, shadcn and Motion, and has its own CLI and MCP support.

Source: https://github.com/educlopez/smoothui · MIT

## How to recognise it

- **On screen** (seen): a 3D stack of panels receding with blur (Time Machine), a deck of cards you throw left or right with a tilt, a stepper, a holographic foil card, and shader transitions between views.
- **Gives it away** (seen): the blur on panels behind the front one, and the throw pivoting from below the card.
- **Our frames** (seen): `/lab/smoothui`.

## What it can do, and what it can't

Tried on 2 December 2026 with five items through shadcn 4.21.4, in Next 16.4, React 19.3 and Motion 12. Marked seen unless it says read.

**Install** (seen):
- `@smoothui` is in shadcn's registry directory (healthy). The CLI added it to `components.json` by itself.
- Each item is one `index.tsx` in `components/smoothui/<item>/`, which we moved to `components/lab-vendor/smoothui/` (see the index). They need only `motion`.
- **Its tokens go into our `globals.css`.** `time-machine-stack` and `card-swipe-deck` depend on SmoothUI's `tokens` item, which added 185 lines:
  - colour ramps (`--smooth-50` to `--smooth-1000`), plus amber, blue, green, info, success, warning and brand colours, in light and dark;
  - their `@theme` mappings;
  - three utilities (`focus-ring`, `focus-ring-within`, `overlay-surface`).

  It only adds, so none of our tokens changed. One generated name is doubled: `--color-color-destructive-hover`.
- **Its CSS now lives on its lab page, not in `globals.css`** (2 December 2026). `globals.css` is built into every published piece, so library styles stay scoped: copied as installed into `components/lab-vendor/smoothui/smoothui.css`, a small Tailwind entry (`@reference "../../../app/globals.css"`, then `@import "tailwindcss/utilities.css" layer(utilities) source(none)` and `@source` on its folder and lab route, with no preflight) so its own utilities still compile. Only its lab pages import it. `/lab/smoothui` and `/lab/instrument-panel` import it; Making removed the originals (ba80716).

**What worked** (seen):
- **Time Machine Stack** (the **depth stack with focus pull**):
  - panels recede in 3D, pushed back and down and scaled, with the ones behind blurred;
  - scroll or the arrow keys bring the next panel forward;
  - a controlled `index` and `onIndexChange`.
- **Card Swipe Deck:**
  - drag a card left or right past `threshold`, and it throws away, swinging from a pivot below the card (the Tinder tilt);
  - stamp labels show in the corners, and a ref gives `swipeLeft()`, `swipeRight()` and `reset()`;
  - `onSwipe(id, direction)`. A real drag gave "PixiJS: try" and the Skip button gave "Spline: skip".
- **Animated Stepper:**
  - a controlled `currentStep`, horizontal or vertical, and it respects `useReducedMotion`;
  - we drove it from async work that resolves at uneven times, so it follows real status rather than a timer. That's what Aceternity's loader couldn't do.
- **Holographic Foil:**
  - a card with a foil print (prism, aurora, oil or gold) and an idle sheen sweep;
  - glare and a 3D tilt follow the pointer, and device tilt is optional on touch.
- **Shader Reveal Transition:**
  - a WebGL canvas covers the old content with a shader pattern, swaps in the new children, then uncovers;
  - eight variants (noise, wipe, circle, luma, planetary, stripes, push, zoom), keyed by `transitionKey`;
  - it respects reduced motion. We caught the noise variant mid-dissolve in pixel blocks.
- **Theming:** it all used our dark theme with no work.
- **No console errors.**

**Watch out** (seen):
- **Lint:** four files trip our React Compiler rules (`refs`, `set-state-in-effect`, `preserve-manual-memoization`). Each carries a one-line, rule-specific disable; their code is unchanged.
- **The tokens are worth knowing about** before installing a token-using item into a shared theme.

**Which item for which job:**
- (seen) **The depth stack with focus pull:** `time-machine-stack`.
- (seen) **Accept or dismiss by swipe:** `card-swipe-deck`. For a notification pile with close buttons, use [affectUI](affect-ui.md).
- (seen) **Steps with real status:** `animated-stepper`.
- (seen) **View-to-view transitions with a shader look:** `shader-reveal-*`. Our own [Paper shaders](paper-shaders.md) wipe is still the one locked to a CSS mask.
- (read) **Check its 278 items** before hand-building a motion part.

## What we tried

### 2026-12-02: Five parts in the lab

- **Version:** shadcn 4.21.4, in Next 16.4, React 19.3 and Motion 12.
- **Install:** `npx shadcn@latest add @smoothui/time-machine-stack @smoothui/card-swipe-deck @smoothui/animated-stepper @smoothui/holographic-foil @smoothui/shader-reveal-transition`.
- **Route:** `app/lab/smoothui/`, at http://localhost:3010/lab/smoothui, with the items moved to `components/lab-vendor/smoothui/`. Five parts filled with lab content:
  - **a swipe deck** of catalogue candidates: right to try, left to skip;
  - **a Time Machine stack** of our last six commits;
  - **a deploy stepper** driven by async steps;
  - **a foil trading card** for SmoothUI, with pattern buttons;
  - **a shader reveal** cycling through four lab routes, with all eight variants.
- **What we saw:** all five worked in our dark theme with no console errors (details above).
- **What bit us:** the `tokens` item added 185 lines to `globals.css` (one doubled name, `--color-color-destructive-hover`), so its CSS was moved to `components/lab-vendor/smoothui/smoothui.css`, imported only by its lab pages. Four files needed a one-line lint disable for our React Compiler rules.

## Not this

- **For a stack whose card falls away** ([toast-stack comparison](comparisons/toast-stacks.md), 4th of 6, 4/10). Time Machine's exit is fixed: the card drops by twice `offsetY`, scales up to 1 + 2 × `scaleStep` and fades on a 0.25 s ease-out, with no tilt or blur. The two cards' text overlaps for about two frames. The rest layout is right.
