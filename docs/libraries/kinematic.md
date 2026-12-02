---
name: Kinematic
url: https://kinematic.design
repo: https://github.com/Soumyadas15/kinematic
licence: MIT
cost: free
layers: [behaviour, motion]
install: null
status: candidate
verdict: try
good_for: [one live activity surface that morphs between uploads and agents and timers and calls, a toast that becomes an island]
matches: [dismiss or accept stack]
tried_on: null
example: null
---

# Kinematic

## What it is

One live "activity" surface by Saumya Das (Soumyadas15) that morphs between uploads, agent runs, music, calls and timers instead of stacking toasts. 6 stars, pushed 20 November 2026.

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 7 items: `activity` (5 files with its own store), `activity-player`, `activity-timer`, `activity-call`, `gradient-orb`, plus a motion lib and a controllable-state hook.
- **How it works:** mount `<ActivityViewport layout="single" />` once at the root, then call `activity.track({...})` from anywhere, even outside React. A new activity morphs the existing surface. It sits small and opens when looked at, like an island.
- **Needs:** `motion` and `lucide-react`.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@kinematic`), passed on by the main thread.

## When to reach for it

The "toast that morphs into an island" idea, already built. Compare with [affectUI](affect-ui.md)'s stack, Ding and Cloudlet. Try `activity`, then `activity-timer`.
