---
name: Corsair UI
use_it_for: Text effects such as scramble, split-flap and dissolve, pointer effects and quick WebGL2 backgrounds, all without extra libraries
category: [Kits and sections, Kinetic type]
tags: [plain ui, text scramble, split-flap, text reveal, magnetic, gradient, contour, scroll, rolling digits, plotter, webgl2]
tried: no
made_with: []
link: "https://corsairui.vercel.app"
price: Free
---

# Corsair UI

## What it is

By KevinGirelli, as credited in the repo. Copy-and-own React components for Tailwind CSS 3 and 4 with a nautical chart theme on its site. Repo has 5 stars; last push 2026-11-30. Also installable from the shadcn registry directory as @corsair-ui. Found in the shadcn registry directory pass (`@corsair-ui`).

Source: https://github.com/KevinGirelli/corsair-ui · MIT

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): a chart-and-compass styled site (coordinates, waypoints, N E S W marks) showing clean shadcn-like controls, with motion on scroll and pointer: text that decodes, a departure-board flipper, soft aurora and light-ray backgrounds.
- **Gives it away** (read): a nautical chart look with coordinates, waypoints and compass marks; sailing language in the copy (Hoist sails, Chart course, Port of call); WPT 01 waypoints; split-flap, scrambling text and signature items.
- **Not visible in a clip** (read): item names split-flap, scramble-text, wave-rating, signature and text-signature.
- **From its own demos** (read from its pages, not seen running): https://corsairui.vercel.app

## What it can do, and what it can't

From its site, repo and registry index, Registries 601–631. All points are read.

- 148 items: 5 themes plus the default, hooks (use-in-view, use-entrance, use-scroll-spy), about 110 components and 16 page blocks (hero, pricing, dashboard, login-form).
- Standout items: scramble-text, split-flap, dissolve-text, blur-text, wave-text, roll-text, magnetic, spotlight, custom-cursor, aurora, particles (CSS only), topography and warp-gradient and light-rays (WebGL2 shaders, no library), scroll-scene, wipe-transition, signature and text-signature (opentype.js), path-beam, number-ticker, dock.
- Worth trying first: scramble-text, split-flap and topography, when a piece needs text effects or a quick WebGL2 field without extra libraries.
- Dependencies: mostly Radix primitives and lucide-react; lenis for smooth-scroll; opentype.js for text-signature; satori for story-export. Effects such as aurora and topography are written without motion or three.
- Install through the shadcn registry directory: pnpm dlx shadcn@latest add @corsair-ui/<name>. The registry JSON is served from kevingirelli.github.io/corsair-ui/r.
- Free, MIT; a Sponsor link is on the site but no paid tier was found.

## What we tried
