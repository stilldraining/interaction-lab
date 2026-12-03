---
name: UICapsule
url: "https://uicapsule.com"
repo: "https://github.com/kyh/uicapsule"
licence: MIT
cost: free
layers: [behaviour, motion, 3d, field]
install: null
status: candidate
verdict: idea bank
good_for: [replicas of OS gestures, shader orbs and particle clouds, ASCII and pixel-art effects, skeuomorphic dials]
tried_on: null
example: null
---

# UICapsule

## What it is

Built and maintained by Kaiyu Hsu (kyh) as a curated gallery where every entry is a live working component. The repo has 32 stars and was last pushed 2026-12-02.

## How to recognise it

- **On screen:** Single-purpose interaction demos copied from real products or physical objects: iOS context menu peek, Android pattern lock, circle to search, Tesla climate screen, glowing orbs, pixel starfields.
- **Gives it away:** Each is a whole block with its own look rather than a design-system part; entries are tagged by element (controls, effects, cards-grids) and style (skeuomorphism, pixel-art, silly, geometric).
- **From its own demos** (read from its pages, not seen running): https://uicapsule.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- Registry has 60 items, all `registry:block`.
- Standouts: `dynamic-island`, `drum-picker`, `vibe-dial`, `radial-slider`, `pattern-unlock`, `sakuga-vfx`, `liquid-orb`, `gradient-orb`, `particle-orb`, `wireframe-orb`, `chibi-plants` (raymarched SDF), `ascii-renderer` (any 3D model to ASCII), `terminal-disintegrate`, `spinner-pixel-grid` (20 dot-matrix loaders), `carousel-3d` (WebGPU), `diffusion-reveal`, `voice-dictator` (dithered WebGL ring).
- Dependencies: motion (29 items), lucide-react, three (9), @react-three/fiber (6), @react-three/drei (4), gsap (6), @base-ui/react.
- Some entries are whole design systems or page templates (`fjord`, `vellum`, `halogen`, `voxel-landing`), which bring a lot of files.
- MIT and free; no paid tier found.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@uicapsule`).

## When to reach for it

Reach for it first when a piece wants a famous gesture or an unusual object rebuilt. Try `@uicapsule/drum-picker` or `@uicapsule/ascii-renderer` first.
