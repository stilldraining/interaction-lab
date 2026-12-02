---
name: Bevel
url: https://bevel-ui.vercel.app
repo: https://github.com/hiteshbandhu/bevel
licence: MIT
cost: free
layers: [behaviour, material, sound]
install: null
status: candidate
verdict: try
good_for: [skeuomorphic controls modelled on real objects (guarded switch and annunciator and motorized fader and keycap), mechanical number wheel, split-flap board, synthesised feedback sound and haptics]
matches: [rolling digits, feedback sounds]
tried_on: null
example: null
---

# Bevel

## What it is

Skeuomorphic React components on Base UI and Tailwind v4 by hiteshbandhu, each modelled on a real object or patent. 6 stars, pushed November 2026.

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 58 items plus demos; every component needs the `bevel` foundation item (CSS tokens).
  - numbers and boards: `number-wheel`, `split-flap`;
  - **sound:** `feedback`, which gives opt-in Web Audio synthesised sound and haptics (`<BevelFeedback sound haptics>`), used by the key, lever, switch and knob items;
  - controls: `motorized-fader`, `detent-knob`, `annunciator`, `guarded-switch`, `key` (latches down while its action runs), `dial`, `engine-telegraph`, `dip-switch`, `toggle-lever`;
  - blocks: `agent-console`, `release-hall`, `review-desk`, `billing-desk`.
- **Needs:** `@base-ui/react` and `lucide-react`; no animation library.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@bevel`), passed on by the main thread.

## When to reach for it

Physical controls with sound built in. Try `number-wheel`, `key` and `feedback` first.
