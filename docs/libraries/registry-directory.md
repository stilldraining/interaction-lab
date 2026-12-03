---
name: registry.directory
url: https://registry.directory
repo: https://github.com/rbadillap/registry.directory
licence: MIT
cost: free
layers: []
install: null
status: candidate
verdict: idea bank
good_for: [item-level keyword search across 142 registries from one static file, a markdown view of any item]
tried_on: null
example: null
---

# registry.directory

## What it is

A discovery site and cross-registry index of shadcn registries by rbadillap, plus a proxy registry. 79 stars, pushed 1 December 2026.

## How to recognise it

- **On screen:** not known yet; it is a search site for shadcn registries and nothing of its own appears in a piece.
- **Gives it away:** no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip:** It is a discovery site and proxy registry.

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Static endpoints:** `/directory.json` (142 registries, 36 flagged pro), `/items.json` (about 18.6 MB, 50,120 items with name, type, description, categories and registry), `/api/markdown/{owner}/{repo}/{slug}`, `/openapi.json`. No search API or CLI.
- **Coverage:** 142 registries against shadcn's 631; of our 13 sound, material and tool registries only two are listed. `items.json` has no dependency or licence data.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@registrydirectory`), passed on by the main thread.

## When to reach for it

A complement to `registries.json`: one download for item-level search ("tick" matches 1,129 items, "whoosh" 40).
