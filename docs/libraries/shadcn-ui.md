---
name: shadcn/ui
use_it_for: Every standard control; the registry format other kits install through
category: [Controls and dials]
tags: []
tried: yes
made_with: ["[Particle Toggle](https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR)", "[Deployment Deck](https://claude.ai/artifact/JdGfec9yEbNMBW3ZnCmcUy)"]
link: "https://ui.shadcn.com"
price: Free
---

# shadcn/ui

## What it is

Copy-in React components on Radix (or Base UI) and Tailwind, by shadcn. Also a CLI and registry format that other libraries (Skecher UI, canvas-ui, illos) ship through.

Source: https://github.com/shadcn-ui/ui · MIT

## How to recognise it

- **On screen:** neat, neutral controls with 1px borders, a medium radius and a stone or zinc grey palette: buttons, inputs, switches, tabs, selects, dialogs and toasts that look like Vercel's dashboards.
- **Gives it away:** the switch (a pill with a round thumb that slides), the select with a chevron and a check in the open list, focus rings drawn as a soft outer ring, and data-slot attributes in the DOM.
- **Not to confuse with:** kits built on it (Kokonut, SmoothUI, Cult UI) add motion and texture on top; plain shadcn barely moves.
- **Our frames:** every piece's controls, and the Switch, Slider, Select and Tabs in any lab route (for example `/lab/soundcn`).

## What it can do, and what it can't

- Gives every standard control, owned as source in `components/ui/`.
- Its registry format is how third-party parts install, and how our own kit could be packaged for our agents.
- **Sizing a Switch from outside fails silently** (found by Making, 2 December 2026). The Switch sets its size with `data-[size=default]:h-[18.4px] data-[size=default]:w-[32px]`. A plain `size-full` in `className` loses to them (class plus attribute outranks one class), and `cn` doesn't drop them because the variants differ. Stretching a Switch over the particle toggle as an invisible hit layer left a 32×18 target in the corner. Pass the override with the same variant: `data-[size=default]:size-full` (fixed in `components/particle-toggle/particle-toggle.tsx`, commit 1794648).
- Can't: anything "alive". It's the base the motion, material and field layers sit on.

## What we tried

*Before the reshape:* tried on 2026-10-11; install `npx shadcn@latest add <component>`; example `components/ui/`.

Every replica uses its parts. 24 components are installed in `components/ui/`.

## When to reach for it

Always first, per CLAUDE.md. Reach past it only for motion, material and field layers.
