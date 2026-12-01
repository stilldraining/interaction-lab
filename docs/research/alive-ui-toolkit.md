# Alive UI Toolkit: research brief

*Research brief for Interaction Lab, from the Research thread. Checked 1 December 2026. Nothing installed, nothing bought.*

**Finding:** keep shadcn, Radix and Motion. Trial UI SDK on one control, add Paper shaders now, and build splats on Spark.

UI SDK is real and well built, but it's six weeks old and does the same job as Radix. Its value to us is the extra behaviours (physics-friendly controllers, drag, 2D pads, an agent bridge), not a replacement for what we have. The "alive" look mostly comes from layers above behaviour: material shaders, pixel and particle canvases, and three.js splats.

**Verdicts:** **adopt** · **try** · **watch** · **skip**. "Have" means it's already in package.json or this session.

## Where each tool sits

Read the layers from the bottom up: behaviour and accessibility first, then look, then motion, then the rendering layers that give the "alive" feel.

| Layer | Adopt | Try | Watch | Skip |
|---|---|---|---|---|
| Rendering: 3D and splats | three.js r187, React Three Fiber 9.8, drei 10, Spark 2.4 | three native GaussianSplat (WebGPU) | Spark Radix, R3F v10 alpha | GaussianSplats3D, luma-web |
| Post and pixel | pmndrs postprocessing, low dpr + CSS `pixelated` | TSL pixelation and Bayer dither, lygia (licence) | | |
| Canvas fields | Custom canvas 2D grids, instanced points in R3F | textmode.js, three.quarks, tsParticles | Pixi.js 8 | |
| Material | Paper shaders | canvas-ui (Commons Clause), MeshTransmissionMaterial | ShaderGradient, Unicorn Studio | |
| Illustration and HUD | SVG + Motion HUD parts, d3 modules (maths only) | illos.dev (free + MCP), flubber, Rive | | Theatre.js |
| Motion | Motion 14 (have), Motion MCP + skill (have) | Motion+ and Studio "apply to code" | | GSAP |
| Components and look | shadcn/ui (have), shadcn MCP + official skill | | | |
| Behaviour and accessibility | Radix (have) | UI SDK 0.1 beta | | |

## UI SDK in depth

### What it is

