---
name: Doto UI
url: https://doto-ui.ahmadraza.cv
repo: https://github.com/MrRealORG/doto-ui
licence: MIT
cost: free
layers: [material, field, behaviour]
install: null
status: candidate
verdict: try
good_for: [Nothing OS-style dot-matrix primitives (dots and dot font and dot canvas), dot lens, hold to confirm, flip clock, swipe deck]
matches: [LED dot matrix]
tried_on: null
example: null
---

# Doto UI

## What it is

Dot-matrix React components in the style of Nothing OS, by Ahmad Raza (MrReal). The repo is new (0 stars, pushed 29 November 2026).

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 83 items.
  - dot matrix: `dots`, `dotfont`, `dot-canvas`, `dot-lens`, `interactive-dot-grid`, `glyph-progress`;
  - numbers and clocks: `count-up` (possibly a plain tween, not a roll), `flip-clock`;
  - confirm: `hold-confirm`, `long-press`;
  - other: `status-bar`, `morph-menu`, `volume-hud`, `swipe-deck`, `passcode-keypad`, and `sfx` (a sound lib).
- **Needs:** mostly nothing from npm (`lucide-react` for a few). Most items pull its `doto-theme` and `tokens` items, so expect its own styling.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@doto-ui`), passed on by the main thread.

## When to reach for it

The LED dot-matrix part in Nothing OS style. Try `dots` and `dotfont` first, then `hold-confirm`.
