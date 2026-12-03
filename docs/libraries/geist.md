---
name: Geist and Geist Mono
use_it_for: Vercel's sans and mono (OFL) via Fontsource, so exported pieces carry the face; the task-toast stack
category: [Fonts]
tags: []
tried: yes
made_with: ["[Task Toast Stack](https://claude.ai/artifact/PSsdj6epS8p8APQfmsBLaY)", "[Sonar](https://claude.ai/artifact/7nZQbg1bsq2fbretB7ec5m)", "[Tracked Pixel Butterfly](https://claude.ai/artifact/LGgRNM4gwnohYFzCH4QDev)", "[Deployment Deck](https://claude.ai/artifact/JdGfec9yEbNMBW3ZnCmcUy)"]
link: "https://vercel.com/font"
price: Free
---

# Geist and Geist Mono

## What it is

Vercel's sans and mono typefaces, credited to The Geist Project Authors, under the SIL Open Font License 1.1. We load them from Fontsource's variable packages (`@fontsource-variable/geist` and `@fontsource-variable/geist-mono`, 5.3.0, pinned). Making added them in 45e358d for a1x45h's task-toast stack, whose reference is set in Geist.

Source: https://github.com/vercel/geist-font · SIL Open Font License 1.1 (font); MIT (Fontsource packaging)

## How to recognise it

- **On screen:** a clean, compact grotesque with a matching mono. It's the default face of Vercel's own sites, v0 and many Next.js starters, so a reference that looks like Vercel product UI is very likely set in it.
- **Gives it away:** next to Inter it reads narrower and more geometric, with tighter spacing at UI sizes. Check a suspected match against the specimen at vercel.com/font rather than by memory.
- **Our frames:** the task-toast stack (`app/task-toast-stack/`): card text in Geist, code chips in Geist Mono.

## What it can do, and what it can't

Used from 2 December 2026, with 5.3.0 in Next 16.4.

- **Variable weight 100 to 900,** plus an italic axis in Geist. Subsets: Latin, Latin Extended, Cyrillic, Cyrillic Extended and Vietnamese.
- **Why Fontsource and not `next/font`:** the face files sit in `node_modules`, so a piece's own CSS can point at them with `@font-face`, and the exported artifact carries the face. `next/font` generates the face at build time inside Next, so it doesn't travel with an export.
- **How the piece loads it:** `components/task-toast-stack/toast-fonts.css` declares "Toast Sans" and "Toast Mono" from the Latin `wght` WOFF2 files, with Fontsource's Latin `unicode-range`. Only the piece imports it, so nothing reaches `globals.css`.
- **Can't:** it has no pixel or display cuts. Use [Departure Mono](departure-mono.md) for pixel HUDs.

## What we tried

*Before the reshape:* tried on 2026-12-02; install `npm i -E @fontsource-variable/geist@5.3.0 @fontsource-variable/geist-mono@5.3.0`; example `components/task-toast-stack/`.

- **Task Toast Stack** (Making, `components/task-toast-stack/`, from a1x45h's clip): every card's text in Geist, the code chips in Geist Mono.

## When to reach for it

When a reference is set in Geist (most Vercel-style product UI), or a piece needs a neutral modern sans and mono that the exported file carries with it. Load it the way the task-toast stack does: a scoped `@font-face` file pointing at the Fontsource WOFF2.
