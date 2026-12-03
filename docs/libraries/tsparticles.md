---
name: tsParticles
use_it_for: One-call confetti bursts and off-the-shelf ambient backgrounds, like a linked-dot network
category: [Particle effects]
tags: [particles, confetti, dots, magnetic, weather, flat, canvas 2d]
tried: yes
made_with: []
link: "https://particles.js.org"
price: Free
---

# tsParticles

## What it is

A canvas 2D particle engine by Matteo Bruni and contributors. It's built from many small plugins (`@tsparticles/*` shapes, updaters and interactions) and bundles of them: basic, slim, full, plus presets such as confetti. There are wrappers for React, Vue, Svelte, Angular and others. Version 4.6.0 is from November 2026.

Source: https://github.com/tsparticles/tsparticles · MIT

## How to recognise it

- **On screen** (seen): classic particle backgrounds: dots joined by lines when close (a "network"), drifting stars, confetti bursts from a button.
- **Gives it away** (seen): the linked-dot network look, uniform particle sizes, and confetti in bright rectangles and circles.
- **Our frames** (seen): `/lab/tsparticles`: a network card and a confetti button.

## What it can do, and what it can't

**Setup** (seen):
- `<ParticlesProvider init={…}>` registers plugins on the engine.
- `<Particles id options />` renders a canvas, filling its parent with `fullScreen: { enable: false }`.
- `confetti(options)` from `@tsparticles/confetti` makes its own full-screen `position: fixed`, `pointer-events: none` canvas on first use. It takes `origin` from 0 to 1, `colors`, `shapes`, `spread`, `startVelocity` and `disableForReducedMotion`.

**v4 traps (every one cost a round trip)** (seen):
1. **Colour moved.** It's `paint: { fill: { enable: true, color: { value } } }`. A v3-style `particles.color` is **silently ignored**, because `ISourceOptions` accepts unknown keys, so TypeScript doesn't catch it. Our network rendered in default white until we fixed it.
2. **Density scales by area.** `number.density.enable` scales the count by area, so a card-sized box turned 70 particles into about 7. Turn it off for an exact count.
3. **Mount after loading.** Mount `<Particles>` only once the provider's `useParticlesProvider().loaded` is true. Mounted earlier, it started on the bare engine and ignored links and colours.
4. **One engine, one registration window.** There's a single shared engine per page, and plugins can only be registered before it initialises. A provider that loaded only the slim bundle made a later `confetti()` throw ("Registration APIs must be called before engine initialization"). **Fix:** register everything the page uses in one provider init, `Promise.all([loadSlim(engine), confetti.init()])` (see `particles-init.ts`).
5. **A broken types path.** `@tsparticles/react`'s package.json points `types` at `./lib/index.d.ts`, which isn't published. TypeScript still found the declarations next to the entry file in our setup, and props were properly checked.

**Results once fixed** (seen):
- **Network card:** 70 violet, teal and pink nodes with faint links behind a card's text.
- **Confetti:** a burst from the button in our palette, with no console errors. `@tsparticles/confetti` is one call and well behaved over the page.
- **Fiddlier than it looks:** the v4 options change, the silent ignoring of old keys and the one-engine registration rule make it fiddlier than its "presets" pitch suggests.

**Not checked:** repulse-on-hover and push-on-click in detail, and frame cost.

**Can't** (seen): do bespoke art. It's presets and options, not custom drawing. Our Vibe Select and Particle Toggle canvases needed exact control that this doesn't give. For designed particle art, use our canvas 2D parts, [textmode.js](textmode-js.md) for glyph fields, or [three.quarks](three-quarks.md) inside 3D scenes. It's fine for a generic ambient background (network, snow, bubbles) where an off-the-shelf look is fine.

## What we tried

### 2026-12-02: Network card and confetti button

- **Version:** 4.6.0, in Next 16.4 and React 19.3.
- **Install:** `npm i -E @tsparticles/react@4.6.0 @tsparticles/slim@4.6.0 @tsparticles/confetti@4.6.0`.
- **Route:** `app/lab/tsparticles/`, at http://localhost:3010/lab/tsparticles.
- **Network background** (`_components/network-card.tsx`):
  - 70 linked nodes in a contained card. Hover repulses them and a click pushes in three more.
  - It's mounted after the provider has loaded.
- **Confetti** (`_components/confetti-button.tsx`): "Ship it" fires 90 squares and circles from the button's own position, skipped under reduced motion.
- **One page-level provider** (`_components/particles-shell.tsx`, `particles-init.ts`) registers both the slim bundle and confetti's plugins.
- **What bit us:** the five v4 traps above: colour moved, density scaled by area, mounting before load, one registration window, and a broken types path.
