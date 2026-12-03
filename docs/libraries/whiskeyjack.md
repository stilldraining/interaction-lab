---
name: Whiskeyjack
use_it_for: "Thumb-first Tauri parts: pivot nav, frosted bottom bar, confirm button, reorder list, pull-to-refresh hooks"
category: [Controls and dials, Hardware and instrument panels]
tags: []
tried: no
made_with: []
link: "https://whiskeyjack.net"
price: Free
---

# Whiskeyjack

## What it is

Made under the whiskeyjack-net GitHub org (no named author on the pages). A Tauri-first design system with 62 registry items, extracted from nine shipping apps. A matching npm package is on 0.31.0 and a starter and website repo exist in the org; the main design-system repo was not found.

Source: no public repo · MIT (npm package @whiskeyjack-net/design-system); source repo not found

## How to recognise it

- **On screen:** Mobile-app screens: frosted pill bottom navigation, tab bars with a sliding indicator, drag-reorder lists, a heatmap calendar, toasts.
- **Gives it away:** Metro-style pivot navigation, pill-shaped frosted bottom nav, tap-again-to-confirm buttons, Material You palette mapping, a token pipeline on CSS variables, and a Tauri window-controls pack.
- **From its own demos** (read from its pages, not seen running): https://whiskeyjack.net

## What it can do, and what it can't

From its site, repo and registry index, Registries 601–631. **Not tried yet.**

- 62 items: about 33 components, plus lib items and many hooks (use-pull-to-refresh, use-swipe-navigation, use-drag-reorder, use-sliding-indicator, use-scroll-fade, use-reduced-motion).
- Standout items: confirm-button, reorder-list, bottom-nav, tab-bar, sidebar-tabs, beam (travelling light around an element edge), calendar-heatmap, pull-to-refresh-indicator, action-pill.
- Install path uses https://whiskeyjack.net/r/<name>.json; the registry has no motion, three or shader dependencies. The only listed dependencies are class-variance-authority, clsx and tailwind-merge.
- Aimed at touch apps and Tauri; little here is decorative, so it offers few visual effects for MP4 pieces.
- Source repo and a LICENSE file were not found; the MIT claim comes from npm.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@whiskeyjack`).

## When to reach for it

When making a phone-shaped interaction such as swipe, pull-to-refresh or drag reorder. Try beam and reorder-list first; otherwise skip.
