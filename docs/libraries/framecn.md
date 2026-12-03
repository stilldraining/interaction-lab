---
name: framecn
use_it_for: Fifteen animated caption styles for video, built on Editframe; interesting for MP4 output but tied to that engine
category: [Kinetic type, Interface motion]
tags: []
tried: no
made_with: []
link: "https://framecn.vercel.app"
price: "Free to use; Pro $179 a year or $249 lifetime (early-bird $149 a year or $199 lifetime); Team plans too"
---

# framecn

## What it is

By Aniket Pawar, built on Editframe and listed under the shadcn-labs GitHub org (167 stars, last push 2026-11-28). A small set of video components, all captions so far.

Source: https://github.com/shadcn-labs/framecn · MIT

## How to recognise it

- **On screen:** captions over video that animate word by word: kinetic slam, pill karaoke, emoji pop, neon glow, RGB glitch, matrix decode, particle burst, gradient fill.
- **Gives it away:** word-by-word caption styles over video, such as the RGB glitch, matrix decode and pill karaoke.
- **Not visible in a clip:** every item is named caption-* and depends on @editframe/react, so it renders in an Editframe composition rather than as an ordinary web page.
- **From its own demos** (read from its pages, not seen running): https://framecn.vercel.app

## What it can do, and what it can't

From its site, repo and registry index, Registries 201–300. **Not tried yet.**

- 15 items, all registry:component caption-* styles; the only npm dependency is @editframe/react.
- Standouts: caption-kinetic-slam, caption-pill-karaoke, caption-glitch-rgb, caption-matrix-decode, caption-particle-burst, caption-parallax-layers.
- Free to use; Pro adds paid items (pricing page: $179 a year or $249 lifetime, early-bird $149 or $199; a team licence plus per-seat fee). Pricing page also mentions an API key; its exact role in the free tier is not confirmed.
- Not a general UI set: only video captions, and it needs the Editframe runtime.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@framecn`).

## When to reach for it

Look at it when the lab wants to make caption-style kinetic text for MP4s. Try caption-kinetic-slam first, but confirm what Editframe needs before building on it.
