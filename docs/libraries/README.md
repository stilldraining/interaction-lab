# Library catalogue

*Kept by the Libraries thread. Read this before building anything; see the "Library catalogue" rule in CLAUDE.md.*

Every library we've looked at, what it can really do, what we made with it, and when to use it. Entries marked **candidate** are seeded from the [research brief](../research/alive-ui-toolkit.md) or the user's Resources library and haven't been tried yet: treat their claims as unverified. **Tried** and **adopted** entries say what actually happened.

**Status:** candidate (not tried) · tried (built something with it) · adopted (in the project's stack) · rejected.
**Verdict:** adopt · try · watch · skip. A candidate's verdict is the brief's; it changes once the library is tried.

## Index

| Library | Layer | Status | Verdict | Use it for |
|---|---|---|---|---|
| [shadcn/ui](shadcn-ui.md) | behaviour, material | adopted | adopt | Every standard control; the registry format other kits install through |
| [Radix UI](radix-ui.md) | behaviour | adopted | adopt | Accessible behaviour under shadcn |
| [Motion](motion.md) | motion | adopted | adopt | All DOM and SVG motion: springs, layout, drag |
| [nuqs](nuqs.md) | behaviour | adopted | adopt | URL state for variants and presets |
| [Dots UI (dots-swarm)](dots-swarm.md) | behaviour, field | adopted | watch | Only when a reference uses it; its particle handoff is fixed |
| [Paper shaders](paper-shaders.md) | material, field | adopted | adopt | 30 stock shaders (gradients, dither, rings, glow), and running our own GLSL with no WebGL setup |
| [textmode.js](textmode-js.md) | field | tried | adopt | Animated glyph and ASCII fields on WebGL2; per-cell GPU logic with material shaders |
| [d3 modules](d3.md) | field | adopted | adopt | Maths only: live vector contours (2.3 ms/frame) and Voronoi scatter; you draw |
| [drei](drei.md) | 3D, material | adopted | adopt | R3F helpers; refractive glass that sees Spark splats, procedural environment lighting |
| [Leva](leva.md) | behaviour | adopted | adopt | Live tuning panels in lab experiments; remove from showcases |
| [NumberFlow](number-flow.md) | motion | adopted | adopt | Rolling-digit readouts with Intl formats, wrap (digits max) and direction (trend) |
| [flubber](flubber.md) | motion | adopted | adopt | Morphs between unrelated SVG shapes, split and merge; drive with a Motion value. Motion alone jumps or warps |
| [three.quarks](three-quarks.md) | field, 3D | adopted | adopt | VFX bursts and ambient particles inside R3F scenes; works with Spark splats and post passes |
| [cobe](cobe.md) | field | adopted | adopt | Dot-matrix globe with markers, animated arcs and a flatten-to-map morph; 0.1 ms/frame |
| [visx](visx.md) | field | adopted | adopt | Charts styled entirely our way: areas, lines, axes, crosshairs as React SVG |
| [affectUI](affect-ui.md) | behaviour, motion | adopted | adopt | Dismiss stack (Notification Stack) and agent UI; one self-contained file each, follows our .dark class, themed via --aui-*; a model agent-ready registry |
| [soundcn](soundcn.md) | sound | adopted | adopt | CC0 UI sounds (1–5 KB each) installed as source, with a Web Audio `useSound` hook; keep sound opt-in; avoid its Blizzard set |
| [Departure Mono](departure-mono.md) | material | adopted | adopt | Pixel monospace font (OFL) for HUD, ASCII and block-character pieces; crisp at multiples of 11px; no ● ○ |
| [Kokonut UI](kokonut-ui.md) | behaviour, motion, material | adopted | adopt | Physical-feeling controls (MIT): wheel picker (lens roller), detent dial, split-flap board, pull cord, slide to confirm |
| [SmoothUI](smoothui.md) | motion, behaviour, material, field | adopted | adopt | 278 MIT parts: Time Machine depth stack with focus pull, swipe deck, stepper, holographic foil, WebGL shader transitions |
| [Spark](spark.md) | 3D, field | adopted | adopt | Gaussian splat scenes, procedural splats, per-frame dyno effects; works in R3F + Next/Turbopack |
| [Skecher UI](skecher-ui.md) | motion, behaviour, field, material | tried | try | 34 polished motion components; `deployment-process` is Atlas study 4. No licence yet: lab routes only |
| [UI SDK](ui-sdk.md) | behaviour | tried | try | Controls driven by physics or an agent (controller + change reasons + agent bridge); behaviours Radix lacks. Lab routes only |
| [ui-feed.dev](ui-feed.md) | behaviour, motion, material | tried | try | Specs for skeuomorphic controls (reference, not code to copy) |
| [canvas-ui](canvas-ui.md) | material, field, 3D | tried | try | WebGL effects over live, clickable DOM (work in current Chromium such as Brave; not in Claude's built-in browser); 3D object renderers like liquid chrome from an SVG |
| [three.js](three.md) | 3D, field | adopted | adopt | Any 3D; TSL pixel and dither passes |
| [React Three Fiber](react-three-fiber.md) | 3D | adopted | adopt | three.js as React components |
| [postprocessing](postprocessing.md) | 3D, material | adopted | adopt | Full-screen effects on R3F scenes; our sRGB posterise and dither for pixel art. Needs an opaque canvas with splats |
| [tsParticles](tsparticles.md) | field | tried | try | One-call confetti and generic ambient backgrounds; v4 has option and plugin-registration traps |
| [lygia](lygia.md) | material, field | tried | try | GLSL building blocks (fbm, voronoi, palettes, dither) for lab shader fields; inline its includes on the server. Prosperity licence: not for commercial work unpaid |
| [illos.dev](illos.md) | material, motion, field | tried | try | Animated spot illustrations (79 free; HUD and Shader themes fit our look). Theme them through --illos-* or they follow the OS, not our toggle |
| [Rive](rive.md) | motion, behaviour | tried | try | Designer-made `.riv` widgets driven from React by two-way data binding; needs the paid editor to make files. Serve its wasm locally |
| [troika-three-text](troika-three-text.md) | 3D | tried | watch | SDF text in 3D (via drei Text); stops Spark splats rendering, so use DOM labels with splats; fetches fonts from a CDN by default |
| [Animate UI](animate-ui.md) | motion, behaviour | tried | try | Animated drop-in Radix primitives (sliding tabs) styled like shadcn; Sliding Number lands slowly, use NumberFlow. MIT + Commons Clause |
| [Aceternity UI](aceternity-ui.md) | motion, material | tried | watch | Effect showpieces to borrow looks from; Card Stack and Multi Step Loader are timer demos, not parts. Licence bars a published kit |
| [Motion+](motion-plus.md) | motion | candidate | try | Paid ($399 one-off): premium components (Ticker, Carousel, ScrambleText, FX), sections, example source. Not bought; researched from public info |
| [DesignBookmark Motion](design-bookmark-motion.md) | motion, behaviour, material | candidate | watch | A directory to find parts (wheel picker, fan cards, stacks); go to each item's source for the licence |
| [MetalForge](metal-forge.md) | material, field, 3D | candidate | watch | Paid three.js effect gallery; source can't be shared, so look reference only next to Paper shaders |
| [Interfaces DS](interfaces-ds.md) | behaviour | candidate | watch | Agent-first design system; waitlist only for now |
| [PixiJS](pixi.md) | field | candidate | watch | 2D fields too big for canvas 2D |
| [Spark Radix](spark-radix.md) | 3D | candidate | watch | WebGPU splats, later |
| [ShaderGradient](shadergradient.md) | material | candidate | watch | Covered by Paper shaders |
| [Unicorn Studio](unicorn-studio.md) | material, field | candidate | watch | Reference looks only; authored outside code |
| [Liquid-glass React libraries](liquid-glass-libraries.md) | material | candidate | watch | Apple-style glass; Chromium-only |
| [PlayCanvas and SuperSplat](playcanvas.md) | 3D | candidate | skip | SuperSplat as a scan editor; not the engine |
| [GaussianSplats3D, luma-web, gsplat.js](gaussian-splats-3d.md) | 3D | rejected | skip | Nothing; use Spark |
| [Theatre.js](theatre-js.md) | motion | rejected | skip | Nothing; stale |
| [GSAP](gsap.md) | motion | rejected | skip | Nothing; Motion covers it |
| [p5.js](p5.md) | field | rejected | skip | Nothing; canvas 2D covers it |

Agent tooling (MCPs, skills, the Figma and chrome-devtools servers) isn't catalogued here; see the brief's "Agent tooling" section.

## Authoring tools and references

Apps and reference sites, not code libraries, so they get a line here rather than an entry. Checked from their public pages on 2 December 2026; none tried. [Rive](rive.md) and [Unicorn Studio](unicorn-studio.md) have entries.

| Tool | What it gives the web | Free plan for production? | Price |
|---|---|---|---|
| Spline | 3D scenes: embed, or `@splinetool/runtime` (WebGPU/WebGL) | No: free web exports are watermarked; code export needs Pro | Hobby $12–15, Pro $25–30, Max $60–70 per seat a month |
| Jitter | Video, GIF and Lottie exports (play Lottie with a separate player) | Free exports are 720p and appear watermarked | Paid tiers per editor; prices didn't load |
| Lottie Creator (LottieFiles) | Lottie JSON and dotLottie (with state machines), GIF, video | Free plan has export limits (the page is inconsistent) | Not read |
| Lottielab | GIF and MP4 free; Lottie export and CDN hosting on Pro | No Lottie export on the free plan | Pro per editor; price didn't load |
| [Codrops](https://tympanus.net/codrops/) | Tutorials on experimental effects: technique reference, not a library | n/a | Free (the site refused our fetch; read it in a browser) |
| [Motion Zajno](https://motion.zajno.com/) | Motion vocabulary: easing, offset and delay, fade, transform and morph, masking, dimension, parallax, zoom | n/a | Free; all rights reserved |

## Lookup by part

The [Interaction Atlas](../studies/interaction-atlas.md) parts that aren't built yet, and where to look first. Updated as libraries are tried.

| Part | Layer | Look at first | Then |
|---|---|---|---|
| Step sequence with live status | behaviour | **Built:** SmoothUI Animated Stepper driven by async work ([lab](smoothui.md#what-we-made-with-it)); Skecher `deployment-process` | affectUI Stepper Form / Progress Tracker; a small hook; UI SDK. Aceternity Multi Step Loader is timer-driven, so look only |
| Dismiss or accept stack | behaviour | **Built:** affectUI Notification Stack, themed with our tokens ([lab](affect-ui.md#what-we-made-with-it)); swipe to accept or dismiss: SmoothUI Card Swipe Deck ([lab](smoothui.md#what-we-made-with-it)) | affectUI Toaster or sonner; accept: affectUI Approval Gates (Pro); Motion |
| Drag to rotate, with inertia and snap | behaviour | **Built:** pointer angle + Motion spring to a projected, snapped target ([lab](number-flow.md#what-we-made-with-it)) | Skecher `3d-wheel-carousel`; UI SDK `bindDrag` |
| Lens roller (picker wheel) | motion | **Built:** Kokonut UI Wheel Picker ([lab](kokonut-ui.md#what-we-made-with-it)); or Motion + clip-path | Skecher `3d-wheel-carousel` for the drag and depth blur; Kokonut wheel picker (via DesignBookmark) as a reference |
| Depth stack with focus pull | motion | **Built:** SmoothUI Time Machine Stack, blur behind the front panel ([lab](smoothui.md#what-we-made-with-it)); Skecher `deployment-process` (deck), `morph-stack` | Motion. Aceternity Card Stack is timer-only with no focus pull, so look only |
| Completed steps stack up | motion | Skecher `deployment-process` | Motion layout |
| Iridescent shockwave wipe | material | **Built:** Paper shaders `ShaderMount` + own GLSL ([lab](paper-shaders.md#what-we-made-with-it)) | |
| Depth-of-field blur | material | CSS filter by distance | |
| Contours and pulse rings | field | **Built:** textmode.js material shader ([lab](textmode-js.md#what-we-made-with-it)); vector contours with d3-contour ([lab](d3.md#what-we-made-with-it)) | in 3D, a Spark dyno pulse ring ([lab](spark.md#what-we-made-with-it)) |
| Rotational motion blur | field | Motion's HTML-in-canvas guide | Motion+; cheap fallback: velocity-scaled CSS blur, as in Skecher `3d-wheel-carousel` |
| Generative shader fields | field | **Built (lab only):** lygia fbm, voronoi and Bayer dither on `ShaderMount`, with a pointer lens ([lab](lygia.md#what-we-made-with-it)); for shipping, Paper shaders (`Dithering` fits study 6 green; `Voronoi` roughly fits violet) | own GLSL on `ShaderMount` (lattice walkers); three.js TSL |
| Feedback sounds (tap, tick, confirm) | sound | **Built (lab):** soundcn on an opt-in settings card ([lab](soundcn.md#what-we-made-with-it)); a tick per detent and a confirm when the wheel settles ([Kokonut lab](kokonut-ui.md#what-we-made-with-it)) | a tick per step on a stepper, timed to the motion |

## Installing from shadcn registries

Registry installs are lab code, not kit code. The shadcn CLI writes into `components/ui/`, `hooks/` and `lib/` by default. After each install, move the files to `components/lab-vendor/<registry>/` and rewrite their `@/` imports, so the kit lift can't take code whose licence limits redistribution (Aceternity, Animate UI) by accident. Vendored files stay as installed, apart from a one-line, rule-specific `eslint-disable` at the top when they break our React Compiler rules. Check the licence before any install, and dry-run first (`npx shadcn add <item> --dry-run`), because some items add CSS variables to `globals.css` (SmoothUI's tokens) or unused packages (Aceternity's `@tabler/icons-react`).

## How an entry is written

One file per library, `<library>.md`. The front matter uses the same fields in the same order every time, so entries can become database rows later. Lists are inline (`[a, b]`); unknown values are `null`.

```yaml
---
name:        # display name
url:         # homepage or docs
repo:        # source repo, or null
licence:
cost:        # free, or the price
layers: []   # behaviour / motion / material / field / 3D / sound
install:     # exact, pinned command
status:      # candidate / tried / adopted / rejected
verdict:     # adopt / try / watch / skip
good_for: [] # short list
matches: []  # Atlas parts or references it can produce
tried_on:    # YYYY-MM-DD, or null
example:     # path to what we built, or null
---
```

The body has four sections: **What it is** (with the author credited), **What it can do, and what it can't**, **What we made with it** (path and a short "how"), and **When to reach for it** (versus alternatives).

Experiments live on their own route at `app/lab/<library>/`. When you learn something about a library while using it, add it to that library's entry and keep this index current.
