---
name: Kino
url: https://kinoui.com
repo: https://github.com/LGLabGreg/kino
licence: MIT (components); a Pro tier is planned
cost: free
layers: [motion, behaviour]
install: null
status: candidate
verdict: idea bank
good_for: [motion-first components on UI SDK, six motion roles and a global feel setting, odometer roll, throwable card deck, toast deck]
tried_on: null
example: null
---

# Kino

## What it is

Motion-first React components, charts and blocks by LGLab, built on Vercel's UI SDK. Each plays one of six motion roles, and a "feel" setting retimes every component. An agent bridge lets an in-app agent operate the controls. 3 stars, pushed 2 December 2026; the public repo is published from a private source.

## How to recognise it

- **On screen:** motion-first components with a "feel" setting that retimes them: rolling digits, a throwable deck, a toast deck that spreads on hover, drawers, islands, pills.
- **Gives it away:** a toast deck that spreads on hover and a throwable card deck; one "feel" setting retimes everything.
- **From its own demos** (read from its pages, not seen running): https://kinoui.com

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 846 entries (numbered variants of about 190 base items).
  - `roll`: odometer-style digit and text roll, no dependencies;
  - `animated-number`: rolls, spins or counts;
  - `deck` (drag and throw), `toast` (a stacked deck that spreads on hover), `confirm-button`, `drawer`, `island`, `pill`, `swap`, `glide`, `motion-tokens`, `sheet-physics`.
- **Needs:** `@ui-sdk/react` and `@ui-sdk/core` (about 100 items, still beta), `lucide-react`, cva, and d3 for charts; needs Tailwind v4.
- **Timing:** exposed as motion tokens; there's no study format like microinteractions.dev.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@kino`), passed on by the main thread.

## When to reach for it

Rolling digits (`roll`) and for the [UI SDK](ui-sdk.md) story: it's the heaviest UI SDK user we've found. Try `roll`, then `deck`.
