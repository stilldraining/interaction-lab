---
name: Clover UI
use_it_for: Glossy tactile controls plus ready-made gradient fields, physics tokens, particle text and petals
category: [Shaders and backgrounds, Particle effects]
tags: [gradient, grain, particles, gravity, text reveal, isometric, waveform, switch, slider, glitch]
tried: no
made_with: []
link: "https://cloverui.xyz"
price: Free
---

# Clover UI

## What it is

Made by purposewalks9 (credited as Purpose) as a Motion and Tailwind component set. The repo had 6 stars and was last pushed 2026-11-17, so it is small and young. Found in the shadcn registry directory pass (`@clover-ui`).

Source: https://github.com/purposewalks9/cloverui · MIT

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): glossy, thick pill buttons and switches with domed knobs; smooth flowing colour fields; text that assembles out of particles, drops under gravity or glitches into slices; butterflies and flower petals drifting over a block.
- **Gives it away** (read): a consistent glossy, slightly 3D control look, with playful one-off effects rather than standard app chrome. Many pieces react to the cursor.
- **From its own demos** (read from its pages, not seen running): https://cloverui.xyz

## What it can do, and what it can't

From its site, repo and registry index, Coverage gaps (3 December 2026). All points are read.

- 34 index entries (33 components plus an `all` bundle). Items carry one-line descriptions.
- Visual standouts: `thermal-flow` (GPU gradient, seven themes), `spectrum-bars`, `token-fall` (matter-js physics, scatters from the cursor), `nucleus-text` (particles settle into letters), `drop-text`, `glitchy-text`, `grain-cube` (draggable grainy isometric cube), `butterflies`, `petal-reveal`, `liquid-button`, `404-block` (live lava), `block-text` (rolling 3D block), `clicky` (3D hand cursor), `cursor-tag`, `ghost`.
- Worth trying first: `thermal-flow`, `token-fall` and `petal-reveal`, for a ready-made living background or a tactile glossy control.
- Controls: `price-range`, `rich-progress`, `effort-slider`, `switch`, `theme-toggle`, `soft-button`.
- Dependencies: mostly `motion`; `token-fall` needs matter-js. Several (`thermal-flow`, `grain-cube`, `butterflies`, `petal-reveal`, `spectrum-bars`) list none, so they are self-contained canvas or WebGL.
- Free and MIT. No paid tier found.

## What we tried
