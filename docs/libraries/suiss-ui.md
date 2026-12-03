---
name: suiss/ui
url: "https://suiss.app/ui"
repo: "https://github.com/e-suiss/ui"
licence: MIT
cost: free
layers: [behaviour]
install: null
status: candidate
verdict: watch
good_for: [iOS-style pickers and swipe actions, Dynamic island and preview context menu, Pull-to-refresh and section index, Full chart and block set]
tried_on: null
example: null
---

# suiss/ui

## What it is

Made by e-suiss (as credited). Copy-paste components, patterns, interactions, charts and blocks for React, React Native, SwiftUI and Jetpack Compose. Repo has 24 stars, last pushed 2026-11-27.

## How to recognise it

- **On screen:** Clean, neutral, Apple-like UI: floating pills, a scrolling 3D wheel of options, list rows that reveal buttons on swipe, a context menu that lifts the pressed item into a preview, chat bubbles and agent trace rows.
- **Gives it away:** Apple-like neutral look, with the 3D scrolling wheel and the context menu that lifts the pressed item into a preview. Other iOS-style kits look similar, so this is a soft tell.
- **Not visible in a clip:** The registry URL has a `{style}` placeholder (nine styles), items use the `@esuiss/` namespace, 585 of 817 items are examples, and one design is shared across web, Expo, SwiftUI and Compose.
- **From its own demos** (read from its pages, not seen running): https://suiss.app/ui

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200. **Not tried yet.**

- 817 registry items: 69 ui, 30 components, 124 blocks, 6 hooks, 585 examples, one theme. 77 chart items use `recharts`.
- Standouts for the lab: `island`, `wheel-picker`, `swipe-actions`, `preview-menu`, `pull-to-refresh`, `search-reveal`, `section-index`, `undo-bar`, `tab-bar`, `widget`, `trace`, `message-scroller`.
- Dependencies: `@base-ui/react` on 50 items; `recharts`, `embla-carousel-react`, `shiki`, `ai` on a few. No motion, three or shader dependencies listed.
- Free and MIT. Install is via the `{style}` registry URL or its own CLI (`npx @esuiss/ui init`); the web registry covers React only, mobile versions come from its CLI.
- Mostly standard app UI, so few generative or visual pieces.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@esuiss`).

## When to reach for it

When a scene needs a believable app interaction such as a picker or swipe row. Try `island` and `wheel-picker` first.
