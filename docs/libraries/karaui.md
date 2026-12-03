---
name: karaUI
url: "https://karaui.kamisama-v0.my.id"
repo: "https://github.com/kamisama-v0/Karaui"
licence: MIT
cost: free
layers: [motion, behaviour]
install: null
status: candidate
verdict: idea bank
good_for: [range sliders with wave and bubble variants, text scramble and shimmer, AI agent controls like context meter, morphing popovers and modals]
tried_on: null
example: null
---

# karaUI

## What it is

Made by kamisama-v0. Animated React components, AI agent interfaces and app blocks on Motion and Tailwind, with ten switchable design styles. Repo has 4 stars and was last pushed 2026-11-03.

## How to recognise it

- **On screen:** standard-looking app controls given extra life: sliders that wave or bubble, selects that morph open from their trigger, toasts that stack, numbers that tick, a context meter ring that expands into a bar.
- **Gives it away:** the wavy or bubbling slider and the select that morphs open from its trigger. Ten switchable looks (minimalism, neobrutalism, swiss, retro, bento and more) change the whole set.
- **Not visible in a clip:** long, specific item descriptions; variant names like `range-slider-wave`, `action-swap-roll`, `select-morph`, `popover-morph`; light and dark tokens per style.
- **From its own demos** (read from its pages, not seen running): https://karaui.kamisama-v0.my.id

## What it can do, and what it can't

From its site, repo and registry index, Registries 201–300. **Not tried yet.**

- 213 items: 145 components and 68 blocks. The homepage text splits them as 26 AI agent components, 62 blocks and 78 primitives.
- Standouts: `range-slider-wave`, `range-slider-bubble`, `range-slider-fluid`, `wheel-picker`, `text-scramble`, `chromatic-text-reveal`, `action-swap-blur`, `animated-toast-stack`, `pull-to-refresh`, `morphing-modal`.
- Dependencies: `clsx` and `tailwind-merge` almost everywhere, `motion` in 210, `lucide-react` in 123; a few use `shiki`, `@tanstack/react-virtual`, `lenis` and `@paper-design/shaders-react`.
- Free, MIT.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@karaui`).

## When to reach for it

Reach for it when you need a distinctive variant of an ordinary control. Try `range-slider-wave` and `wheel-picker` first.
