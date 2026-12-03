---
name: zriz
url: "https://zriz.dev"
repo: "https://github.com/pqoqubbw/zriz"
licence: MIT
cost: free
layers: [behaviour, motion]
install: null
status: candidate
verdict: idea bank
good_for: [iOS Photos style crop tool, straighten dial with momentum, pinch and drag with rubber-band edges, avatar and cover image croppers]
tried_on: null
example: null
---

# zriz

## What it is

Made by pqoqubbw: a headless image cropper for React, written in TypeScript, published on npm as @zriz/react and @zriz/core (0.3.0). The repo has 76 stars and was last pushed 2026-12-01.

## How to recognise it

- **On screen:** A photo in a crop frame with corner handles and a rotary dial under it that turns the image up to 45 degrees each way and glides on after a flick.
- **Gives it away:** Pulling past an edge stretches the photo, then it springs back; zoom changes by the least amount that keeps every corner filled.
- **From its own demos** (read from its pages, not seen running): https://zriz.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- Registry has 6 items: `cropper`, `avatar-cropper` (crop to a circle in a dialog), `image-crop-dialog` (aspect-ratio switch), `cover-cropper`, `image-editor` (straighten, rotate, flip), `image-crop-field` (form field).
- All depend on @zriz/react and @zriz/core ^0.2.0, so installs add npm packages rather than a pile of source files.
- Works with Next.js and has an llms.txt and quick-start for agents.
- MIT and free.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@zriz`).

## When to reach for it

Reach for it when a piece needs a convincing tactile dial or a drag with rubber-band physics. Try `@zriz/image-editor` first.
