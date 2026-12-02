---
name: PixiJS
url: https://pixijs.com
repo: https://github.com/pixijs/pixijs
licence: MIT
cost: free
layers: [field]
install: npm i pixi.js
status: candidate
verdict: watch
good_for: [fast 2D sprites and fields]
tried_on: null
example: null
---

# PixiJS

## What it is

A 2D WebGL/WebGPU renderer (v8).

## How to recognise it

- **On screen:** fast 2D WebGL: thousands of sprites or particles at once, filters such as displacement and glow. No single look.
- **Gives it away:** very dense 2D fields that stay smooth, in a canvas.
- **From its own demos** (read from its pages, not seen running): https://pixijs.com

## What it can do, and what it can't

Overlaps canvas 2D for our sizes and R3F for heavier work.

## What we made with it

Nothing yet. This entry is seeded from the [research brief](../research/alive-ui-toolkit.md) and hasn't been tried.

## When to reach for it

Only if a 2D field outgrows canvas 2D and doesn't need 3D.
