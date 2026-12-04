---
name: shadcn/ui
use_it_for: Every standard control; the registry format other kits install through
category: [Kits and sections, Controls and dials]
tags: [plain ui, flat, switch, slider, popover, still, css]
tried: yes
made_with: ["[Particle Toggle](https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR) ([video](file:///C:/Users/Jack/Documents/Code/ui-interaction-replicator/showcase/videos/particle-toggle-round-1.mp4))"]
link: "https://ui.shadcn.com"
price: Free
---

# shadcn/ui

## What it is

Copy-in React components on Radix (or Base UI) and Tailwind, by shadcn. Also a CLI and registry format that other libraries (Skecher UI, canvas-ui, illos) ship through.

Source: https://github.com/shadcn-ui/ui · MIT

## How to recognise it

- **On screen** (seen): neat, neutral controls with 1px borders, a medium radius and a stone or zinc grey palette: buttons, inputs, switches, tabs, selects, dialogs and toasts that look like Vercel's dashboards.
- **Gives it away** (seen): the switch (a pill with a round thumb that slides), the select with a chevron and a check in the open list, focus rings drawn as a soft outer ring, and data-slot attributes in the DOM.
- **Not to confuse with** (read): kits built on it (Kokonut, SmoothUI, Cult UI) add motion and texture on top; plain shadcn barely moves.
- **Our frames** (seen): every piece's controls, and the Switch, Slider, Select and Tabs in any lab route (for example `/lab/soundcn`).

## What it can do, and what it can't

- (seen) Gives every standard control, owned as source in `components/ui/`. Reach for it first, per CLAUDE.md, and reach past it only for motion, material and field layers.
- (read) Its registry format is how third-party parts install, and how our own kit could be packaged for our agents.
- (seen) **Sizing a Switch from outside fails silently** (found by Making, 2 December 2026). The Switch sets its size with `data-[size=default]:h-[18.4px] data-[size=default]:w-[32px]`. A plain `size-full` in `className` loses to them (class plus attribute outranks one class), and `cn` doesn't drop them because the variants differ. Stretching a Switch over the particle toggle as an invisible hit layer left a 32×18 target in the corner. Pass the override with the same variant: `data-[size=default]:size-full` (fixed in `components/particle-toggle/particle-toggle.tsx`, commit 22768ae).
- (seen) Can't: anything "alive". It's the base the motion, material and field layers sit on.

## What we tried

### 2026-10-11: Base controls for every replica

- **Install:** `npx shadcn@latest add <component>`.
- **Path:** `components/ui/`, with 24 components installed.
- **What we saw:** every replica uses its parts.

### 2026-12-02: Switch as an invisible hit layer on the particle toggle

- **Path:** `components/particle-toggle/particle-toggle.tsx` (found by Making).
- **What bit us:** a plain `size-full` lost to the Switch's own `data-[size=default]:h-[18.4px] data-[size=default]:w-[32px]`, leaving a 32×18 target in the corner.
- **Fix:** pass the override with the same variant, `data-[size=default]:size-full` (commit 22768ae).
