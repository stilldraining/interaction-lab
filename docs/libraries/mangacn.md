---
name: mangacn
url: https://mangacn.romain-sonnet.fr
repo: https://github.com/Romcharted/mangacn
licence: MIT (fonts SIL OFL)
cost: free
layers: [material, motion]
install: null
status: candidate
verdict: try
good_for: [the shadcn set redrawn in ink and screentone, speech bubbles and panels and speed lines and SFX lettering, 12fps stepped motion]
matches: []
tried_on: null
example: null
---

# mangacn

## What it is

The whole shadcn set redrawn in ink and screentone, plus manga pieces (speech bubbles, panels, speed lines, SFX lettering) and 14 full interfaces, by Romcharted. 0 stars, pushed 30 November 2026.

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 128 items: `base`, `speech-bubble`, `panel`, `sfx`, `speed-lines`, `screentone`, `stamp`, `gestures`, `character-card`, `impact-counter`.
- **Install path:** the docs recommend `npx shadcn add Romcharted/mangacn/<item>`. Its dependencies are GitHub-style paths, and targets use `@ui/manga` and `@components/manga` aliases, so `@mangacn/<item>` may not resolve cleanly; check with a dry run. The bare `cn` dependency is fine here, because we already use the `cn` package.
- **Fonts:** Atkinson Hyperlegible Next, Patrick Hand SC, Dela Gothic One, Zen Kaku Gothic New (OFL).

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@mangacn`), passed on by the main thread.

## When to reach for it

An ink-and-screentone material for a piece. Try `base` with `speech-bubble` and `speed-lines`; compare its stepped motion with [frame12](frame12.md).
