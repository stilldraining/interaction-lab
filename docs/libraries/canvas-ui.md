---
name: canvas-ui
use_it_for: WebGL effects over live, clickable DOM (work in current Chromium such as Brave; not in Claude's built-in browser); 3D object renderers like liquid chrome from an SVG
category: [Glass and refraction, Shaders and backgrounds]
tags: [shader, glass, refraction, chrome, liquid, 3d mesh, ascii, dither, glow, smooth, webgl2, three.js]
tried: yes
made_with: []
link: "https://canvasui.dev"
price: Free
---

# canvas-ui

## What it is

A library of 38 canvas effects by David Haz (5.8k stars, created July 2026, active daily). Each effect ships for React, Solid, Preact, Vue, Svelte and vanilla, in a WebGL build (raw WebGL2 and GLSL) and a WebGPU build (through vgpu and WGSL). It installs as copied-in source through the shadcn CLI, and has an MCP server.

There are two kinds of effect:
- **Live HTML** (24 effects) wraps your real page and draws it into a canvas through Chrome's new HTML-in-canvas API, so liquid, glass or fire distort the page while text stays selectable and links clickable. Examples: Liquid, Ripple, Cloth, Droplets, Blaze, Force Field, Glass, Frost, Magnify, Bend, Peel, VHS, Glitch, Retro Dither, Decrypt Reveal, Glyph Rain.
- **Universal** (14 effects) draws its own scene on the GPU and works in every modern browser. Examples: Particle Reveal, Shatter, Hex Float, ASCII Sweep, Asciify, and the Glass, Chrome, Liquid, Particle, ASCII, Dithered, Ink, Wireframe and Topographic Object renderers. Its "Canvas" effect is built on [Paper shaders](paper-shaders.md).

Source: https://github.com/DavidHDev/canvas-ui · MIT + Commons Clause (use in any app or product, including commercially; don't sell or redistribute the components themselves)

## How to recognise it

- **On screen** (seen): WebGL effects laid over live, clickable page content: a glass lens that bends the text under it, liquid chrome objects made from an SVG.
- **Gives it away** (seen): the page text itself refracts through the effect (HTML-in-canvas), which only works in current Chromium (Brave shows it; our pane falls back).
- **Not to confuse with** (read): CSS backdrop-filter glass, which blurs but doesn't bend.
- **Our frames** (seen): `/lab/canvas-ui`.

## What it can do, and what it can't

**Install path** (seen, from our dry-run and install):
- `npx shadcn@latest add @canvas-ui/magnify-react @canvas-ui/glass-react --dry-run` resolved the `@canvas-ui` namespace from shadcn's registry directory with no `components.json` change.
- Live HTML items are a single file with no npm dependencies. Object items also declare `three` and `@types/three`, and the CLI would re-install those unpinned. We already pin both at 0.187.0, so we copied the files from `--view` instead and skipped the install step.
- Unlike Skecher's items, these land in their own folder, `components/canvasui/`, not `components/ui/`.

**The files** (seen, in our copies):
- Each is self-contained and imports only React: Magnify is 1,092 lines, Glass 931.
- Each holds the engine (`createGlass(...)`, raw WebGL2 with an inline shader) plus a React wrapper. The wrapper, `<Glass>{children}</Glass>`, is a client component.
- Each checks for the API with `supportsHtmlInCanvas()`: `canvas.layoutsubtree`, `ctx.drawElementImage` and `canvas.requestPaint`.
- Both files pass our TypeScript and ESLint as shipped, with no rules to switch off; Skecher's needed one.

**The browser catch:**
- (read) **Live HTML effects need Chrome 157 or later** for the full effect. (seen) Our built-in browser pane is Chrome 156, where `drawElementImage` and `requestPaint` are missing.
- (seen) **The fallback:** without the API, Glass sets `uHasContent` to 0. It draws the lens (highlights and rim) as a GPU overlay and leaves the page as plain HTML underneath, unrefracted.
- (read) **To judge the real effect,** use Chrome 157+ (release date not checked), not the pane. Universal effects should look the same everywhere.
- (seen) **The full effect works in Brave:** the Glass lens bends the live content under it, so the Live HTML path works in a current Chromium browser; it's only the built-in browser that's too old.
- (seen) **Plan for the fallback.** Outside Chrome 157+, Live HTML effects degrade to an overlay or plain HTML. Treat them as progressive enhancement: don't build a design that depends on them. The Claude built-in browser (Chrome 156) can't show them, so agents can't verify them there: ask the user to check in their own browser (Brave worked), or use Claude in Chrome.

**What it's for:**
- (read) **An effect that must distort or reveal real, interactive page content** (glass lens, liquid, frost, fire, peel, dither lens). Nothing else we have does that. [Paper shaders](paper-shaders.md) only paints its own canvas.
- (seen) **The Universal Object renderers** for a hero object (glass, chrome, ASCII, topographic) without building an R3F scene. Use them now: Chrome Object worked fully in the pane.
- (read) **HTML-in-canvas** is also the route to a true rotational motion blur (the flickable compass reference). canvas-ui's source shows exactly how to use it.

**Unchecked:**
- **The full effect's detail:** quality, frame rate, and whether text selection and links still behave through the lens. Only the bending was reported.
- **Performance:** frames weren't throttled this time, but the page reported about 500 animation frames a second, which isn't a usable frame-rate reading.
- The WebGPU builds and the MCP server.

## What we tried

### 2026-12-02: Glass and Chrome Object in the lab

- **Install:** `npx shadcn@latest add @canvas-ui/<component>-react --view`, then copy into `components/canvasui/`; append `-webgpu` for the WebGPU build. A dry-run of `npx shadcn@latest add @canvas-ui/magnify-react @canvas-ui/glass-react --dry-run` came first.
- **Route:** `app/lab/canvas-ui/`, at http://localhost:3010/lab/canvas-ui. The library files live in `components/canvasui/`, where canvas-ui puts them, each with a credit header. The licence notice it requires is in `components/canvasui/LICENSE.md`.
- **Glass (Live HTML)** in `_components/glass-demo.tsx` wraps a card of real content (heading, copy, a link, a counter button).
  - Props used: `size={180}` and `aberration={0.6}`.
  - A badge shows whether this browser gets the full effect or the fallback.
- **Chrome Object (Universal)** in `page.tsx` renders our asterisk mark as liquid chrome with `<ChromeObject src="/lab/canvas-ui/mark.svg" />`, inside a sized `relative` box. That needs no client wrapper, because the file is already `"use client"`.
- **What we saw in the built-in browser (Chrome 156):**
  - No console errors.
  - **Glass fallback:** the badge (from the exported `supportsHtmlInCanvas()`) read "fallback". A faint circular lens outline follows the cursor, and the content under it isn't bent. The content stays fully live: two clicks on a button under the lens registered. The overlay canvas has `pointer-events: none`, and the HTML-in-canvas source canvas stays `display: none`.
  - **Chrome Object:** from our own SVG (`public/lab/canvas-ui/mark.svg`, a six-arm asterisk), it extruded and bevelled the shape into convincing liquid chrome, with reflections that flow. Dragging orbits it, edge-on included, showing the depth. It's built on three.js with `SVGLoader`, `GLTFLoader`/`DRACOLoader` and `OrbitControls` from `three/addons`, and it accepts `.svg` or `.glb`. Typed props include `roughness`, `flow`, `dispersion`, `tint`, `depth`, `bevel`, `floatIntensity`, `orbit` and `zoom`.
- **Checked again by the user** in the same built-in browser (Chrome 156): the badge read "fallback", and the lens didn't bend the text. That confirms the fallback; it says nothing about newer Chrome.
- **Full effect confirmed by the user in Brave** (Chromium-based; version not recorded): the Glass lens bends the live content under it.
- **What bit us:** Live HTML effects can't be judged in the built-in browser pane (Chrome 156), and the CLI would re-install `three` unpinned, so we copied the files instead.
