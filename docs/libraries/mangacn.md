---
name: mangacn
use_it_for: An interface drawn in manga ink and screentone, with speech bubbles, panels, speed lines and SFX lettering
category: [Retro and print styles, Kits and sections]
tags: [comic, halftone, paper, flat, plain ui]
tried: no
made_with: []
link: "https://mangacn.romain-sonnet.fr"
price: Free
---

# mangacn

## What it is

The whole shadcn set redrawn in ink and screentone, plus manga pieces (speech bubbles, panels, speed lines, SFX lettering) and 14 full interfaces, by Romcharted. 0 stars, pushed 30 November 2026. Candidate from the shadcn registry index (`@mangacn`), passed on by the main thread.

Source: https://github.com/Romcharted/mangacn · MIT (fonts SIL OFL)

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): the whole shadcn set redrawn in black ink and screentone, with speech bubbles, panels, speed lines and SFX lettering.
- **Gives it away** (read): screentone dot fills and inked panel borders. Not to confuse with frame12 (comic panels with 12 fps stepped motion).
- **From its own demos** (read from its pages, not seen running): https://mangacn.romain-sonnet.fr

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 128 items: `base`, `speech-bubble`, `panel`, `sfx`, `speed-lines`, `screentone`, `stamp`, `gestures`, `character-card`, `impact-counter`.
- **Worth trying first:** `base` with `speech-bubble` and `speed-lines`; compare its motion with [frame12](frame12.md).
- **Install path:** the docs recommend `npx shadcn add Romcharted/mangacn/<item>`. Its dependencies are GitHub-style paths, and targets use `@ui/manga` and `@components/manga` aliases, so `@mangacn/<item>` may not resolve cleanly; check with a dry run. The bare `cn` dependency is fine here, because we already use the `cn` package.
- **Fonts:** Atkinson Hyperlegible Next, Patrick Hand SC, Dela Gothic One, Zen Kaku Gothic New (OFL).

## What we tried
