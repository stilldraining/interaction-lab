---
name: photocn
url: "https://photocn.dev"
repo: "https://github.com/rbbydotdev/photocn"
licence: MIT
cost: free
layers: [material, behaviour]
install: null
status: candidate
verdict: watch
good_for: [WebGL image adjustments and curves, before and after image slider, filter picker with live looks, avatar cropper]
tried_on: null
example: null
---

# photocn

## What it is

photocn by rbbydotdev: a photo editor for shadcn/ui as typed React components on a WebGL engine, based in part on mini-photo-editor. Repo has 6 stars, last pushed 2026-10-07.

## How to recognise it

- **On screen:** A dark editor layout with canvas, toolbar, histogram, tool panels for adjustments, curves, blur, crop and blend, a command menu and an export dialog; smaller blocks for before and after sliders and filter pickers.
- **Gives it away:** A full photo-editor layout with a histogram and curves panel.
- **Not visible in a clip:** Items prefixed `image-editor-*` and a runtime package named photocn. The site offers a Copy prompt for your agent button and an llms.txt.
- **From its own demos** (read from its pages, not seen running): https://photocn.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 301–400. **Not tried yet.**

- 27 items: the `image-editor` block, its layouts and panels, and blocks `editor`, `editor-minimal`, `editor-mobile`, `avatar-cropper`, `upload-editor`, `filter-picker`, `before-after`, `batch-looks`.
- Depends on the npm package photocn (^0.1.1, MIT) and lucide-react; the WebGL engine lives in that package, not as copied source.
- Free, MIT. Sponsorship link on the site, no paid tier found.
- Small and young (6 stars). It is an editing tool, so it suits a demo of image processing rather than a UI motion piece.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@photocn`).

## When to reach for it

Reach for it when a piece needs a real image-editing surface or a live WebGL filter preview. Try `before-after` first.
