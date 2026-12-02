---
name: textmode.js
url: https://code.textmode.art
repo: https://github.com/humanbydefinition/textmode.js
licence: MIT (published build; TypeScript source is in a private repo)
cost: free
layers: [field]
install: npm i -E textmode.js@0.19.0
status: tried
verdict: adopt
good_for: [large animated glyph and ASCII fields on WebGL2, per-cell GPU logic through material shaders, live-coding sketches in its web editor]
tried_on: 2026-12-02
example: app/lab/textmode/
---

# textmode.js

## What it is

A WebGL2 creative-coding library for real-time ASCII and textmode graphics, by humanbydefinition. It works like p5.js but on a grid of glyph cells:
- immediate-mode drawing (`char`, `charColor`, `cellColor`, `rect`, `point`, `push`/`pop`, `translate`);
- layers, fonts and tilesets, noise and random helpers, and input;
- custom GLSL "material shaders" that write each cell's glyph and colours.

The bundled font is UrsaFont by UrsaFrank (CC0). There's a live editor at editor.textmode.art and four official add-ons (export, filters, figlet, synth). Docs are online only at code.textmode.art; they don't ship in the package.

## How to recognise it

- **On screen:** a grid of glyphs (ASCII or custom characters) on WebGL2, each cell with its own character and two colours, animating as a field: contours, ripples, noise.
- **Gives it away:** perfectly regular monospace cells across the whole canvas, characters changing per cell every frame, and colour per cell rather than per pixel.
- **Not to confuse with:** dotgrain (dithers real page content), Morphiq's `ascii-field` (scrambles around the cursor only).
- **Our frames:** `/lab/textmode`: contour bands and pulse rings drawn in ASCII.

## What it can do, and what it can't

Tried on 2 December 2026 with 0.19.0 in Next 16.4 and React 19.3.

**Basics:**
- **Setup:** `import { textmode } from "textmode.js"`, then `const t = textmode.create({ canvas, fontSize })`. `t.setup(async () => …)` runs once the font and grid are ready, and `t.draw(() => …)` runs every frame.
- **Coordinates:** the grid is centred: `(0, 0)` is the middle cell, positive y is down, and `translate` works in cells.
- **Grid and time:** `t.grid.cols`/`rows` give the size, and `t.secs` and `t.frameCount` the time.
- **Input and cleanup:** `t.mousePressed((d) => d.position)` gives the clicked cell in the same centred coordinates. `t.destroy()` frees the WebGL context.
- **SSR:** import it dynamically inside `useEffect` so nothing runs on the server.

**Two drawing paths, the same field, measured** on a 66×39 grid (2,574 cells) at 60 fps:
- **CPU loop** (`push`, `translate`, `char`, `charColor`, `point`, `pop` per cell, plus `t.noise` per cell): 1.9 ms median per frame of JavaScript. Fine at this size; it grows with cell count.
- **Material shader** (`t.createMaterialShader(glsl)`, then `t.shader(s)`, `t.setUniforms({…})`, `t.rect(cols, rows)`): about 0 ms of JavaScript, since everything is on the GPU. The fragment shader gets `v_uv` across the rect, so the cell is `floor(v_uv * grid)`. It writes three outputs:
  - `o_character`: the glyph index, low byte in r and high byte in g, over 255;
  - `o_primaryColor`: the glyph colour;
  - `o_secondaryColor`: the cell colour.

  The glyph index is the glyph's position in `t.font.characters`, the same as its `color` identity. `createMaterialShader` accepts GLSL source directly, not only a file path.

**Traps we hit:**
- **An existing canvas keeps its own size.** Given `{ canvas }`, `create()` ignores `width`/`height` and renders at the element's 300×150 default, stretched. Set `canvas.width`/`height` before `create()`. Calling `t.resizeCanvas()` inside `setup()` throws in its loading screen (`Cannot read properties of undefined (reading 'io')`).
- **A canvas can't be reused after `destroy()`.** In React's dev double-mount, the second instance on the same canvas gets a dead context ("Shader compilation error: null"). Create a fresh canvas element in the effect each time.
- **Async setup outlives a destroy.** Guard with a flag before `createMaterialShader`, or the destroyed instance tries to compile on a dead context.
- **The bundled UrsaFont draws some non-ASCII characters as the wrong shapes:** `•` comes out as a heart, `·` as a corner triangle. That's the same in both paths, so it's the font, not the shader. Stick to ASCII, or load a real font with `fontSource` or `loadFont`.
- **Console output from inside callbacks didn't appear** in the browser tool's console capture. It might be routed through textmode's error layer; not confirmed. A value on `globalThis` worked for debugging.

**Can't:**
- render arbitrary DOM;
- draw text outside the grid.

HUD tags and labels are DOM overlays. Convert a cell to pixels with `(gx + cols / 2) * (clientWidth / cols)`.

**Not verified:** frame rate on a large or full-screen grid; the layers, filters and synth add-ons; custom fonts.

## What we made with it

`app/lab/textmode/`, at http://localhost:3011/lab/textmode: **a glyph field after dakshpixelup's "more ascii"**, with our own look.
- **Noise bands:** drifting noise is cut into six bands. Odd bands fill with alternating `+` and `x`, and even bands are empty.
- **Contours:** cells where the band changes become `o` dots, shaded pink to blue to yellow across the field. These are the contours.
- **Pulse rings:** a ring of white `#` expands from a point and fades over 2.4 s. One fires every 2.6 s, or on a click or "Send pulse". This is the "pulse rings" part.
- **HUD tags:** each pulse shows a "NEW HOST api-7" tag beside it, drawn in DOM with a Motion blur-in.
- **Both paths:** `?mode=shader` (the default) or `?mode=cpu`.
- **Files:**
  - `field-sketch.ts`: the textmode instance and CPU path; no React.
  - `field-shader.ts`: the GLSL.
  - `glyph-field.tsx`: mount, HUD tags, controls.

## When to reach for it

- **Any glyph or ASCII field** beyond a few thousand cells, or one that needs per-cell logic every frame. Use the material shader path once it gets big.
- **Our canvas 2D ASCII Field** (`components/ascii-field/`) is still simpler for a small card-sized field with a custom monospace font, and it needs no WebGL.
- **For study 6's generative looks,** try textmode's material shader alongside [Paper shaders](paper-shaders.md). Paper gives finished looks; textmode gives glyph-level control.
- **Sketch in its web editor first,** then port to a lab route.
