---
name: registry.directory
use_it_for: Finding shadcn registry items by keyword across many registries from one static file, with a markdown view of any item
category: [Tools and directories]
tags: [plain ui, flat, still, css, icon]
tried: no
made_with: []
link: "https://registry.directory"
price: Free
---

# registry.directory

## What it is

A discovery site and cross-registry index of shadcn registries by rbadillap, plus a proxy registry. 79 stars, pushed 1 December 2026. Candidate from the shadcn registry index (`@registrydirectory`), passed on by the main thread.

Source: https://github.com/rbadillap/registry.directory · MIT

## How to recognise it

- **On screen** (read): not known yet; it is a search site for shadcn registries and nothing of its own appears in a piece.
- **Gives it away** (read): no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip** (read): It is a discovery site and proxy registry.

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Static endpoints:** `/directory.json` (142 registries, 36 flagged pro), `/items.json` (about 18.6 MB, 50,120 items with name, type, description, categories and registry), `/api/markdown/{owner}/{repo}/{slug}`, `/openapi.json`. No search API or CLI.
- **Coverage:** 142 registries against shadcn's 631; of our 13 sound, material and tool registries only two are listed. `items.json` has no dependency or licence data.
- **Use:** a complement to `registries.json`: one download for item-level search ("tick" matches 1,129 items, "whoosh" 40).

## What we tried
