---
name: Spark UI
url: "https://spark-ui-olive.vercel.app"
repo: "https://github.com/codeweb-dev/spark-ui"
licence: MIT
cost: free
layers: [motion, material, field, 3d]
install: null
status: candidate
verdict: watch
good_for: [WebGL fluid and mist backgrounds, mouse image trails, mechanical keyboard and pet toys, dynamic island morphs]
tried_on: null
example: null
---

# Spark UI

## What it is

Spark UI by codeweb-dev. Signature React components with expressive motion. 18 registry items; the repo has 142 stars and was last pushed 2026-07-20.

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

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@spark-ui`).

## When to reach for it

Reach for it when you need a quick WebGL mist or an image-trail piece. Try `ghost-ether` first.