A framework-free TypeScript library of UI *behaviours*: focus, keyboard navigation, selection, dismissal, popups, drag and drop, and the ARIA that goes with them. On top of it sit thin adapters for each framework and about 50 unstyled components built from the same behaviours. The repo calls it "a library of behaviors for agents to build and drive the next generation of user interfaces" ([vercel-labs/ui](https://github.com/vercel-labs/ui)). It works in three layers:

- **Behaviours:** `create*` and `bind*` functions such as `createRovingFocus`, `createSelection`, `createPopup`, `bindDrag` ([docs](https://ui-sdk.dev/docs/core/behaviors)).
- **Kernel:** `definePrimitive({ name, options, state, api, slots })` bundles state, methods and parts into one framework-neutral primitive. Each adapter's `createParts` turns it into components ([docs](https://ui-sdk.dev/docs/core/kernel/define-a-primitive)).
- **Components:** ready unstyled parts, for example `@ui-sdk/react/switch`, `/segmented-control`, `/number-input`, `/color-picker`.

There is also an **agent bridge**. `createAgent`, `agent.snapshot()` and `agent.act()` let an LLM read component state and call component actions directly, and `registerTools` exposes the same tools to in-browser agents through WebMCP. In Vercel's own benchmark (Sonnet in Claude Code, median of three runs), a task took 2 tool calls and 21.8k tokens, against 17 calls and 291k tokens for Base UI driven through browser tools ([agents docs](https://ui-sdk.dev/docs/agents)). Vercel ran that benchmark itself, and the docs credit the bridge, not the components, for the gain.

### Maturity, licence, cost

| Fact | Detail | Source |
|---|---|---|
| Status | "UI SDK is in beta", under Vercel's public beta terms; the docs say APIs may still change | [README](https://github.com/vercel-labs/ui) |
| Version | `0.1.0-beta.23` on every package (30 Nov 2026). Betas 1 to 23 shipped in 18 days | [npm](https://www.npmjs.com/package/@ui-sdk/core) |
| First release | 12 Nov 2026 (repo created 26 Oct) | [launch post](https://ui-sdk.dev/docs/core/changelog/introducing-ui-sdk) |
| Who | vercel-labs. shadcn is by far the top committer (896 commits), then benjamincanac (Nuxt UI) and shuding | GitHub contributors API |
| Traction | About 8.2k stars, 206 open issues, 26 open PRs | GitHub |
| Licence and cost | Apache-2.0 for every package. Free; no paid tier anywhere | LICENSE, npm |
| Press | InfoQ: Vercel hasn't said whether shadcn/ui will be rebuilt on it | [InfoQ, 18 Nov](https://infoq.com/news/2026/11/vercel-ui-sdk) |

### Packages

| Package | Role | Needs |
|---|---|---|
| `@ui-sdk/core` | Behaviours, kernel, component logic, optional `web.css` theme, `/agent`, `/history`, `/gesture` and value helpers. Ships the agent skill | nothing |
| `@ui-sdk/react` | React adapter and components, one entry per component | React 19 or later |
| `@ui-sdk/vue` | Vue adapter and Nuxt module | Vue 3.5 or later |
| `@ui-sdk/svelte` | Svelte adapter | Svelte 5.33 or later |
| `@ui-sdk/solid` | Solid adapter | Solid 2 |
| `@ui-sdk/web` | Custom elements (`<ui-select>` and so on), plus a no-build CDN build at ui-sdk.dev/web.js | nothing |
| `@ui-sdk/angular` | Directives; first published 30 Nov | Angular 21 or 22 |

### The behaviour primitives

Each behaviour is called inside a primitive's `api(context)` as `createX(context, options)`. It returns methods that you wire to slot handlers, and every state change goes through `createChange(context)` with a reason.

- **Focus and keys.** `createRovingFocus` gives one tab stop with arrows, Home and End, and handles right-to-left. Its options include `orientation`, `loop` and `remember`. Also `createGridFocus`, `spatialMove`, `createTypeahead` and `createFocusRecovery` ([focus docs](https://ui-sdk.dev/docs/core/behaviors/focus)).
- **Selection.** `createSelection(context, { key, set, order, multiple?, selectable? })` returns `isSelected`, `choose`, `toggle`, `extend`, `toggleAll` and anchor helpers. Selected keys are always a `string[]`. Also `createLasso` for rectangle select and `createCellRange`. The behaviour leaves `role="listbox"` and `aria-selected` to you ([selection docs](https://ui-sdk.dev/docs/core/behaviors/selection)).
- **Direct manipulation**, the part that matters most for whimsy: `bindDrag`, `createReorder`, `createMove`, `createResize`, `createSwipeActions`, `bindHold`, `bindRepeat`, `createArea` (a 2D pad), each with a keyboard alternative and screen-reader announcements.
- **Gesture maths** in `@ui-sdk/core/gesture`: `createVelocityTracker`, `projectDistance`, `solveSpring`, `rubberBand`.
- **Popups and layers.** `createPopup` with presets handles placement, dismissal on Escape or an outside press, and returning focus.
- **Lists and trees.** `createListbox`, `createVirtualizer`, `createTreeCollection`.
- **Changes.** `createUndoStack`, `createController`, `announce`.
- **Components** follow shadcn and Base UI conventions:
  - `defaultValue`, or `value` with `onValueChange(value, details)`. `details.reason` says why the value changed, and `details.cancel()` rejects the change.
  - A `render` prop instead of `as`.
  - State exposed as `data-slot` and `data-checked` attributes plus CSS variables.
  - `create<Name>Controller()` for imperative control.

### Frameworks and styling

It supports React, Vue/Nuxt, Svelte, Solid, Web Components and Angular. Parts render without styles: you style them from `data-*` state, with Tailwind variants such as `data-checked:`, or with `className` as a function of state. Popup entry and exit are CSS-driven through `data-starting-style` and `data-ending-style`, and there is no Motion integration. Your global CSS must declare `@layer ui-sdk;` above `@import "tailwindcss"`. Files that call `createParts` need `"use client"` ([styling docs](https://ui-sdk.dev/docs/react/styling-and-animation)).

### The agent skill

Install it with:

```bash
npx skills@latest add vercel-labs/ui --skill ui-sdk
```

It also ships inside the package at `node_modules/@ui-sdk/core/skills/ui-sdk/SKILL.md` ([docs](https://ui-sdk.dev/docs/agents/skills), [source](https://github.com/vercel-labs/ui/blob/main/packages/core/skills/ui-sdk/SKILL.md)). It tells the agent to:

- Read the bundled `docs/llms.txt` first and search the 300 KB `core.md` by heading.
- Choose between building from the shipped components and writing a new primitive. Before writing a new one, draft a spec from the WAI-ARIA Authoring Practices.
- Never hand-roll a `role="switch|listbox|dialog…"` that UI SDK already ships.
- Name every control and check contrast.
- Finish by typechecking and writing tests.

There is no standalone MCP server. Docs are at [ui-sdk.dev/llms.txt](https://ui-sdk.dev/llms.txt), with one llms.txt per section.

### How it relates to shadcn/ui and Radix

- **It does the same job as Radix, not a layer under it.** Its benchmarks compare it with Base UI, Ark, Reka and Bits: other headless libraries.
- **shadcn/ui sits on top of a headless layer:** Radix today, Base UI as an option. UI SDK could be that layer one day. There is no announcement and no shadcn registry for it yet; it installs as npm packages, not as copied-in source.
- **The signals are strong:** shadcn is its main author, the API mirrors shadcn and Base UI conventions, and shadcn promoted it ([post, 23 Nov](https://x.com/shadcn/status/2124880771404169429)): "If you get the foundation right, your agents get to have fun."

### What ui-feed.dev shows

[ui-feed.dev](https://ui-feed.dev) is Chris Tate's "weekend project" ([post](https://x.com/ctatedev/status/2124758781280002536)): about 90 skeuomorphic demos, all built on `@ui-sdk/react`.

- The Newton's cradle is a `Switch`.
- The tyre pump is a `NumberInput` labelled "Tire pressure in bar".
- The prism is a `ColorPicker` with a WebGL renderer.

"Copy prompt" fetches a text file, for example [the cradle's prompt](https://ui-feed.dev/prompts/P-02-switch-newtons-cradle.txt) (19 KB). The file holds a short brief followed by the full source as a `<design>` block. The brief says: keep your own product's content and behaviour, and change only the look. Treat sizes, colours, easing and fonts as the spec, and provide a reduced-motion fallback. Use UI SDK or any library you like.

The useful lesson is the split. The physics is a hand-written fixed-step simulation that writes transforms directly; it doesn't use Motion. When a ball knocks the switch, the code calls `controller.setChecked(side, { reason: "imperative" })`, so the accessible state stays true while the art runs wild.

### Worked example 1: a shipped component plus Motion

A jelly segmented control. UI SDK handles radio semantics, the single tab stop, arrow keys and measuring the indicator; Motion handles the bounce. The part names, indicator CSS variables, `onValueChange` and `details.cancel()` are checked against the [Segmented Control docs](https://ui-sdk.dev/docs/react/components/segmented-control).

```tsx
"use client"
import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control"

const views = [
  { value: "list", label: "List" },
  { value: "grid", label: "Grid" },
  { value: "board", label: "Board" },
]

export function JellyViews() {
  const [view, setView] = useState("list")
  const reduce = useReducedMotion()
  return (
    <SegmentedControl
      aria-label="View"
      value={view}
      onValueChange={(next, details) => {
        if (!next) return details.cancel()      // never allow "nothing checked"
        setView(next)
      }}
      className="relative isolate inline-flex rounded-full bg-muted p-1"
    >
      {/* UI SDK measures the checked item into CSS variables; we only paint */}
      <SegmentedControlIndicator className="absolute -z-1 rounded-full bg-background shadow
        top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left)
        w-(--segmented-control-indicator-width) h-(--segmented-control-indicator-height)
        transition-[left,width] duration-300 ease-[cubic-bezier(.34,1.56,.64,1)]
        not-data-visible:opacity-0 data-[activation-direction=none]:transition-none" />
      {views.map((v) => (
        <SegmentedControlItem key={v.value} value={v.value}
          className="rounded-full px-4 py-1.5 text-sm text-muted-foreground data-checked:text-foreground">
          <motion.span className="inline-block"
            animate={reduce ? {} : { scale: view === v.value ? [1, 1.18, 1] : 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 12 }}>
            {v.label}
          </motion.span>
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}
/* globals.css: declare the layer above Tailwind
   @layer ui-sdk;
   @import "tailwindcss";                                              */
```

### Worked example 2: a primitive of your own

This is the layer an agent writes when no component fits, such as a "press to pump" control. The shape is copied from the docs' copy-button example; the pump logic is ours.

```ts
// pump.ts: framework-neutral; works with every adapter
import { definePrimitive } from "@ui-sdk/core"

type PumpOptions = { max?: number; onPump?: (level: number) => void }

export const pump = definePrimitive({
  name: "pump",
  options: { max: "number", onPump: "callback" },
  state: (options: PumpOptions) => ({ level: 0 }),
  api: (context) => ({
    stroke() {
      const { max = 10, onPump } = context.options()
      const level = Math.min(max, context.store.get().level + 1)
      context.store.set({ level })
      onPump?.(level)
    },
  }),
  slots: (slot) => ({
    root: slot<{}, { level: number }>({
      state: (s) => ({ level: s.level }),
      attrs: () => ({ type: "button" }),
      press: ({ api }) => api.stroke(),
    }),
  }),
})

// pump-parts.ts
"use client"
import { createParts } from "@ui-sdk/react/primitive"
import { pump } from "./pump"
export const { Root: Pump } = createParts(pump, { root: "button" })
```

Before shipping, the skill would have the agent add a proper role, an accessible name, and `agent: { actions }` so the bridge can call `stroke`.

### Verdict: try, don't adopt yet

Run it in one or two experiments, behind its own route, with an exact version pinned (`0.1.0-beta.23`).

- **Why try:** it covers gaps Radix doesn't, such as 2D pads, drag, hold-to-repeat, undo, gesture maths and an agent bridge. Its controller pattern fits exactly with "physics outside, accessible state inside". ui-feed's prompts are ready-made reference specs for this project's replicate loop.
- **Why not adopt:**
  - It replaces rather than adds to Radix, so running both doubles the behaviour layer.
  - It ships a release a day, and APIs may change.
  - There is no shadcn registry, so it breaks our "shadcn first" rule in CLAUDE.md.
  - Its animation is CSS-first and has no Motion integration.
- **Revisit** when shadcn/ui ships a UI SDK base or registry, or at 1.0.

## Pixel-art splats: Spark on R3F, with an SDF sampler we write ourselves

eddietree's two posts ([20 Nov](https://x.com/eddietree/status/2123920955353538711), [27 Nov](https://x.com/eddietree/status/2126398156732850474)) show a pixel diorama: a glowing server rack and a figure on a splatted grassy mound. Neither post names a library, and replies weren't reachable, so the "SDF → splats → pixel" pipeline is his description, not something we confirmed. No library turns an SDF into splats for you. That sampler is about 100 lines we write ourselves.

| Tool | What it is | Maturity | Licence, cost | Unlocks here | Verdict |
|---|---|---|---|---|---|
| [Spark](https://sparkjs.dev) (World Labs) | three.js splat renderer (WebGL2) with procedural splats and a JS shader graph ("dyno") | 2.4.0, 20 Oct; about 4k stars | MIT, free | `PackedSplats.pushSplat(center, scales, quat, opacity, color)`. Official [Next.js](https://github.com/sparkjsdev/spark-react-nextjs) and R3F examples. `SplatEditSdf` tints or displaces existing splats | **adopt** |
| three.js [GaussianSplat](https://threejs.org/docs/pages/GaussianSplat.html) | Native splats since r186 | New | MIT | Procedural `createGaussianSplatGeometry(centers, covariances, colors)`. WebGPURenderer only | **try** |
| [Spark Radix](https://sparkjs.dev/radix/) | WebGPU compute-sort splats | 0.0.1, experimental | MIT | Single draw call. No LoD, no SDF edits, no procedural API | **watch** |
| PlayCanvas engine and [SuperSplat](https://github.com/playcanvas/supersplat) | Separate engine; SuperSplat is a splat editor | Active | MIT | Best procedural API, but it isn't three.js. Use SuperSplat to inspect .ply files | **skip** the engine |
| GaussianSplats3D, luma-web, gsplat.js, Babylon | Older or other-engine renderers | Unmaintained or stale, or another engine | MIT | GaussianSplats3D's README itself recommends Spark | **skip** |
| three.js TSL and WebGPURenderer | Node shader language | r187, mature but evolving | MIT | `pixelationPass`, `bayerDither`, `posterize`; browser [TSL editor](https://threejs.org/examples/webgpu_tsl_editor.html) | **try** |
| [postprocessing](https://github.com/pmndrs/postprocessing) (pmndrs) | Effect composer for WebGL | 6.39.6; v7 in beta | Zlib | `PixelationEffect`, `ColorDepthEffect`, LUT palettes. Supports three up to r187 | **adopt** |
| [Inigo Quilez SDFs](https://iquilezles.org/articles/distfunctions/) | Reference SDF formulas | Canonical | Check per snippet | sdBox, sdRoundBox, smooth union, normals, AO | **adopt** |
| three-raymarcher, marching cubes | Render SDFs directly or as a mesh | Small | MIT | Marching cubes only as a debug view | **skip** |

### The recipe

1. **Write the SDF in JS.** Combine IQ primitives with `min` or a smooth union, and return a material id along with the distance.
2. **Sample the surface evenly.** Scan a voxel grid with spacing h and keep the cells where `|d| < h`. Pull each cell centre onto the surface: `p -= d·∇d/|∇d|`, four to six times. Thin the points with a spatial hash.
3. **Shape each splat as a flat disc.** The normal is `∇d`. Turn the quaternion so the thin axis follows the normal, and set the scale to `(r, r, 0.1r)`.
4. **Bake the light into the colour.** Spark doesn't light splats, so compute colour × (ambient + n·L) yourself. Add optional SDF ambient occlusion, snap to three or four toon bands, then snap to the palette.
5. **Build the mesh once.** `new SplatMesh({ constructSplats })`. Animate with a dyno modifier, for example wobble along the normal with a time uniform. Never re-push every frame.
6. **Pixelate.** Render at a low dpr and scale up with CSS `image-rendering: pixelated`, then quantise with ColorDepth or a Bayer dither. This also cuts fill cost by N².
7. **Fit it into Next.** Put it in a `"use client"` file loaded with `next/dynamic` and `ssr:false`, called from another client component (it throws in a Server Component). Use Turbopack: Spark's own Next.js example notes that webpack can't resolve its WASM.

The existing [Splat Garden](https://claude.ai/artifact/W42oJBdemWxMWLjiZvnh5t) uses plain three.js r170 with its own splat approximation. Moving it onto Spark's `PackedSplats` is the natural next step. Plan on 50k to 300k splats for a stylised scene.

## Material and particle UI: mostly CSS and Motion, plus one shader library

[kaolti's toggle](https://x.com/kaolti/status/2119151022014894260) (7 Nov) is a smoked-glass knob with a violet rim light and a dot-matrix moon that scatters into stars. It needs no 3D. The glass is layered gradients and inset shadows with a blurred coloured glow behind it. The icon is a few hundred dots that spring to new target points, which is our Vibe Select pixel canvas plus Motion springs.

| Tool | What it is | Maturity | Licence, cost | Unlocks here | Verdict |
|---|---|---|---|---|---|
| [Paper shaders](https://shaders.paper.design) (`@paper-design/shaders-react`) | Zero-dependency WebGL shader components: mesh and grain gradients, dithering, halftone, liquid metal, fluted glass, god rays, dot grid | 0.0.83; the README says pin the version | Apache-2.0 (per npm), free | Material, glow and dither as drop-in React components, with no R3F | **adopt** |
| [canvas-ui](https://github.com/DavidHDev/canvas-ui) | About 38 WebGL2/WebGPU effects over live DOM: liquid, glass, frost, cloth, VHS, asciify | 5.7k stars | MIT + Commons Clause | Installs through the shadcn registry. The Commons Clause limits selling it | **try** |
| drei MeshTransmissionMaterial | Real refraction on 3D meshes | Stable | MIT | Glass hero objects; heavy on the GPU | **try** |
| three.quarks | VFX emitters with an editor | 0.18.0 | MIT | Sparks, bursts, trails in R3F | **try** |
| tsParticles | Canvas 2D particle presets | 4.6.0 | MIT | Cheap confetti and ambient effects; not for bespoke art | **try** |
| Liquid-glass React libraries | SVG displacement and backdrop-filter | Mixed | MIT | Full effect is Chromium-only | **watch** |
| ShaderGradient | Gradient scenes | Last published Dec 2025 | MIT | Paper's mesh gradient covers it | **watch** |
| [Unicorn Studio](https://www.unicorn.studio/docs/pricing/) | No-code WebGL editor | Commercial | Free plan is non-commercial and branded; Legend is $20 a month | Reference only; scenes are authored outside code | **watch** |

## Data-shape art and HUDs: a lattice in a living shape, with a measuring overlay

**The two posts:**

- [gruff](https://x.com/gruffwashere/status/2119305788325781750) (8 Nov, "vanilla js // interactive + sound on"): tulips drawn in glowing digits and box-drawing glyphs, growing cell by cell, with a reticle and a "#22 0.30/1.00" readout. That's a canvas glyph grid plus Web Audio.
- [Navedux](https://x.com/Navedux/status/2119808000768741439) (9 Nov, "mostly webgl and custom code, with a little illos.dev shader style"): a dot-grid butterfly labelled "TRACKING 25 POINTS", with coordinate trackers, leader lines and hindwing bounding boxes. The shape is sampled into WebGL points, and the HUD layer is drawn from the projected positions of those points.

**[illos.dev](https://illos.dev):** 192 animated SVG illustrations in five themes, made by Naved Alam. The animation is plain CSS keyframes inside each SVG, with no script.

- **Free:** 79 illustrations. **Pro:** $49 one-off. **Team:** $299.
- shadcn install by URL: `npx shadcn@latest add https://illos.dev/r/isometric/billing.json`
- MCP server: `claude mcp add --transport http illos https://illos.dev/mcp`
- MIT skill: `npx skills add navedux/illos-skills`
- It's two months old and maintained by one person. Verdict: **try** the free tier and MCP; buy Pro only if the drawing skill proves useful.

| Tool | Role | Licence | Verdict |
|---|---|---|---|
| SVG + Motion HUD parts (brackets, ticks, leader lines, readouts) | Overlay layer, one small client component each | Motion is MIT | **adopt** |
| d3 modules (scale, shape, delaunay) | Maths only; React renders | ISC | **adopt** |
| [textmode.js](https://github.com/humanbydefinition/textmode.js) | WebGL2 ASCII engine, the closest match to gruff's grid | MIT build; source repo private | **try** |
| flubber | Morph between arbitrary shapes, fed to Motion | MIT; old but stable | **try** |
| [Rive](https://rive.app/pricing) | State-machine gauges. Its CLI is pitched at coding agents | MIT runtime; editor from $9 per seat a month | **try** |
| visx, cobe, troika text | Real charts, dot globes, text inside WebGL | MIT | **try** |
| Theatre.js | Timeline editor | Apache/AGPL. Last release May 2024; its R3F package needs R3F 8 | **skip** |
| GSAP, p5 | Overlap Motion / LGPL and bulky | Various | **skip** |

## Agent tooling: most of the MCPs are already connected

| Tool | What it unlocks | Licence, cost | Set-up | Verdict |
|---|---|---|---|---|
| Motion MCP and skill | Docs search and best-practice advice | MIT, free | Already connected (`npx motion-ai`) | **adopt** |
| [Motion+](https://motion.dev/plus) | 570+ examples, CSS springs, MotionScore audits, transition editor, Motion UI, Studio "apply to code" | Personal is a one-off $399 | A `motion-plus` server is configured but needs signing in through `/mcp` | **try** |
| [shadcn MCP](https://ui.shadcn.com/docs/mcp) and official skill | Search and install across namespaced registries | MIT, free | MCP connected. Skill: `npx skills add shadcn/ui`. `components.json` registries are empty today | **adopt** |
| [Figma MCP](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/) | Design context, `get_motion_context` (keyframes and easing), shaders (beta) | Needs a paid Full or Dev seat for usable limits (200 calls a day on Professional) | Connected in this session | **try** |
| context7 | Current library docs | MIT, free | Connected; CLAUDE.md requires it | **adopt** |
| [chrome-devtools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) | Performance traces for animation jank | Apache-2.0. Usage statistics are on by default | `npx -y chrome-devtools-mcp@latest` | **adopt** |
| Playwright MCP | Browser automation | Apache-2.0 | Our record script and the browser pane already cover it | **skip** |
| three.js DevTools MCP, Spector.js MCP | Inspect a live scene or a WebGL frame | MIT / unstated; little adoption | Community | **watch** |
| [skills.sh](https://skills.sh) (`npx skills`) | Skill installer | MIT | Free | **adopt** |
| Anthropic `frontend-design`; emilkowalski animation skills | Taste and animation critique for the "invent" side | Apache / per repo | Read each SKILL.md first | **try** |
| Community R3F and three.js skills | 3D guidance | Mixed | None cover R3F v10 or TSL | **watch** |
| React Three Fiber 9.8, drei 10, Leva | 3D in React 19; tuning panels | MIT | R3F 9 supports React up to 19.3. drei 11 alpha conflicts with React 19.3 | **adopt** |
| lygia | Shader function library | Prosperity licence: commercial use is paid after a 30-day trial | Experiments only | **try** |
| NodeToy, Shader Park, SHADERed, glslCanvas | Shader editors | Free or dormant | Use the TSL editor and Shadertoy for study | **watch** |

**Next 16 note:** `next/dynamic` with `ssr:false` only works inside client components. Turbopack is the default and has no `?raw` import, so `.glsl` files need a `turbopack.rules` entry with `type: 'text'` (added in 16.2).

## Recommended stack and the first three experiments

### Stack

- **Keep:** shadcn + Radix + Motion 14 + nuqs, with the shadcn, Motion and context7 MCPs.
- **Add first:** `@paper-design/shaders-react` (pinned), the official shadcn skill, and the chrome-devtools MCP.
- **Add when 3D starts:** three r187, R3F 9.8, drei 10, Spark 2.4 and postprocessing 6, all in isolated client files. Use Leva for tuning.
- **Trial:** UI SDK on its own route, and illos free + MCP.
- **Paid decisions for you:** Motion+ ($399 one-off), illos Pro ($49), a Figma Dev seat.

### What to decide before installing

Each item below adds dependencies or config, and none of it has been done. The UI SDK trial also needs an exception to the shadcn-first rule in CLAUDE.md.

- Which of these packages and MCPs to install.
- Whether you already own Motion+, in which case you only need to sign in to it.

### Experiments, in order

1. **Cradle switch, both ways.** Build a ui-feed-style physics switch twice. One uses UI SDK's `Switch` with `createSwitchController`; the other uses Radix Switch plus a Motion spring. Compare code size, keyboard and screen-reader behaviour, and how well an agent can drive each one through UI SDK's `createAgent`.
   *Done when both pass the same accessibility checklist and we've decided, with reasons, whether to keep UI SDK.*
2. **Splat garden on Spark.** Port splat-garden to a client R3F component. Use the JS SDF sampler with `PackedSplats`, a dyno wobble, a low-dpr pixel upscale and ColorDepth quantising.
   *Done when it holds 60fps at 100k splats in the browser pane, with a before and after screenshot.*
3. **Pixel-moon toggle with a HUD.** Replicate kaolti's material toggle with CSS material, a dot-grid icon morph on Motion springs and a Paper shader glow. Wrap it in an SVG HUD layer (reticle, leader line, readout) in the Navedux style.
   *Done when it has a showcase page and passes a chrome-devtools trace with no long frames.*

## What wasn't verified

- **X posts:** x.com returned HTTP 402. Post text, dates and media came from the fxtwitter API and local frame grabs. Replies weren't readable, so no author explanations are included.
- **eddietree:** the exact library is unknown.
- **UI SDK:**
  - Example 1 follows the documented API. The `value` type for `onValueChange` is inferred, not checked.
  - The exact signature of a `render` function wrapping a `motion.*` element wasn't checked.
  - Neither example has been compiled.
- **Not tested:**
  - Spark together with EffectComposer.
  - The covariance layout for three's `createGaussianSplatGeometry`.
  - The Figma Code Connect plan requirement (only 2024–25 forum posts found).
- **Versions** are npm "latest" on 1 Dec 2026.

**Main sources:** [ui-sdk.dev/docs](https://ui-sdk.dev/docs), [vercel-labs/ui](https://github.com/vercel-labs/ui), [Spark procedural splats](https://sparkjs.dev/docs/procedural-splats/), [Spark splat editing](https://sparkjs.dev/docs/splat-editing/), [three.js releases](https://github.com/mrdoob/three.js/releases), [R3F install](https://r3f.docs.pmnd.rs/getting-started/installation), [Paper shaders](https://github.com/paper-design/shaders), [illos licence](https://illos.dev/license), [Motion AI kit](https://motion.dev/docs/studio-install), [shadcn skills](https://ui.shadcn.com/docs/skills.md).
