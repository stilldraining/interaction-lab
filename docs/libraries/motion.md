---
name: Motion
url: https://motion.dev
repo: https://github.com/motiondivision/motion
licence: MIT
cost: free
layers: [motion]
install: npm i motion (have 14.x)
status: adopted
verdict: adopt
good_for: [springs, layout animation, drag, gesture]
matches: [width morph, spinner to check, blur text swap, rolling digits, lead and trail stretch, depth stack with focus pull, lens roller]
tried_on: 2026-10-11
example: components/
---

# Motion

## What it is

The React animation library by Matt Perry (formerly Framer Motion). Import from `motion/react`. The Motion MCP and skill are connected.

## What it can do, and what it can't

- Springs, layout animation, drag with inertia, gestures, `pathLength`, scroll.
- Can't: shaders or canvas fields. Rotational motion blur needs HTML-in-canvas (Atlas study 2).
- Pitfalls we've hit are in the project memory: null refs on mount, per-frame `animate` restarts.
- **Path morphs:** `animate={{ d }}` only tweens paths with matching commands. Otherwise `mixComplex` either jumps (fewer numbers at the start) or mixes the numbers by position, which warps the shape and can make arcs invalid. Seen 2 December 2026; use [flubber](flubber.md) for unrelated shapes.
- **Inertia snap:** `animate(value, value.get(), { type: "inertia", velocity, modifyTarget })` left a slow release unsnapped (272° with a 5° snap) in the compass dial. Projecting the throw (`value + velocity × 0.35`), snapping it and springing there with `velocity` was dependable. See `app/lab/motion-extras/_components/compass-readout.tsx`.

## What we made with it

Every replica: Pill Nav, Segmented Nav, Jelly Control, Action Split, Reveal to Copy, Value Slider, Halogen Timer, Vibe Select and the rest under `components/`.

## When to reach for it

Any motion on DOM or SVG. Paid extras are in [Motion+](motion-plus.md).
