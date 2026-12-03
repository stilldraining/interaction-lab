---
name: Riff UI
url: "https://sarthakmishra.com/riff-ui"
repo: "https://github.com/SarthakMishra/riff-ui"
licence: MIT
cost: free
layers: [behaviour, motion]
install: null
status: candidate
verdict: watch
good_for: [magnifying dock with launch bounce, robot face that follows the pointer, cursor-trailing hover previews, dot rings that shrink away from the cursor]
tried_on: null
example: null
---

# Riff UI

## What it is

Made by SarthakMishra; the components from his personal site, packaged as one React 19 file plus one native CSS file each. Repo has 0 stars, last pushed 2026-11-29.

## How to recognise it

- **On screen:** A macOS-style dock whose icons magnify with a gliding label and a launch bounce; a robot face that watches the pointer, blinks, dozes and reacts to presses; rows that show a floating image card trailing the cursor; concentric rings of dots that shrink away from the cursor and ease back.
- **Gives it away:** The pointer-watching robot face; a Mermaid renderer on a dot-grid board.
- **Not visible in a clip:** Native CSS files instead of Tailwind, a pinned beta dependency on @ui-sdk/core and @ui-sdk/react 0.1.0-beta.19, and the licence saved to licenses/riff-ui.txt on install.
- **From its own demos** (read from its pages, not seen running): https://sarthakmishra.com/riff-ui

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. **Not tried yet.**

- 13 registry items, all registry:ui: table-of-contents, mermaid-diagram, before-after, steps, timeline, dock, search-dialog, video-player, carousel, hover-preview, robot-avatar, dot-rings, file-tree.
- Dependencies: @ui-sdk/core and @ui-sdk/react at 0.1.0-beta.19 (8 and 7 items), beautiful-mermaid on one. dot-rings, steps, timeline and table-of-contents list no extra packages.
- Install writes a .tsx and a scoped .css file; needs React 19 and an existing components.json. Also installable straight from the GitHub repo.
- Beta dependency risk; small set.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@riff`).

## When to reach for it

Reach for it when a piece wants a dock, a pointer-following face or a cursor-trailing preview. Try dot-rings and robot-avatar first, since neither needs the beta SDK for the first.
