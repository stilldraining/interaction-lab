---
name: Stealth UI
url: "https://www.stealth.pm/ui"
repo: null
licence: not found
cost: free (all 326 items served openly; no pricing found)
layers: [behaviour, motion, sound]
install: null
status: candidate
verdict: idea bank
good_for: [rotary dials and detent sliders, springy tactile controls, morphing dialogs and popovers, dynamic island pills]
tried_on: null
example: null
---

# Stealth UI

## What it is

Stealth UI, the component library on stealth.pm, a hand-kept index of interface craft (no maker name credited on the pages I read). 326 registry items; no source repo found; the nearest GitHub repo is paragonhq/stealth-skills (MIT, 0 stars) for agent skills.

## How to recognise it

- **On screen:** Everyday controls that feel alive: a rotary knob with a bipolar arc and rolling readout, a slider that resists near named stops and springs into place, a floating button that fans out actions, a card that opens into its own dialog and folds back, a squash-and-stretch like heart, a rubber-band pull-to-refresh.
- **Gives it away:** Ordinary-looking controls with physical motion: a slider that resists near its stops, a card that opens into a dialog and folds back, a squashing heart.
- **Not visible in a clip:** Installs use `@stealth/` names plus shared `tokens`, `cn`, `motion` and `use-controllable-state` items and a `styles/stealth.css` import. Each item has a one-line motion description, and pages promise keyboard, screen reader and reduced-motion support.
- **From its own demos** (read from its pages, not seen running): https://www.stealth.pm/ui

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. **Not tried yet.**

- 326 items across about 28 groups (actions, sliders and dials, pickers, forms, loading, notifications, dialogs, menus, search, navigation).
- Standouts: `dial`, `detent-slider`, `speed-dial`, `morph-dialog`, `morph-popover`, `dynamic-island`, `hold-to-confirm`, `like-button`, `pull-to-refresh`, `skeleton-swap`, `histogram-range`, `media-scrubber`, `zoom-control`, `promise-toast`.
- Dependencies: `motion` in 282 items, `@base-ui/react` in 197, `@number-flow/react` in 102 (rolling numbers). No three.js or shaders.
- Install `tokens` first (colours, shadows, easing, keyframes in `styles/stealth.css`, imported after Tailwind); components land in `components/ui/`.
- Licence not found on the pages or an owning repo, so check before relying on it.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@stealth`).

## When to reach for it

Reach for it when you want tactile, spring-driven controls with rolling numbers. Try `dial` and `detent-slider` first.
