---
name: svg-scroll-draw
url: "https://svg-scroll-draw.vercel.app/blocks"
repo: "https://github.com/DhruvilChauahan0210/ink-scroll"
licence: MIT
cost: free
layers: [motion]
install: null
status: candidate
verdict: watch
good_for: [self-drawing SVG signature on scroll, pinned feature tours, scroll-scrubbed video and text reveals]
tried_on: null
example: null
---

# svg-scroll-draw

## What it is

By the svg-scroll-draw author (DhruvilChauahan0210 on GitHub, repo named ink-scroll). Nine React and Tailwind blocks built on the `svg-scroll-draw` package. Repo has 14 stars and was last pushed 2026-11-27.

## How to recognise it

- **On screen:** A handwritten signature that inks itself in as you scroll, cards fading up in sequence, numbers counting from zero, pinned panels with a progress rail, headlines whose words rise one by one, a sideways case-study strip, a scrubbed product film, a thin reading bar.
- **Gives it away:** The signature that inks itself as you scroll, and motion tied to scroll position throughout.
- **Not visible in a clip:** Blocks import from `svg-scroll-draw` (scroll-linked, native CSS fast path) rather than motion or GSAP. The site also hosts 29 small tools such as an SVG path viewer and line-drawing generator.
- **From its own demos** (read from its pages, not seen running): https://svg-scroll-draw.vercel.app/blocks

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- 9 items, all `registry:block`: `signature-draw`, `reveal-cards`, `stat-counter-row`, `sticky-feature`, `headline-text-reveal`, `pinned-feature-tour`, `horizontal-case-strip`, `video-scrub`, `reading-progress`.
- Depends on the `svg-scroll-draw` npm package (about 10 KB, no dependencies; version ^2.20.0 pinned in one item). Library also supports Vue, Svelte, Solid, Angular, Astro.
- Free; MIT. A GitHub sponsors link exists; no paid tier found.
- Scroll-driven: it needs a scrolling page, so it only suits a recorded piece if the video scrolls the page.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@svg-scroll-draw`).

## When to reach for it

When a clip needs a line drawing itself as the page scrolls. Try `signature-draw` first.
