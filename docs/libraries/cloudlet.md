---
name: Cloudlet
use_it_for: Notification toasts that collapse to a pill and morph into an island card, with an onboarding spotlight and colour picker that morph the same way
category: [Toasts and card stacks, Morphs and transitions]
tags: [plain ui, toast stack, dynamic island, morph, popover, springy]
tried: no
made_with: []
link: "https://cloudlet.dev/toaster"
price: Free
---

# Cloudlet

## What it is

A React toaster by Meerzus whose stack collapses to a pill and morphs into an "Island" card with operations and forms, on in-house springs, themed by shadcn tokens. Also a morphing colour picker, palette, onboarding tour and notification centre. 46 stars, pushed 2 December 2026. Candidate from the shadcn registry index (`@cloudlet`), passed on by the main thread.

Source: https://github.com/Meerzus/cloudlet · MIT

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): toasts that stack, collapse into a small pill, then morph into an "Island" card with actions; an onboarding spotlight that morphs from one target to the next.
- **Gives it away** (read): no on-screen signature known yet; it would need seeing running.
- **From its own demos** (read from its pages, not seen running): https://cloudlet.dev/toaster

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 5 items: `toaster`, `notification-center`, `onboarding` (a cutout that morphs from target to target), `color-picker`, `color-palette`.
- **Needs:** `@cloudlet/toast` 1.6.0 from npm for the toaster and notification centre; you own a toast controller.
- **Worth trying first:** `toaster` and `onboarding`, for morphing notification surfaces. Compare with [Ding](ding.md), [Kinematic](kinematic.md) and [affectUI](affect-ui.md).

## What we tried

## Not this

- **For a card stack that one card falls out of** ([toast-stack comparison](comparisons/toast-stacks.md), ruled out at screening, 3 December 2026). The toaster collapses to a pill and morphs into an "Island". Its stack behaviour lives in the npm package `@cloudlet/toast` 1.6.0; the registry item is a thin wrapper.
