---
name: Kino
use_it_for: Rolling digits, a throwable card deck and a spreading toast stack, all retimed by one feel setting, on UI SDK
category: [Kits and sections, Numbers and split-flap]
tags: [plain ui, rolling digits, swipe deck, toast stack, drag, dynamic island, chart]
tried: no
made_with: []
link: "https://kinoui.com"
price: Free
---

# Kino

## What it is

Motion-first React components, charts and blocks by LGLab, built on Vercel's UI SDK. Each plays one of six motion roles, and a "feel" setting retimes every component. An agent bridge lets an in-app agent operate the controls. 3 stars, pushed 2 December 2026; the public repo is published from a private source. Candidate from the shadcn registry index (`@kino`), passed on by the main thread.

Source: https://github.com/LGLabGreg/kino · MIT (components); a Pro tier is planned

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): motion-first components with a "feel" setting that retimes them: rolling digits, a throwable deck, a toast deck that spreads on hover, drawers, islands, pills.
- **Gives it away** (read): a toast deck that spreads on hover and a throwable card deck; one "feel" setting retimes everything.
- **From its own demos** (read from its pages, not seen running): https://kinoui.com

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 846 entries (numbered variants of about 190 base items).
  - `roll`: odometer-style digit and text roll, no dependencies;
  - `animated-number`: rolls, spins or counts;
  - `deck` (drag and throw), `toast` (a stacked deck that spreads on hover), `confirm-button`, `drawer`, `island`, `pill`, `swap`, `glide`, `motion-tokens`, `sheet-physics`.
- **Needs:** `@ui-sdk/react` and `@ui-sdk/core` (about 100 items, still beta), `lucide-react`, cva, and d3 for charts; needs Tailwind v4.
- **Timing:** exposed as motion tokens; there's no study format like microinteractions.dev.
- **Worth trying first:** `roll`, then `deck`.
- **For the [UI SDK](ui-sdk.md) story:** it's the heaviest UI SDK user we've found.

## What we tried
