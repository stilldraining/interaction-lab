---
name: textmode.js
use_it_for: Animated glyph and ASCII fields on WebGL2; per-cell GPU logic with material shaders
category: [Glyph and ASCII fields]
tags: [glyphs, ascii, shader, noise field, contour, ripple, webgl2]
tried: yes
made_with: []
link: "https://code.textmode.art"
price: Free
---

# textmode.js

## What it is

A WebGL2 creative-coding library for real-time ASCII and textmode graphics, by humanbydefinition. It works like p5.js but on a grid of glyph cells:
- immediate-mode drawing (`char`, `charColor`, `cellColor`, `rect`, `point`, `push`/`pop`, `translate`);
- layers, fonts and tilesets, noise and random helpers, and input;
- custom GLSL "material shaders" that write each cell's glyph and colours.

The bundled font is UrsaFont by UrsaFrank (CC0). There's a live editor at editor.textmode.art and four official add-ons (export, filters, figlet, synth). Docs are online only at code.textmode.art; they don't ship in the package.

Source: https://github.com/humanbydefinition/textmode.js · MIT (published build; TypeScript source is in a private repo)

## How to recognise it

- **On screen** (seen): a grid of glyphs (ASCII or custom characters) on WebGL2, each cell with its own character and two colours, animating as a field: contours, ripples, noise.
- **Gives it away** (seen): perfectly regular monospace cells across the whole canvas, characters changing per cell every frame, and colour per cell rather than per pixel.
- **Not to confuse with** (read): dotgrain (dithers real page content), Morphiq's `ascii-field` (scrambles around the cursor only).
- **Our frames** (seen): `/lab/textmode`: contour bands and pulse rings drawn in ASCII; `/lab/glyph-web`: a violet glyph web.

## What it can do, and what it can't

**Basics** (seen):
- **Setup:** `import { textmode } from "textmode.js"`, then `const t = textmode.create({ canvas, fontSize })`. `t.setup(async () => …)` runs once the font and grid are ready, and `t.draw(() => …)` runs every frame.
- **Coordinates:** the grid is centred: `(0, 0)` is the middle cell, positive y is down, and `translate` works in cells.
- **Grid and time:** `t.grid.cols`/`rows` give the size, and `t.secs` and `t.frameCount` the time.
- **Input and cleanup:** `t.mousePressed((d) => d.position)` gives the clicked cell in the same centred coordinates. `t.destroy()` frees the WebGL context.
- **SSR:** import it dynamically inside `useEffect` so nothing runs on the server.

**Two drawing paths, the same field, measured** (seen) on a 66×39 grid (2,574 cells) at 60 fps:
- **CPU loop** (`push`, `translate`, `char`, `charColor`, `point`, `pop` per cell, plus `t.noise` per cell): 1.9 ms median per frame of JavaScript. Fine at this size; it grows with cell count.
- **Material shader** (`t.createMaterialShader(glsl)`, then `t.shader(s)`, `t.setUniforms({…})`, `t.rect(cols, rows)`): about 0 ms of JavaScript, since everything is on the GPU. The fragment shader gets `v_uv` across the rect, so the cell is `floor(v_uv * grid)`. It writes three outputs:
  - `o_character`: the glyph index, low byte in r and high byte in g, over 255;
  - `o_primaryColor`: the glyph colour;
  - `o_secondaryColor`: the cell colour.

  The glyph index is the glyph's position in `t.font.characters`, the same as its `color` identity. `createMaterialShader` accepts GLSL source directly, not only a file path.
- **So:** for any glyph or ASCII field beyond a few thousand cells, or one that needs per-cell logic every frame, use the material shader path once it gets big.

**Traps we hit** (seen):
- **An existing canvas keeps its own size.** Given `{ canvas }`, `create()` ignores `width`/`height` and renders at the element's 300×150 default, stretched. Set `canvas.width`/`height` before `create()`. Calling `t.resizeCanvas()` inside `setup()` throws in its loading screen (`Cannot read properties of undefined (reading 'io')`).
- **A canvas can't be reused after `destroy()`.** In React's dev double-mount, the second instance on the same canvas gets a dead context ("Shader compilation error: null"). Create a fresh canvas element in the effect each time.
- **Async setup outlives a destroy.** Guard with a flag before `createMaterialShader`, or the destroyed instance tries to compile on a dead context.
- **The bundled UrsaFont draws some non-ASCII characters as the wrong shapes:** `•` comes out as a heart, `·` as a corner triangle. That's the same in both paths, so it's the font, not the shader. Stick to ASCII, or load a real font with `fontSource` or `loadFont`.
- **Console output from inside callbacks didn't appear** in the browser tool's console capture. It might be routed through textmode's error layer; not confirmed. A value on `globalThis` worked for debugging.

**Can't** (read):
- render arbitrary DOM;
- draw text outside the grid.

HUD tags and labels are DOM overlays (seen). Convert a cell to pixels with `(gx + cols / 2) * (clientWidth / cols)`.

**Custom fonts work, but only with TrueType outlines** (seen, in `/lab/glyph-web`):
- **What loads:** `textmode.create({ fontSource: "/path/font.ttf" })` (or `t.loadFont(url)`). Its parser reads only the `glyf`/`loca` tables, so it needs a `.ttf` or a `.woff` that wraps one.
- **What doesn't:**
  - **WOFF2** throws a clear error ("WOFF2 fonts are not supported").
  - **A CFF-outline OTF** (header `OTTO`, which is what most `.otf` files are) crashes inside the parser with "Cannot read properties of undefined (reading '1')", and the canvas stays blank. Departure Mono's OTF is CFF.
