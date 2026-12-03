---
name: Spark UI
use_it_for: "Small set of toys: WebGL ghost-ether and gradient fields, image trail, 3D keyboard, dynamic island, draggable pet"
category: [Shaders and backgrounds, "Fluid, cursor and distortion"]
tags: []
tried: no
made_with: []
link: "https://spark-ui-olive.vercel.app"
price: Free
---

# Spark UI

## What it is

Spark UI by codeweb-dev. Signature React components with expressive motion. 18 registry items; the repo has 142 stars and was last pushed 2026-07-20.

Source: https://github.com/codeweb-dev/spark-ui · MIT

## How to recognise it

- **On screen:** A fluid mist you can stir with the pointer, flowing silk and plasma gradients, a framed image trail that follows the mouse with momentum, a two-tone mechanical keyboard whose keys press in 3D, an iPhone-style island that expands, a draggable cat you feed with a bone.
- **Gives it away:** A cat you drag and feed a bone, and a mist fluid with wandering spirit force trails.
- **Not visible in a clip:** The demos are named `interactive-pets` and `ghost-ether`, and the code imports `framer-motion` rather than `motion/react`.
- **From its own demos** (read from its pages, not seen running): https://spark-ui-olive.vercel.app

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. **Not tried yet.**

- 18 items. Standouts: `ghost-ether` (three.js fluid simulation), `animated-gradient` (WebGL mist, lava, plasma), `image-trail`, `keyboard`, `dynamic-island`, `tactile-highlight`, `widget-stack`, `interactive-pets`, `spotify-card`, `qr-code`.
- Dependencies: `framer-motion` (10 items), `three` plus `@types/three` for `ghost-ether`; `animated-gradient` and `keyboard` need none. The `qr-code` item uses `qrcode` and a `cheerio` and `got` pair that suggests a server script.
- Free and MIT; code lands in `registry/spark-ui/` and image trail ships sample images.
- Thin and uses the old `framer-motion` package; the homepage says 16 components while the registry lists 18.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@spark-ui`).

## When to reach for it

Reach for it when you need a quick WebGL mist or an image-trail piece. Try `ghost-ether` first.
