---
name: beUI
url: "https://beui.dev"
repo: "https://github.com/starc007/ui-components"
licence: MIT (free library); beUI Pro has a separate paid licence
cost: free; Pro $249 lifetime ($199.20 in a Black Friday sale that ended Dec 1)
layers: [motion, behaviour, sound]
install: null
status: candidate
verdict: idea bank
good_for: [spring-driven controls and sliders, morphing popovers and modals, text scramble and rolling digits, UI sound kit and confetti]
tried_on: null
example: null
---

# beUI

## What it is

By starc007 (Saurabh in item metadata). Bespoke motion components for React, with a React Native sibling (beui-native). Repo has 2065 stars, last pushed 2026-12-02.

## How to recognise it

- **On screen:** tactile, spring-physics UI: pills that glide between hovered items, popovers and modals that morph out of their trigger, sliders with ruler, wave, bubble or fluid fills, slot-machine digits.
- **Gives it away:** popovers and modals that morph out of their trigger; button states that change from idle to loading to success; sliders with ruler or wave fills; digits that roll like a slot machine.
- **Not visible in a clip:** many -morph and action-swap-* item names, and named sounds (success-sound, coin-sound, switch-sound).
- **From its own demos** (read from its pages, not seen running): https://beui.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 1–100. **Not tried yet.**

- 237 items. Standouts: `morphing-modal`, `popover-morph`, `dynamic-island`, `animated-toast-stack`, `range-slider-wave`, `range-slider-ruler`, `wheel-picker`, `number-ticker`, `digit-swap`, `text-scramble`, `chromatic-text-reveal`, `sound-kit`, `voice-orb`, `click-burst`, `confetti`, `flight-seat-map`, `shader-background`.
- Dependencies: motion (183 items), clsx, tailwind-merge, lucide-react, `@floating-ui/dom`, lenis, `@paper-design/shaders-react` (one item), `@tanstack/react-virtual`.
- Most items depend on the `theme` item (https://beui.dev/r/theme.json), which adds tokens and animations on top of shadcn's.
- Also includes charts (order book, sankey, treemap), agent UI and casino-style toys.
- Free library under MIT; Pro adds 366+ premium blocks, templates and React Native screens.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@beui`).

## When to reach for it

Reach for it first for springy controls and sounds. Try `range-slider-wave`, `morphing-modal` and `sound-kit`.