- **Converting is easy:** fonteditor-core 2.6.3 (MIT), installed in a scratch folder, not the project. `Font.create(otfBytes, { type: "otf" }).write({ type: "ttf" })` turns the CFF curves into TrueType. Departure Mono's 84 KB OTF became a 109 KB TTF with all 1,186 glyphs.
- **Glyph lookup is the same as with the bundled font:** find the glyph's position in `t.font.characters` and write that index from the shader. All nine shapes we asked for drew correctly at 44 px.
- **Check coverage per font, not by eye:** `t.font.characters.findIndex((g) => g.character === "▣")` is -1 when it's missing. Departure Mono has ■ □ ┌ ┐ └ ┘ ╱ · ▒ but not ▣. The bundled UrsaFont has ■ □ ┌ ┐ └ ┘ · ▒ but not ▣ or ╱, and its · draws as the wrong shape (see the trap above), so "present" doesn't always mean "right".
- **Cells follow the font's metrics:** Departure Mono at `fontSize: 11` made cells of about 7 × 14 px (its advance width and line height), so a 432 × 540 canvas is 61 × 38 cells. Cells aren't square, so a look measured in square cells needs its noise scaled by `cellHeight / cellWidth`.

**Where it fits:**
- (seen) Our canvas 2D ASCII Field (`components/ascii-field/`) is still simpler for a small card-sized field with a custom monospace font, and it needs no WebGL.
- (seen) For study 6's generative looks, try textmode's material shader alongside [Paper shaders](paper-shaders.md). Paper gives finished looks; textmode gives glyph-level control. The violet glyph web is done this way in `/lab/glyph-web`.
- (read) Sketch in its web editor first, then port to a lab route.

**Not verified:** frame rate on a large or full-screen grid (the browser pane was throttled); the layers, filters and synth add-ons.

## What we tried

### 2026-12-02: ASCII contour field

- **Version:** 0.19.0, in Next 16.4 and React 19.3.
- **Install:** `npm i -E textmode.js@0.19.0`.
- **Route:** `app/lab/textmode/`, at http://localhost:3010/lab/textmode: **a glyph field after dakshpixelup's "more ascii"**, with our own look.
  - **Noise bands:** drifting noise is cut into six bands. Odd bands fill with alternating `+` and `x`, and even bands are empty.
  - **Contours:** cells where the band changes become `o` dots, shaded pink to blue to yellow across the field. These are the contours.
  - **Pulse rings:** a ring of white `#` expands from a point and fades over 2.4 s. One fires every 2.6 s, or on a click or "Send pulse". This is the "pulse rings" part.
  - **HUD tags:** each pulse shows a "NEW HOST api-7" tag beside it, drawn in DOM with a Motion blur-in.
  - **Both paths:** `?mode=shader` (the default) or `?mode=cpu`.
  - **Files:** `field-sketch.ts` (the textmode instance and CPU path; no React), `field-shader.ts` (the GLSL), `glyph-field.tsx` (mount, HUD tags, controls).
- **What we saw:** the CPU loop cost a median 1.9 ms per frame of JavaScript; the material shader about 0 ms.
- **What bit us:** the canvas-size, destroy and async-setup traps, UrsaFont's wrong shapes for `•` and `·`, and console output from callbacks not showing (see Traps above).

### 2026-12-03: Glyph web, and the glyph-field comparison

- **Route:** `app/lab/glyph-web/`, at http://localhost:3010/lab/glyph-web, after Study 6's violet glyph web (dakshpixelup).
- **The look:** a drifting ridged-noise web (cells where the noise is near its midline) filled with square glyphs in pink, teal and violet. Each cell re-rolls its glyph and colour 6 to 12 times a second, with sparse hatched squares and teal slashes in the gaps.
- **How:** one material shader, `_components/web-shader.ts`. Glyph indices for the nine shapes are passed as uniforms, each picked from the first character the font has in its fallback list.
- **Knobs:** `?font=bundled` compares UrsaFont, and `?size=44` makes glyphs big enough to check by eye.
- **Font:** Departure Mono, converted from OTF to TTF with fonteditor-core 2.6.3 in a scratch folder.
- **How close:** the structure reads like the reference, but Departure Mono's glyphs are thinner and smaller in their cells than the reference's chunky 16 px squares. A bolder pixel font, or drawing the shapes in GLSL, would get closer.
- **Comparison:** 2nd of 5 (5/10) in the [glyph-field comparison](comparisons/glyph-fields.md); see Not this.
- **What bit us:** WOFF2 is refused and a CFF-outline OTF crashes the parser, so fonts must be TrueType.

## Not this

- **For a glyph field whose marks are geometric shapes** (squares, outlined squares, brackets, hatching), as in [the glyph-field comparison](comparisons/glyph-fields.md) against the violet glyph web, 3 December 2026. It came 2nd (5/10) to our own Canvas 2D. It had the best web and shimmer, but its marks are font glyphs: the bundled font draws ■ □ ┌ ▒ as cut-corner blocks, so brackets became the letters r, 7, L and J and hatching became checker tiles. It wins only with a font whose glyphs are exactly those shapes.
