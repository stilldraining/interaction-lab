---
name: Kinematic
use_it_for: One live activity surface that morphs between uploads and agents and timers and calls; a toast that becomes an island
category: [Toasts and card stacks]
tags: []
tried: no
made_with: []
link: "https://kinematic.design"
price: Free
---

# Kinematic

## What it is

One live "activity" surface by Saumya Das (Soumyadas15) that morphs between uploads, agent runs, music, calls and timers instead of stacking toasts. 6 stars, pushed 20 November 2026.

Source: https://github.com/Soumyadas15/kinematic · MIT

## How to recognise it

- **On screen:** one small "activity" surface (like a Dynamic Island) that morphs between an upload with progress, an agent run, music, a call and a timer, expanding when you look at it.
- **Gives it away:** a single morphing pill instead of stacked toasts.
- **From its own demos** (read from its pages, not seen running): https://kinematic.design

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 7 items: `activity` (5 files with its own store), `activity-player`, `activity-timer`, `activity-call`, `gradient-orb`, plus a motion lib and a controllable-state hook.
- **How it works:** mount `<ActivityViewport layout="single" />` once at the root, then call `activity.track({...})` from anywhere, even outside React. A new activity morphs the existing surface. It sits small and opens when looked at, like an island.
- **Needs:** `motion` and `lucide-react`.

## What we tried

Nothing yet. Candidate from the shadcn registry index (`@kinematic`), passed on by the main thread.

## Not this

- **For a stack of cards** ([toast-stack comparison](comparisons/toast-stacks.md), ruled out at screening, 3 December 2026): it's one live-activity surface that morphs between states, not a deck.

## When to reach for it

The "toast that morphs into an island" idea, already built. Compare with [affectUI](affect-ui.md)'s stack, Ding and Cloudlet. Try `activity`, then `activity-timer`.
