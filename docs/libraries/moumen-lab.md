---
name: Moumen Lab
use_it_for: 14 everyday components rethought for feel (wheel picker, FLIP reorder, odometer, morphing checkout) with write-ups of how each was built
category: [Controls and dials, Interface motion]
tags: []
tried: no
made_with: []
link: "https://lab.moumen.dev"
price: Free
---

# Moumen Lab

## What it is

A small lab of everyday components by Moumen, written for frontend and design engineers, with the reasoning and dead ends written up per item. Repo has 173 stars, last push 2026-12-01.

Source: https://github.com/moumen-soliman/lab · MIT

## How to recognise it

- **On screen:** Familiar controls with unusually good physics: a picker drum that snaps like iOS, list items that glide one slot and drop with a FLIP, a card whose height morphs between steps.
- **Gives it away:** no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip:** Only 14 items, with descriptions about how they work (native scroll-snap, a single real input behind six cells, FLIP, caret-safe masking), and a shared lab-theme item.
- **From its own demos** (read from its pages, not seen running): https://lab.moumen.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 301–400. **Not tried yet.**

- 14 items (13 components and one theme, lab-theme). All 13 components use motion.
- Items: unlimited-nested-menu, ticket-number-ticker, file-upload-staging, schedule-builder, otp-segmented-input, share-permissions-popover, command-palette, morphing-checkout, search-expand-nav, drag-to-reorder-list, caret-mention-popover, hover-expand-icon-strip, inertial-wheel-list.
- Free and MIT. Small and focused, so a source of techniques more than finished scenes.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@moumenlab`).

## When to reach for it

Reach for it when you want well-explained feel for pickers, reorder and morphing cards. Try `inertial-wheel-list` and `morphing-checkout` first.
