---
name: 8bitcn/ui
url: "https://www.8bitcn.com"
repo: "https://github.com/TheOrcDev/8bitcn-ui"
licence: MIT
cost: free; sponsor page on the site
layers: [material]
install: null
status: candidate
verdict: watch
good_for: [pixel-bordered retro controls, game HUD bars and screens, title and chapter intros]
tried_on: null
example: null
---

# 8bitcn/ui

## What it is

Built by OrcDev and contributors; a copy-paste retro UI library on shadcn. The repo has 2092 stars and was last pushed 2026-11-05. The registry lists 121 items.

## How to recognise it

- **On screen:** chunky pixelated borders, pixel typeface, health, mana and XP bars, and game menus such as pause, game over, save slots and a character sheet.
- **Gives it away:** pixel-stepped borders on every standard control, plus game HUD bars and menus.
- **Not visible in a clip:** RPG vocabulary in item names (health-bar, mana-bar, xp-bar, quest-log, leaderboard, victory-screen).
- **From its own demos** (read from its pages, not seen running): https://www.8bitcn.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 1–100. **Not tried yet.**

- 121 registry items: 56 components, 63 blocks and 2 pages. Components mirror shadcn (button, dialog, select, tabs, toast) in 8-bit style.
- Game-flavoured items: xp-bar (level-up animation), enemy-health-display, chapter-intro (pixel art background), dialogue, main-menu, pause-menu, game-over, loading-screen, portal-transition, duel-block, not-found-brick-breaker.
- Also has landing blocks (hero, pricing, faq) and game landing blocks (game-hero1, game-roadmap1).
- Dependencies are the usual Radix pieces plus dnd-kit, date-fns, sonner and tanstack-table in a few items. The index shows no heavy animation dependency, so the motion is probably simple.
- Free and MIT.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@8bitcn`).

## When to reach for it

Reach for it when a piece needs a pixel-game register fast. Try xp-bar or chapter-intro.
