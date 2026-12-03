---
name: troika-three-text
use_it_for: Sharp text that lives inside a 3D scene, facing the camera or lying in space, in scenes without Spark splats
category: [3D and splats, Kinetic type]
tags: [3d mesh, hud, still, three.js, webgl]
tried: yes
made_with: []
link: "https://protectwise.github.io/troika/troika-three-text/"
price: Free
---

# troika-three-text

## What it is

Signed-distance-field text for three.js by Jason Johnston (lojjic). It reads TTF, OTF and WOFF (not WOFF2), lays out text in a Web Worker and renders sharp glyphs at any size. drei's `<Text>` is built on it. The latest release is 0.54.0; drei 10.7.9 depends on `^0.52.4`, so it installed 0.52.5. Installing 0.54 directly would add a second copy, so we used it through drei.

Source: https://github.com/protectwise/troika · MIT

## How to recognise it

- **On screen** (seen): sharp text inside a 3D scene that stays crisp at any distance (SDF text), facing the camera or lying in space.
- **Our frames** (seen): the "troika" label mode in `/lab/spark` (it stops the splats rendering there).

## What it can do, and what it can't

**What worked** (seen):
- `<Text font fontSize letterSpacing color anchorX anchorY outlineWidth outlineColor>` inside `<Billboard>` rendered crisp two-line text facing the camera.
- With our local font it looked right at every size.
- It suits text that has to live in 3D (wrapped round objects, lit, occluded) in a scene **without** Spark splats. Use drei's `<Text>`, with a local font.

**It fetches fonts from a CDN by default** (seen). Given no `font`, troika fetches font data and font files from `cdn.jsdelivr.net` (its unicode-font-resolver) at runtime. Pass a local `.ttf`, `.otf` or `.woff`. We serve `public/lab/fonts/Geist-Regular.ttf` (Geist by Vercel, SIL Open Font License, copied from Next's own package).

**It breaks Spark splats** (seen). In the splat island scene, Spark's splats stopped rendering the moment a troika `<Text>` mounted, whether at load or toggled on later. They didn't come back when the text was removed. The crystal, particles and text kept rendering, and nothing appeared in the console.
- **Tried, with no effect:** `renderOrder={10}` on the text, and removing `<Billboard>`.
- **Not found:** the cause. Likely suspects are shared WebGL state or worker contention between troika's SDF and layout work and Spark's sorting. We didn't test troika alone in a splat-free scene with the same renderer.
- **Reproduce it:** in `/lab/spark`, set the Leva "label" control to "troika".

**The fix we used** (seen): a DOM label over the canvas, moved each frame to the 3D point's projected screen position (`DomLabelTracker`). drei's `<Html>` should do the same, but in this scene its content never rendered: its container appeared, empty. Next to splats, or for HUD labels, DOM projected over the canvas is crisper, selectable, and doesn't clash.

**Worth re-testing** (read): when drei moves to troika 0.54, or if Spark notes a fix.

**Not checked:** troika in a scene without Spark, and 0.54.0.

## What we tried

### 2026-12-02: Label over the splat island

- **Version:** 0.52.5 through drei 10.7.9, R3F 9.8.2, three 0.187.0 and Spark 2.4.0.
- **Install:** comes with @react-three/drei (0.52.5, used by drei's `<Text>`); no direct install.
- **Path:** `app/lab/spark/_components/island-label.tsx`: a "NODE-07 · 99.9% / EDGE · LONDON" tag above the crystal on the [Spark](spark.md) island. Leva's "label" control switches between:
  - **dom** (default): a DOM label that tracks the 3D point;
  - **troika:** reproduces the clash;
  - **off.**
- **What we saw:** crisp two-line text at every size, with the local Geist font.
- **What bit us:** the splats stopped rendering as soon as the text mounted, and troika fetches fonts from a CDN unless given a local one.
