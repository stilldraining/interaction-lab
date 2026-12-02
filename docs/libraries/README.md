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
| [Skecher UI](skecher-ui.md) | motion, behaviour, field, material | tried | try | 34 polished motion components; `deployment-process` is Atlas study 4. No licence stated |
| [UI SDK](ui-sdk.md) | behaviour | tried | try | Controls driven by physics or an agent (controller + change reasons + agent bridge); behaviours Radix lacks. Lab routes only |
| [ui-feed.dev](ui-feed.md) | behaviour, motion, material | tried | try | Specs for skeuomorphic controls (reference, not code to copy) |
| [canvas-ui](canvas-ui.md) | material, field, 3D | tried | try | WebGL effects over live, clickable DOM (work in current Chromium such as Brave; not in Claude's built-in browser); 3D object renderers like liquid chrome from an SVG |
| [three.js](three.md) | 3D, field | adopted | adopt | Any 3D; TSL pixel and dither passes |
| [React Three Fiber](react-three-fiber.md) | 3D | adopted | adopt | three.js as React components |
| [postprocessing](postprocessing.md) | 3D, material | adopted | adopt | Full-screen effects on R3F scenes; our sRGB posterise and dither for pixel art. Needs an opaque canvas with splats |
| [tsParticles](tsparticles.md) | field | tried | try | One-call confetti and generic ambient backgrounds; v4 has option and plugin-registration traps |
| [lygia](lygia.md) | material, field | tried | try | GLSL building blocks (fbm, voronoi, palettes, dither) for lab shader fields; inline its includes on the server. |
| [illos.dev](illos.md) | material, motion, field | tried | try | Animated spot illustrations (79 free; HUD and Shader themes fit our look). Theme them through --illos-* or they follow the OS, not our toggle |
| [Rive](rive.md) | motion, behaviour | tried | try | Designer-made `.riv` widgets driven from React by two-way data binding; needs the paid editor to make files. Serve its wasm locally |
| [troika-three-text](troika-three-text.md) | 3D | tried | watch | SDF text in 3D (via drei Text); stops Spark splats rendering, so use DOM labels with splats; fetches fonts from a CDN by default |
| [Animate UI](animate-ui.md) | motion, behaviour | tried | try | Animated drop-in Radix primitives (sliding tabs) styled like shadcn; Sliding Number lands slowly, use NumberFlow. MIT + Commons Clause |
| [Aceternity UI](aceternity-ui.md) | motion, material | tried | watch | Effect showpieces to borrow looks from; Card Stack and Multi Step Loader are timer demos, not parts. |
| [Motion+](motion-plus.md) | motion | candidate | try | Paid ($399 one-off): premium components (Ticker, Carousel, ScrambleText, FX), sections, example source. Not bought; researched from public info |
| [DesignBookmark Motion](design-bookmark-motion.md) | motion, behaviour, material | candidate | watch | A directory to find parts (wheel picker, fan cards, stacks); go to each item's source for the licence |
| [MetalForge](metal-forge.md) | material, field, 3D | candidate | watch | Paid three.js effect gallery (account needed; full set is a subscription); compare with Paper shaders |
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

### From the shadcn registry index

Candidates read from [shadcn's registry index](https://ui.shadcn.com/r/registries.json) on 2 December 2026 (licence, items and dependencies from each repo and registry; nothing installed yet). Install any of them with `npx shadcn add @<registry>/<item>`, then move the files to `components/lab-vendor/<registry>/`.

**Atlas gaps**

| Library | Registry | Layer | Verdict | Use it for |
|---|---|---|---|---|
| [shad-fx](shad-fx.md) | `@sekei` | field | try | Bayer-dithered or ASCII canvas effects; sonar pulse rings; fire and fluid and beam and bolt and rain and snow |
| [Tactile UI](tactile-ui.md) | `@tactile` | behaviour, motion, material | try | Carry-aware mechanical odometer; liquid-damped compass; pull-cord lamp |
| [Bevel](bevel.md) | `@bevel` | behaviour, material, sound | try | Skeuomorphic controls modelled on real objects (guarded switch and annunciator and motorized fader and keycap); mechanical number wheel; split-flap board |
| [Ding](ding.md) | `@ding` | motion, behaviour | try | One spring-physics toast that morphs in place instead of stacking |
| [Fluid Functionalism](fluid-functionalism.md) | `@fluid` | motion, behaviour | try | Proximity hover; spring presets; font-weight transitions |
| [microinteractions.dev](microinteractions.md) | `@microinteractions` | behaviour, motion | try | Interaction studies with demo and timing and easing and source; hold confirm; gooey radio group |
| [Kino](kino.md) | `@kino` | motion, behaviour | try | Motion-first components on UI SDK; six motion roles and a global feel setting; odometer roll |
| [uiset](uiset.md) | `@uiset` | behaviour, sound, material | try | Styled UI SDK components in plain CSS; five skins each with its own look and sound and feel; number ticker that rolls or counts or steps |
| [Hairline UI](hairline-ui.md) | `@hairline` | motion, behaviour, material | try | Every state change morphs in one dependency-free file; odometer number roll; lens bars |
| [Relic UI](relic-ui.md) | `@relic-ui` | behaviour, motion, sound | try | Physical objects with procedural WebAudio sound (geiger counter and metronome and tape reel and rotary tuner); combination-lock number input; ticket toast that tears off |
| [Cloudlet](cloudlet.md) | `@cloudlet` | motion, behaviour | try | Toaster that collapses to a pill and morphs into an Island; onboarding spotlight that morphs between targets; swatch that morphs into a colour picker |
| [Kinematic](kinematic.md) | `@kinematic` | behaviour, motion | try | One live activity surface that morphs between uploads and agents and timers and calls; a toast that becomes an island |
| [Doto UI](doto-ui.md) | `@doto-ui` | material, field, behaviour | try | Nothing OS-style dot-matrix primitives (dots and dot font and dot canvas); dot lens; hold to confirm |
| [dotmatrix](dotmatrix.md) | `@dotmatrix` | field | watch | Dot-matrix loading animations in square and circular and triangle and hex grids |
| [Soonish](soonish.md) | `@soonish` | field | try | Dot-grid loaders in plain CSS (thinking and searching and scanner and sonar and heartbeat); loaders in Server Components |
| [Benday](benday.md) | `@benday` | field | watch | Turning a logo into an animated Ben-Day dot field; a branded thinking indicator |
| [SureUI](sureui.md) | `@sureui` | behaviour | try | Hold to confirm; type to confirm; undo toast |
| [Pie Menu](pie-menu.md) | `@jpmarques` | behaviour, motion | try | Radial pie menu (press and drag and release); keyboard and ARIA menu roles |
| [Gauge UI](gauge-ui.md) | `@gauge-ui` | motion, field | try | Composable SVG gauges with arcs and zones and ticks and needles; spring-driven needles; nested and linear gauges |
| [Kinetic](kinetic.md) | `@kinetic` | behaviour, motion | try | Figma-style drag-to-scrub number field; digit roll through Calligraph |
| [Isometric](isometric.md) | `@isometric` | material, behaviour | try | Pointer-reactive isometric SVG figures (keys and rack and laptop and cube and reactor); isometric buttons and cards and switches and sliders; game-style meters and hotbars |
| [Doodle Icons](doodle-icons.md) | `@doodle-icons` | motion, material | try | Hand-drawn icons that draw themselves in and wiggle |
| [EaseOut UI](easeout.md) | `@easeout` | motion, behaviour | watch | Curved image wall; magnetic dock; spring slider |
| [Interior](interior.md) | `@interior` | behaviour, motion | try | Micro-interactions as a headless hook plus a styled example in one file; hold to confirm; live activity |

**Fields, glass and 3D**

| Library | Registry | Layer | Verdict | Use it for |
|---|---|---|---|---|
| [dotgrain](dotgrain.md) | `@dotgrain` | field, material | try | Dither and ASCII rendering that keeps real DOM text; dithered backgrounds under live content; live dither or ASCII images and video |
| [Morphiq](morphiq.md) | `@morphiq` | field, material, motion | try | Cursor-reactive ASCII field; CMYK halftone with a loupe; caustic surface |
| [shaderscn](shaderscn.md) | `@shaderscn` | material, field | try | Ready shadcn sections built on Paper shaders; dithering and halftone heroes; grain gradient cards |
| [Atelier UI](atelier-ui.md) | `@atelier` | 3D, field, motion | try | Many WebGL effects on one shared R3F canvas; fluid distortion; magnetic dot grid |
| [Crucible UI](crucible-ui.md) | `@crucible` | field, motion | try | Marching-squares contours; sonar sweep with rings; Bayer dither stipple field |
| [Hazeglow](hazeglow.md) | `@hazeglow` | material, field | try | Animated grainy and mesh gradients; dither and ASCII and halftone and pixel and glass looks on a gradient; theme-mapped gradient colours |
| [Liquid Glass Interface](liquid-glass-interface.md) | `@liquid-glass` | material, behaviour | try | A full glass control set drawn by one WebGL2 lens; slide to confirm; slider and switch whose thumbs open into lenses |
| [Liquefy UI](liquefy-ui.md) | `@liquefy-ui` | material, behaviour | try | The most complete glass control set (40 items); springy liquid slider and switch and segmented control; glass dock and toast |
| [Liquikit](liquikit.md) | `@liquikit` | material, behaviour | try | Physically based glass refraction (Snell's law displacement map); glass slider and switch and segmented control; claimed support in Chrome and Safari and Firefox |
| [threecn](threecn.md) | `@threecn` | 3D | watch | R3F scenes coloured by shadcn tokens; metaballs and Verlet cloth and refractive crystal; curl flow and strange attractor and warp tunnel and voronoi shatter |

**Sound, material styles, kit models and tools**

| Library | Registry | Layer | Verdict | Use it for |
|---|---|---|---|---|
| [Soundza SoundKit](soundza.md) | `@soundza` | sound | try | CC0 UI sounds with hit-point (syncMs) metadata; sound timed to motion; four swappable UI sound styles (soft and crisp and playful and retro) |
| [audio-ui](audio-ui.md) | `@audio-ui` | behaviour, material | watch | Accessible audio controls (knobs and faders and XY pads and meters and LEDs and LCDs); sequencers and piano rolls and spectrum analysers; a transport clock tied to steps |
| [Visant UI](visant.md) | `@visant` | sound, behaviour, material | try | Synthesised analog click sounds with zero audio files; a built-in sound mute toggle; vintage rig controls (button and knob and meter and soundboard pad) |
| [Starseam](starseam.md) | `@starseam` | material | watch | Riveted plates on lacquer; seams and lames and stat bands; CJK typography |
| [mangacn](mangacn.md) | `@mangacn` | material, motion | try | The shadcn set redrawn in ink and screentone; speech bubbles and panels and speed lines and SFX lettering; 12fps stepped motion |
| [frame12](frame12.md) | `@frame12` | material, motion | try | 12fps on-twos stepped motion hooks; ink-framed comic panels; screentone charts |
| [Plop UI](plop-ui.md) | `@plopui` | material, sound | watch | Hand-drawn sticker buttons and washi-tape tags; marker font; soft plop sounds and haptics (off by default) |
| [Ephemera](ephemera.md) | `@ephemera` | material, motion | try | Paper and stationery material; receipts and tickets and boarding passes and polaroids; rubber stamps and wax seals and envelopes |
| [Creative UI](creative-ui.md) | `@creative-ui` | material, motion | watch | Art-directed 3D carousels; tear and scratch reveals; halftone and duotone image effects and grain overlay |
| [AI Canvas](aicanvas.md) | `@aicanvas` | behaviour, motion | watch | Per-component remix prompts for AI builders; a read-only MCP with install and props and audit tools; blind-pull and glass toggles |
| [registry.directory](registry-directory.md) | `@registrydirectory` | tool | try | Item-level keyword search across 142 registries from one static file; a markdown view of any item |
| [Shoogle](shoogle.md) | `@shoogle` | tool | try | Searching items across registries from the shadcn CLI; ready install arguments in results; an MCP server for agents |
| [Mozaika](mozaika.md) | `@mozaika` | material | watch | Measured colour and type and radius tokens from live product UIs; a reference for turning a replica into tokens |

**Big general kits**

| Library | Registry | Layer | Verdict | Use it for |
|---|---|---|---|---|
| [Magic UI](magic-ui.md) | `@magicui` | motion, material, field | try | Landing-page polish; glyph-matrix dot display; dither |
| [React Bits](react-bits.md) | `@react-bits` | field, material, motion, 3D, sound | try | WebGL and canvas backgrounds; contour lines and pulse rings; dot grids |
| [Motion Primitives](motion-primitives.md) | `@motion-primitives` | motion | watch | Small clean Motion building blocks; sliding and animated numbers; text roll and morph and scramble |
| [Cult UI](cult-ui.md) | `@cult-ui` | material, field, motion | try | Lens blur and edge blur; distorted and fluted glass; Paper-shader heroes (dithering, liquid metal, heatmap) |
| [Skiper UI](skiper-ui.md) | `@skiper-ui` | motion | watch | Scroll-driven editorial effects; progressive blur; 3D perspective text |
| [Fancy Components](fancy-components.md) | `@fancy` | motion, behaviour | try | Matter-js physics with draggable bodies; cursor-reactive variable-font text; pixel and image trails |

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
| Depth-of-field blur | material | CSS filter by distance | Cult UI `shader-lens-blur` and `edge-blur`; Magic UI `progressive-blur`; Crucible `haze`; React Bits `GradualBlur`; Morphiq `depth-of-field` (Pro) |
| Contours and pulse rings | field | **Built:** textmode.js material shader ([lab](textmode-js.md#what-we-made-with-it)); vector contours with d3-contour ([lab](d3.md#what-we-made-with-it)) | in 3D, a Spark dyno pulse ring ([lab](spark.md#what-we-made-with-it)) ; registry candidates: Crucible `contour` and `sonar`, React Bits `Topography` and `MagicRings`, shad-fx `shad-fx-rings`, Soonish `sonar` |
| Rolling digits (odometer) | motion | NumberFlow (built, [lab](number-flow.md#what-we-made-with-it)) | Tactile UI `odometer` (true carry); Hairline `number-roll`; Kino `roll`; Bevel `number-wheel`; Kinetic `scrub-number-field`; React Bits `Counter` |
| LED dot matrix | field | cobe dot globe (built, [lab](cobe.md#what-we-made-with-it)) | Doto UI `dots` and `dotfont` (Nothing OS style); Magic UI `glyph-matrix`; Cult UI `lightboard`; Soonish and dotmatrix loaders; React Bits `DotGrid` |
| Rotational motion blur | field | Motion's HTML-in-canvas guide | Motion+; cheap fallback: velocity-scaled CSS blur, as in Skecher `3d-wheel-carousel` |
| Generative shader fields | field | **Built:** lygia fbm, voronoi and Bayer dither on `ShaderMount`, with a pointer lens ([lab](lygia.md#what-we-made-with-it)); also Paper shaders (`Dithering` fits study 6 green; `Voronoi` roughly fits violet) | own GLSL on `ShaderMount` (lattice walkers); three.js TSL ; registry candidates: React Bits (Silk, LiquidChrome, Ferrofluid), Crucible OGL backgrounds, shaderscn, dotgrain, Hazeglow |
| Feedback sounds (tap, tick, confirm) | sound | **Built (lab):** soundcn on an opt-in settings card ([lab](soundcn.md#what-we-made-with-it)); a tick per detent and a confirm when the wheel settles ([Kokonut lab](kokonut-ui.md#what-we-made-with-it)) | a tick per step on a stepper, timed to the motion ; Soundza (hit-point `syncMs` for timing to motion), Bevel `feedback` and Visant `sfx-bus` (synthesised), Relic UI objects |

## Installing from shadcn registries

The shadcn CLI writes into `components/ui/`, `hooks/` and `lib/` by default. After each install, move the files to `components/lab-vendor/<registry>/` and rewrite their `@/` imports. The folder records provenance: it shows at a glance which code came from which registry. (We publish MP4 recordings, not code, so licences never rule a library out; the `licence` field is a plain fact.) Vendored files stay as installed, apart from a one-line, rule-specific `eslint-disable` at the top when they break our React Compiler rules. Dry-run before any install (`npx shadcn add <item> --dry-run`), because some items add CSS variables to `globals.css` (SmoothUI's tokens) or unused packages (Aceternity's `@tabler/icons-react`).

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
