---
name: AwwwardWinning UI
url: "https://awwwardedui.vercel.app"
repo: "https://github.com/SimonAmable/awwwardedui"
licence: none stated (GitHub reports no licence)
cost: free
layers: [field, motion]
install: null
status: candidate
verdict: idea bank
good_for: [WebGL smoke and caustics, cloud and weather sky shader, cursor-reactive backgrounds]
tried_on: null
example: null
---

# AwwwardWinning UI

## What it is

By SimonAmable. A curated registry of creative components and motion effects for React; the site states it is not affiliated with Awwwards. Repo has 0 stars, last pushed 2026-08-10.

## How to recognise it

- **On screen:** full-bleed WebGL backgrounds: drifting smoke, rippling caustics, a cloudscape, and an interactive sky with clouds, sun, moon, rain and aurora.
- **Gives it away:** full-bleed shader backgrounds of smoke, caustics and sky, next to a marquee strip.
- **Not visible in a clip:** each shader item ships a shared shader-utils.ts and a large prop surface.
- **From its own demos** (read from its pages, not seen running): https://awwwardedui.vercel.app

## What it can do, and what it can't

From its site, repo and registry index, Registries 1–100. **Not tried yet.**

- 5 items: `marquee-strip`, `smoke-shader-background`, `caustics-shader-background`, `imposter-syndrome-shader`, `clouds-shader-background`.
- No npm dependencies listed; raw WebGL. Shader items install `shader-utils.ts` to an `@ui` target.
- Free; no licence stated.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@awwwardedui`).

## When to reach for it

Reach for it when you need a ready shader backdrop without three or ogl. Try `imposter-syndrome-shader` first.
