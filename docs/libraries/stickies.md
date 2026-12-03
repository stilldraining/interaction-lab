---
name: stickies
url: "https://stickies.live/docs"
repo: "https://github.com/getmurmur/stickies"
licence: MIT
cost: free
layers: [behaviour]
install: null
status: candidate
verdict: watch
good_for: [draggable sticky note boards, pan and resize canvases, copy and paste notes between apps]
tried_on: null
example: null
---

# stickies

## What it is

stickies.live, a shadcn registry made after Murmur's notes (repo under getmurmur). A composable note, a board and hooks. 11 registry items; the repo has 0 stars and was last pushed 2026-11-09.

## How to recognise it

- **On screen:** Coloured sticky notes on a pannable canvas: drag by the header, resize from a corner, double-click to add, select several, copy and paste, with notes saved to the browser.
- **Gives it away:** Coloured sticky notes on a pannable canvas, added by double-click. Pasting into another app gives coloured boxes.
- **Not visible in a clip:** A `stickies-format` open clipboard format, a tldraw adapter, and an agent skill plus MCP server.
- **From its own demos** (read from its pages, not seen running): https://stickies.live/docs

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. **Not tried yet.**

- 11 items: `sticky-note`, `sticky-board`, hooks `use-pointer-drag`, `use-canvas-pan`, `use-sticky-notes`, `use-stickies-clipboard`, `use-list-formatting`, plus `stickies-format`, `stickies-theme`, `stickies-tldraw` and `stickies-skill`.
- Dependencies are small: `lucide-react` and `tldraw` (for the optional adapter). No animation library.
- Free and MIT. Narrow in scope and brand new.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@stickies`).

## When to reach for it

Reach for it only if a piece needs a whiteboard of draggable notes. Try `sticky-board` first.
