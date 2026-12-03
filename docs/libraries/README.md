# Library catalogue

*Kept by the Libraries thread.*

Every library we've looked at: what it can do, what we made with it, when to reach for it, and **how to recognise it by eye**. The inbox matches references against the "How to recognise it" sections to write a recipe (see [the reference library](../references/README.md)).

- **Candidate** entries haven't been tried. Treat their claims as unverified; their "How to recognise it" describes the library's own demos and says so.
- **Tried** and **adopted** entries say what actually happened, and their "How to recognise it" points to our own frames (the lab routes under `app/lab/`, at http://localhost:3010/lab/... when the Libraries dev server runs, and the pieces' `showcase/` pages).
- **Licence is a plain fact** in each entry, never a reason to rule a library out: we publish recordings, not code.

**Status:** candidate (not tried) · tried (built something with it) · adopted (in the project's stack) · rejected.
**Verdict:** adopt (in the stack) · try (on the ranked [shortlist](#try-next), about 15) · idea bank (we know what it's good for; reach for it when a reference matches, no trial planned) · watch · skip.

## By need

Start here. For each need: the pick we've proven, a runner-up, what to avoid, and what we haven't tried yet. The inbox shortlists from this table, and Libraries keeps it current after every comparison. **"Comparison pending"** means a side-by-side against a reference is under way; until it's done, the pick is our best evidence, not a won comparison.

| Need | Proven pick | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|
| Interface motion (springs, layout, drag) | [Motion](motion.md) | — | [GSAP](gsap.md) (rejected: Motion covers it) | — |
| Hold to confirm | None proven. Write it with [Motion](motion.md) (a progress value while pressed) | [Kokonut UI](kokonut-ui.md) slide to confirm (a slide, not a hold) | — | **#10** [Silicon UI](silicon-ui.md); [Doto UI](doto-ui.md) and [litt.md](litt.md) hold-confirm (in the lab, not compared) |
| Split-flap board | [Kokonut UI](kokonut-ui.md) Split-Flap Text, set in [Departure Mono](departure-mono.md) | [Bevel](bevel.md) split-flap; [Motiq](motiq.md) split-flap (no dependencies) | — | [Hyperblur](hyperblur.md) split-flap boards |
| Rolling digits and odometers | [NumberFlow](number-flow.md) for readouts; [Tactile UI](tactile-ui.md) odometer when it must look mechanical (carry-aware) | [Bevel](bevel.md) number wheel | [Animate UI](animate-ui.md) Sliding Number (lands slowly) | About 25 registry odometers; none compared yet |
| Wheel picker or dial | [Kokonut UI](kokonut-ui.md) wheel picker (lens roller) and detent dial | [Tactile UI](tactile-ui.md) compass; [Motion](motion.md) inertia-and-snap dial (`/lab/motion-extras`) | — | — |
| Glass | Layered CSS (our custom technique) for rims and panels; [drei](drei.md) `MeshTransmissionMaterial` in 3D | [Kokonut UI](kokonut-ui.md) liquid glass card | [Liquid Charts](liquid-charts.md) glass (hangs the Claude app on Windows); [canvas-ui](canvas-ui.md) live-DOM glass in the in-app browser (needs Chrome 157) | **#3** [LiquiKit](liquikit.md); [Liquid-glass libraries](liquid-glass-libraries.md), [Liquefy UI](liquefy-ui.md) |
| Dot, dither or pixel field | [Canvas 2D dot field](custom-canvas-dot-field.md) (our own; the green terrain), **strong (won comparison)**, [dot fields](comparisons/dot-fields.md) | [dotgrain](dotgrain.md) (tied by eye, but 12 layers and an image per frame; borrow its blue-noise edge); dots-engine (closest flash curve; bakes ahead, ~10 s block) | [Crucible UI](crucible-ui.md) stipple and [Componentry](componentry.md) for round-dot maps (square blocks, no map input) | — |
| Halftone or print texture | [Paper shaders](paper-shaders.md) halftone dots and CMYK | [ns-ui](ns-ui.md) chart-bar-halftone (data as ink density) | — | [dotgrain](dotgrain.md) |
| Dot-matrix display or loader | DOM dots (our custom technique: Halogen Timer) | [Doto UI](doto-ui.md) dots and dot font; [ns-ui](ns-ui.md) meter-matrix-scan | — | **#9** [AtomLoader](atomloader.md); [dotmatrix](dotmatrix.md), [Soonish](soonish.md), [Benday](benday.md), [Shadcn Loaders](shadcn-loaders.md) |
| Glyph or ASCII field | Geometric marks (squares, brackets, hatching): [Canvas 2D glyph field](custom-canvas-glyph-field.md) (our own), **strong (won comparison)**, [glyph fields](comparisons/glyph-fields.md). Real characters (ASCII, code rain): [textmode.js](textmode-js.md) | [textmode.js](textmode-js.md) for geometric marks too, with a font whose glyphs are exactly those shapes | [Yi UI](yiui.md) glyph-field (random scatter); [dotgrain](dotgrain.md) for per-cell flicker; [ns-ui](ns-ui.md) for anything but its ASCII ramp; textmode's bundled font for non-ASCII glyphs; CFF `.otf` fonts in textmode (convert to TTF) | [Morphiq](morphiq.md) (needs GSAP; ruled out at screening) |
| Toast or card stack | [Card stack written with Motion](custom-motion-card-stack.md) (our own; Making's task-toast stack), **strong (won comparison)** for the Skip fall, [toast stacks](comparisons/toast-stacks.md); rest and hover not compared | [affectUI](affect-ui.md) Notification Stack (closest kit; fixed 320 ms exit) | Kits whose exit is fixed when the reference's isn't theirs: [SmoothUI](smoothui.md) Time Machine, [easeUI](easeui.md), [@abushaidislam](abushaidislam.md); [Aceternity UI](aceternity-ui.md) Card Stack (a timer demo) | [Ding](ding.md), [Kinematic](kinematic.md), [Cloudlet](cloudlet.md) (single morphing toasts; ruled out at screening) |
| Shader background or fill | [Paper shaders](paper-shaders.md) (stock, or our own GLSL on `ShaderMount`) | [Crucible UI](crucible-ui.md) OGL backgrounds; [lygia](lygia.md) as GLSL building blocks | [ShaderGradient](shadergradient.md) (covered by Paper); [Unicorn Studio](unicorn-studio.md) (authored outside code) | **#8** [Hazeglow](hazeglow.md) |
| Ring, sweep or reveal | [Paper shaders](paper-shaders.md) `ShaderMount` with our own GLSL, driven by one Motion value (the task-toast ring) | [Crucible UI](crucible-ui.md) sonar sweep | Paper's stock `SmokeRing` when the ring must sit on a DOM edge | — |
| Contours and topography | [d3](d3.md) contours | [Crucible UI](crucible-ui.md) marching squares | — | [Motiq](motiq.md) luminous-topography (looked at only) |
| Particles | [three.quarks](three-quarks.md) in 3D; our own Canvas 2D in 2D (Particle Toggle) | [tsParticles](tsparticles.md) for one-call confetti | tsParticles v4's option and plugin traps for anything bespoke | — |
| Physics | [UI SDK](ui-sdk.md) controller, for controls driven by physics (we wrote the physics) | — | [p5.js](p5.md) (rejected) | **#4** [Fancy Components](fancy-components.md) gravity; [React Bits](react-bits.md) |
| 3D scene | [React Three Fiber](react-three-fiber.md) with [drei](drei.md) | [three.js](three.md) directly | [Theatre.js](theatre-js.md) (rejected); [troika-three-text](troika-three-text.md) next to splats | — |
| Gaussian splats | [Spark](spark.md) | — | [GaussianSplats3D, luma-web, gsplat.js](gaussian-splats-3d.md) | [Spark Radix](spark-radix.md) (WebGPU) |
| Dot globe or map | [cobe](cobe.md) | — | — | **#11** [Terrae](terrae.md) |
| Shape morph | [flubber](flubber.md) driven by a Motion value | [Motion](motion.md) path tween when the path commands match | Motion's `d` tween between unrelated shapes (jumps or warps) | — |
| Hardware controls and instrument panels | [Bevel](bevel.md) and [Tactile UI](tactile-ui.md) | [litt.md](litt.md) (fader, step sequencer, spring editor); [audiocn](audiocn.md) (LCD, knob, meters) | [PluginUI](pluginui.md) (needs the 62 MB maruaudio toolchain) | **#7** [Relic UI](relic-ui.md); [Visant](visant.md) |
| UI sound | [Soundza](soundza.md) (hit-point timing with `syncMs`) | [soundcn](soundcn.md) | soundcn's Blizzard set | — |
| Sound-reactive visual | [audiocn](audiocn.md) electric waveform on its demo signal (no microphone needed) | — | — | **#6** [ElevenLabs UI](elevenlabs-ui.md) orb and bar visualizer |
| Charts | [visx](visx.md) (styled our way) | [Liquid Charts](liquid-charts.md) flat; [ns-ui](ns-ui.md) halftone bars | [Liquid Charts](liquid-charts.md) glass in the in-app browser or Windows Chrome | — |
| Video (MP4 compositions) | None tried | — | — | **#1** [remocn](remocn.md); **#14** [remotionui](remotionui.md); **#15** [Eased](eased.md) demo cursor; [Soundza](soundza.md)'s Remotion component |
| Fluid, cursor and distortion effects | None proven | — | — | **#2** [Fancy UI](fancy-ui.md) fluid cursor and datamosh; [Unlumen UI](unlumen-ui.md) pixel fluid; [CrafterUI](crafterui.md) mercury metaballs |
| Self-drawing line art (plotter style) | None proven | — | — | **#5** [ScrollFX](scrollfx.md); [remotionui](remotionui.md) `pen-plot` |
| Kinetic type | [Motion](motion.md) (blur text swaps, slot rolls) | — | — | **#12** [0nlyType](0nlytype.md) text wakes and calligrams; [Corsair UI](corsair-ui.md) scramble and dissolve |
| Morphing surface (an island, a panel that grows from its trigger) | [Motion](motion.md) layout and width morphs | — | — | **#13** [Hairline UI](hairline-ui.md); [Kinematic](kinematic.md), [Cloudlet](cloudlet.md), [Rhoe UI](rhoe-ui.md) |

## Try next

The ranked shortlist: the only entries with the verdict "try". Each fills a row of the By need table that has no proven pick, or one where a library might beat our own code. Ranked by how much it would add to an MP4 piece. Every other untried library is "idea bank" (reach for it when a reference matches) or "skip". Take the next trial from the top, and run it as a comparison when a reference exists.

| # | Library | Need | What the trial should answer |
|---|---|---|---|
| 1 | [remocn](remocn.md) | Video (MP4 compositions) | Can a lab piece go straight to MP4 through Remotion, with no screen recording, and do its shader and kinetic-text items hold up frame by frame? |
| 2 | [Fancy UI](fancy-ui.md) | Fluid, cursor and distortion effects | Do `fluid-cursor` and `datamosh-transition` look as good running as in its demos? Probe them headless first (`npm run probe:gl`). |
| 3 | [LiquiKit](liquikit.md) | Glass | Does its Snell's-law refraction beat our layered-CSS rims frame by frame, and does it really work in Chrome on Windows? |
| 4 | [Fancy Components](fancy-components.md) | Physics | Is its matter-js `gravity` item good enough for draggable bodies in a piece, against writing the physics ourselves? |
| 5 | [ScrollFX](scrollfx.md) | Self-drawing line art | Do its plotter-style drawings (flow fields, harmonographs, contours) make a generative piece on their own? |
| 6 | [ElevenLabs UI](elevenlabs-ui.md) | Sound-reactive visual | Do `orb` and `bar-visualizer` react well to a looping audio file with no microphone, against audiocn's waveform? |
| 7 | [Relic UI](relic-ui.md) | Hardware controls and instrument panels | Is its procedural WebAudio sound convincing enough to use instead of sound files? |
| 8 | [Hazeglow](hazeglow.md) | Shader background or fill | Do its grain and dither-on-gradient looks give anything Paper shaders don't? |
| 9 | [AtomLoader](atomloader.md) | Dot-matrix display or loader | Do its CSS loaders match our DOM dots (Halogen Timer) closely enough to save writing patterns? |
| 10 | [Silicon UI](silicon-ui.md) | Hold to confirm | Does its hold-to-confirm (and `confirm-morph`) feel right, against one written with Motion? |
| 11 | [Terrae](terrae.md) | Dot globe or map | Do its arc and weather effects over MapLibre (no token) work for a map piece next to cobe? |
| 12 | [0nlyType](0nlytype.md) | Kinetic type | Do its text wakes and calligrams work as interactions, not just demos? |
| 13 | [Hairline UI](hairline-ui.md) | Morphing surface | Do its single-file morphs hold up against Motion layout animations we'd write? |
| 14 | [remotionui](remotionui.md) | Video (MP4 compositions) | Run with remocn's trial: are its frame-exact backgrounds and motion maths worth adding on top? |
| 15 | [Eased](eased.md) | Video (MP4 compositions) | Does `demo-cursor` script a believable pointer for recorded pieces? |

## Index

| Library | Layer | Status | Verdict | Use it for |
|---|---|---|---|---|
| [shadcn/ui](shadcn-ui.md) | behaviour, material | adopted | adopt | Every standard control; the registry format other kits install through |
| [Radix UI](radix-ui.md) | behaviour | adopted | adopt | Accessible behaviour under shadcn |
| [Motion](motion.md) | motion | adopted | adopt | All DOM and SVG motion: springs, layout, drag |
| [Canvas 2D dot field](custom-canvas-dot-field.md) (our own) | field | adopted | adopt | Dot maps with several tones and sizes, twinkles and sweeps; won the dot-field comparison |
| [Canvas 2D glyph field](custom-canvas-glyph-field.md) (our own) | field | tried | adopt | Glyph fields of geometric marks; won the glyph-field comparison |
| [Card stack written with Motion](custom-motion-card-stack.md) (our own) | motion, behaviour | adopted | adopt | Card and toast stacks whose exit is particular to a reference; won the toast-stack comparison (the Skip fall) |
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
| [Geist and Geist Mono](geist.md) | material | adopted | adopt | Vercel's sans and mono (OFL) via Fontsource, so exported pieces carry the face; the task-toast stack |
| [Departure Mono](departure-mono.md) | material | adopted | adopt | Pixel monospace font (OFL) for HUD, ASCII and block-character pieces; crisp at multiples of 11px; no ● ○ |
| [Kokonut UI](kokonut-ui.md) | behaviour, motion, material | adopted | adopt | Physical-feeling controls (MIT): wheel picker (lens roller), detent dial, split-flap board, pull cord, slide to confirm |
| [SmoothUI](smoothui.md) | motion, behaviour, material, field | adopted | adopt | 278 MIT parts: Time Machine depth stack with focus pull, swipe deck, stepper, holographic foil, WebGL shader transitions |
| [Spark](spark.md) | 3D, field | adopted | adopt | Gaussian splat scenes, procedural splats, per-frame dyno effects; works in R3F + Next/Turbopack |
| [Skecher UI](skecher-ui.md) | motion, behaviour, field, material | tried | idea bank | 34 polished motion components; `deployment-process` is a deployment told as a deck. No licence stated |
| [UI SDK](ui-sdk.md) | behaviour | tried | idea bank | Controls driven by physics or an agent (controller + change reasons + agent bridge); behaviours Radix lacks. Lab routes only |
| [ui-feed.dev](ui-feed.md) | behaviour, motion, material | tried | idea bank | Specs for skeuomorphic controls (reference, not code to copy) |
| [canvas-ui](canvas-ui.md) | material, field, 3D | tried | idea bank | WebGL effects over live, clickable DOM (work in current Chromium such as Brave; not in Claude's built-in browser); 3D object renderers like liquid chrome from an SVG |
| [three.js](three.md) | 3D, field | adopted | adopt | Any 3D; TSL pixel and dither passes |
| [React Three Fiber](react-three-fiber.md) | 3D | adopted | adopt | three.js as React components |
| [postprocessing](postprocessing.md) | 3D, material | adopted | adopt | Full-screen effects on R3F scenes; our sRGB posterise and dither for pixel art. Needs an opaque canvas with splats |
| [tsParticles](tsparticles.md) | field | tried | idea bank | One-call confetti and generic ambient backgrounds; v4 has option and plugin-registration traps |
| [lygia](lygia.md) | material, field | tried | idea bank | GLSL building blocks (fbm, voronoi, palettes, dither) for lab shader fields; inline its includes on the server. |
| [illos.dev](illos.md) | material, motion, field | tried | idea bank | Animated spot illustrations (79 free; HUD and Shader themes fit our look). Theme them through --illos-* or they follow the OS, not our toggle |
| [Rive](rive.md) | motion, behaviour | tried | idea bank | Designer-made `.riv` widgets driven from React by two-way data binding; needs the paid editor to make files. Serve its wasm locally |
| [troika-three-text](troika-three-text.md) | 3D | tried | watch | SDF text in 3D (via drei Text); stops Spark splats rendering, so use DOM labels with splats; fetches fonts from a CDN by default |
| [Animate UI](animate-ui.md) | motion, behaviour | tried | skip | Animated drop-in Radix primitives (sliding tabs) styled like shadcn; Sliding Number lands slowly, use NumberFlow. MIT + Commons Clause |
| [Aceternity UI](aceternity-ui.md) | motion, material | tried | watch | Effect showpieces to borrow looks from; Card Stack and Multi Step Loader are timer demos, not parts. |
| [Motion+](motion-plus.md) | motion | candidate | idea bank | Paid ($399 one-off): premium components (Ticker, Carousel, ScrambleText, FX), sections, example source. Not bought; researched from public info |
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

Read from [shadcn's registry index](https://ui.shadcn.com/r/registries.json) on 2 December 2026 (licence, items and dependencies from each repo and registry). Those marked "(tried)" were installed in registry batch 1 and are in `/lab/instrument-panel`. Install any of them with `npx shadcn add @<registry>/<item>`, then move the files to `components/lab-vendor/<registry>/`.

**Interaction parts**

| Library | Registry | Layer | Verdict | Use it for |
|---|---|---|---|---|
| [shad-fx](shad-fx.md) | `@sekei` | field | idea bank | Bayer-dithered or ASCII canvas effects; sonar pulse rings; fire and fluid and beam and bolt and rain and snow |
| [Tactile UI](tactile-ui.md) | `@tactile` | behaviour, motion, material | **adopt** (tried) | Carry-aware mechanical odometer; liquid-damped compass; pull-cord lamp |
| [Bevel](bevel.md) | `@bevel` | behaviour, material, sound | **adopt** (tried) | Skeuomorphic controls modelled on real objects (guarded switch and annunciator and motorized fader and keycap); mechanical number wheel; split-flap board |
| [Ding](ding.md) | `@ding` | motion, behaviour | idea bank | One spring-physics toast that morphs in place instead of stacking |
| [Fluid Functionalism](fluid-functionalism.md) | `@fluid` | motion, behaviour | idea bank | Proximity hover; spring presets; font-weight transitions |
| [microinteractions.dev](microinteractions.md) | `@microinteractions` | behaviour, motion | idea bank | Interaction studies with demo and timing and easing and source; hold confirm; gooey radio group |
| [Kino](kino.md) | `@kino` | motion, behaviour | idea bank | Motion-first components on UI SDK; six motion roles and a global feel setting; odometer roll |
| [uiset](uiset.md) | `@uiset` | behaviour, sound, material | idea bank | Styled UI SDK components in plain CSS; five skins each with its own look and sound and feel; number ticker that rolls or counts or steps |
| [Hairline UI](hairline-ui.md) | `@hairline` | motion, behaviour, material | try | Every state change morphs in one dependency-free file; odometer number roll; lens bars |
| [Relic UI](relic-ui.md) | `@relic-ui` | behaviour, motion, sound | try | Physical objects with procedural WebAudio sound (geiger counter and metronome and tape reel and rotary tuner); combination-lock number input; ticket toast that tears off |
| [Cloudlet](cloudlet.md) | `@cloudlet` | motion, behaviour | idea bank | Toaster that collapses to a pill and morphs into an Island; onboarding spotlight that morphs between targets; swatch that morphs into a colour picker |
| [Kinematic](kinematic.md) | `@kinematic` | behaviour, motion | idea bank | One live activity surface that morphs between uploads and agents and timers and calls; a toast that becomes an island |
| [Doto UI](doto-ui.md) | `@doto-ui` | material, field, behaviour | idea bank (tried) | Nothing OS-style dot-matrix primitives (dots and dot font and dot canvas); dot lens; hold to confirm |
| [dotmatrix](dotmatrix.md) | `@dotmatrix` | field | watch | Dot-matrix loading animations in square and circular and triangle and hex grids |
| [Soonish](soonish.md) | `@soonish` | field | idea bank | Dot-grid loaders in plain CSS (thinking and searching and scanner and sonar and heartbeat); loaders in Server Components |
| [Benday](benday.md) | `@benday` | field | watch | Turning a logo into an animated Ben-Day dot field; a branded thinking indicator |
| [SureUI](sureui.md) | `@sureui` | behaviour | idea bank | Hold to confirm; type to confirm; undo toast |
| [Pie Menu](pie-menu.md) | `@jpmarques` | behaviour, motion | idea bank | Radial pie menu (press and drag and release); keyboard and ARIA menu roles |
| [Gauge UI](gauge-ui.md) | `@gauge-ui` | motion, field | idea bank | Composable SVG gauges with arcs and zones and ticks and needles; spring-driven needles; nested and linear gauges |
| [Kinetic](kinetic.md) | `@kinetic` | behaviour, motion | idea bank | Figma-style drag-to-scrub number field; digit roll through Calligraph |
| [Isometric](isometric.md) | `@isometric` | material, behaviour | idea bank | Pointer-reactive isometric SVG figures (keys and rack and laptop and cube and reactor); isometric buttons and cards and switches and sliders; game-style meters and hotbars |
| [Doodle Icons](doodle-icons.md) | `@doodle-icons` | motion, material | idea bank | Hand-drawn icons that draw themselves in and wiggle |
| [EaseOut UI](easeout.md) | `@easeout` | motion, behaviour | watch | Curved image wall; magnetic dock; spring slider |
| [Interior](interior.md) | `@interior` | behaviour, motion | idea bank | Micro-interactions as a headless hook plus a styled example in one file; hold to confirm; live activity |

**Fields, glass and 3D**

| Library | Registry | Layer | Verdict | Use it for |
|---|---|---|---|---|
| [dotgrain](dotgrain.md) | `@dotgrain` | field, material | idea bank (tried) | Dither and ASCII rendering that keeps real DOM text; dithered backgrounds under live content; live dither or ASCII images and video |
| [Morphiq](morphiq.md) | `@morphiq` | field, material, motion | watch | Cursor-reactive ASCII field; CMYK halftone with a loupe; caustic surface |
| [shaderscn](shaderscn.md) | `@shaderscn` | material, field | skip | Ready shadcn sections built on Paper shaders; dithering and halftone heroes; grain gradient cards |
| [Atelier UI](atelier-ui.md) | `@atelier` | 3D, field, motion | idea bank | Many WebGL effects on one shared R3F canvas; fluid distortion; magnetic dot grid |
| [Crucible UI](crucible-ui.md) | `@crucible` | field, motion | **adopt** (tried) | Marching-squares contours; sonar sweep with rings; Bayer dither stipple field |
| [Hazeglow](hazeglow.md) | `@hazeglow` | material, field | try | Animated grainy and mesh gradients; dither and ASCII and halftone and pixel and glass looks on a gradient; theme-mapped gradient colours |
| [Liquid Glass Interface](liquid-glass-interface.md) | `@liquid-glass` | material, behaviour | idea bank | A full glass control set drawn by one WebGL2 lens; slide to confirm; slider and switch whose thumbs open into lenses |
| [Liquefy UI](liquefy-ui.md) | `@liquefy-ui` | material, behaviour | idea bank | The most complete glass control set (40 items); springy liquid slider and switch and segmented control; glass dock and toast |
| [Liquikit](liquikit.md) | `@liquikit` | material, behaviour | try | Physically based glass refraction (Snell's law displacement map); glass slider and switch and segmented control; claimed support in Chrome and Safari and Firefox |
| [threecn](threecn.md) | `@threecn` | 3D | watch | R3F scenes coloured by shadcn tokens; metaballs and Verlet cloth and refractive crystal; curl flow and strange attractor and warp tunnel and voronoi shatter |

**Sound, material styles, kit models and tools**

| Library | Registry | Layer | Verdict | Use it for |
|---|---|---|---|---|
| [Soundza SoundKit](soundza.md) | `@soundza` | sound | **adopt** (tried) | CC0 UI sounds with hit-point (syncMs) metadata; sound timed to motion; four swappable UI sound styles (soft and crisp and playful and retro) |
| [audio-ui](audio-ui.md) | `@audio-ui` | behaviour, material | watch | Accessible audio controls (knobs and faders and XY pads and meters and LEDs and LCDs); sequencers and piano rolls and spectrum analysers; a transport clock tied to steps |
| [Visant UI](visant.md) | `@visant` | sound, behaviour, material | idea bank | Synthesised analog click sounds with zero audio files; a built-in sound mute toggle; vintage rig controls (button and knob and meter and soundboard pad) |
| [Starseam](starseam.md) | `@starseam` | material | watch | Riveted plates on lacquer; seams and lames and stat bands; CJK typography |
| [mangacn](mangacn.md) | `@mangacn` | material, motion | idea bank | The shadcn set redrawn in ink and screentone; speech bubbles and panels and speed lines and SFX lettering; 12fps stepped motion |
| [frame12](frame12.md) | `@frame12` | material, motion | idea bank | 12fps on-twos stepped motion hooks; ink-framed comic panels; screentone charts |
| [Plop UI](plop-ui.md) | `@plopui` | material, sound | watch | Hand-drawn sticker buttons and washi-tape tags; marker font; soft plop sounds and haptics (off by default) |
| [Ephemera](ephemera.md) | `@ephemera` | material, motion | idea bank | Paper and stationery material; receipts and tickets and boarding passes and polaroids; rubber stamps and wax seals and envelopes |
| [Creative UI](creative-ui.md) | `@creative-ui` | material, motion | watch | Art-directed 3D carousels; tear and scratch reveals; halftone and duotone image effects and grain overlay |
| [AI Canvas](aicanvas.md) | `@aicanvas` | behaviour, motion | watch | Per-component remix prompts for AI builders; a read-only MCP with install and props and audit tools; blind-pull and glass toggles |
| [registry.directory](registry-directory.md) | `@registrydirectory` | tool | idea bank | Item-level keyword search across 142 registries from one static file; a markdown view of any item |
| [Shoogle](shoogle.md) | `@shoogle` | tool | skip | Searching items across registries from the shadcn CLI; ready install arguments in results; an MCP server for agents |
| [Mozaika](mozaika.md) | `@mozaika` | material | watch | Measured colour and type and radius tokens from live product UIs; a reference for turning a replica into tokens |

**Big general kits**

| Library | Registry | Layer | Verdict | Use it for |
|---|---|---|---|---|
| [Magic UI](magic-ui.md) | `@magicui` | motion, material, field | idea bank | Landing-page polish; glyph-matrix dot display; dither |
| [React Bits](react-bits.md) | `@react-bits` | field, material, motion, 3D, sound | idea bank | WebGL and canvas backgrounds; contour lines and pulse rings; dot grids |
| [Motion Primitives](motion-primitives.md) | `@motion-primitives` | motion | watch | Small clean Motion building blocks; sliding and animated numbers; text roll and morph and scramble |
| [Cult UI](cult-ui.md) | `@cult-ui` | material, field, motion | idea bank (tried) | Lens blur and edge blur; distorted and fluted glass; Paper-shader heroes (dithering, liquid metal, heatmap) |
| [Skiper UI](skiper-ui.md) | `@skiper-ui` | motion | watch | Scroll-driven editorial effects; progressive blur; 3D perspective text |
| [Fancy Components](fancy-components.md) | `@fancy` | motion, behaviour | try | Matter-js physics with draggable bodies; cursor-reactive variable-font text; pixel and image trails |

### From the registry directory pass

The relevant registries from a pass over all 631 in [shadcn's registry directory](https://ui.shadcn.com/r/registries.json) (2 December 2026). Ones we can't make pieces with (AI chat kits, dashboards, tables, forms, auth, billing, editors) are skipped and not listed.

**How relevance was decided:** a registry is catalogued if the lab could plausibly make an alive interaction or a generative piece with it: motion, effects, fields, shaders, particles, 3D, sound, or rich or tactile controls. Plain business kits, ordinary charts, forms, auth, billing, editors and AI chat kits fail that bar however well made. Every registry was first judged from its directory description; the ones that passed were then read in full (site, registry index, repo), and 11 more were dropped on that closer read. A second look on 3 December at five borderline ones added @litt and @yiui; @kanpeki, @flightcn and @wick-charts stayed out.

**Registries marked "unavailable"** in shadcn's directory (63 on 2 December) aren't skipped for that alone, because the health check is often wrong. Each gets the same test, from its site or its GitHub copy. If its site, registry index and repo are all unreachable (a lapsed domain, a paused deployment, no DNS), it's left out and noted in the comparison or gap list. If it comes back, it's judged like any other. On 3 December: animbits, loadercn, heyompatil and darx were unreachable. ElevenLabs UI's site refused automated requests, so it was read from its GitHub copy and catalogued.

**Before skipping a registry with a dull description, read its item names** in its `registry.json`. Bland descriptions hid @clover-ui's and @abushaidislam's effect pieces in the first pass.

**All registry entries, A to Z** (162). "(tried)" marks the ones we've built with; the rest are read from their pages, not seen running.

| Library | Registry | Layer | Verdict | Use it for |
|---|---|---|---|---|
| [000h by Cojeev](000h-cojeev.md) | `@000h-cojeev` | Motion, Field, 3D | idea bank | Quirky sculpture, particle and distortion pieces with an organic hand-made feel, plus a full component set |
| [01orbital](01orbital.md) | `@01orbital` | Material, Motion | watch | Painted orbs, grain textures and scene backgrounds for calm hero art; much of the library is paid |
| [0nlyType](0nlytype.md) | `@0nlytype` | Motion, Behaviour | try | Controls and effects drawn entirely from set type: text wakes, calligrams, word dials and sliders |
| [1st-Pouf](1st-pouf.md) | `@1st-pouf` | Material | watch | Puffy pastel claymorphism control set; a strong look but standard behaviour |
| [8bitcn/ui](8bitcn.md) | `@8bitcn` | Material | watch | Retro 8-bit styled controls and game screens; the look is the value, the behaviour is standard |
| [Abu Shaid (Syed) UI](abushaidislam.md) | `@abushaidislam` | Behaviour, Motion, Material, Sound | idea bank (tried) | Tactile spring widgets, cursor-reactive ASCII and liquid effects, retro hardware widgets with click sounds. |
| [Afterglow UI](afterglowui.md) | `@afterglowui` | Material, Motion, Field | idea bank | Liquid-glass lens controls, WebGL chrome and a flame field, all on one warm glow and shared springs |
| [Agentfaces](agentfaces.md) | `@agentfaces` | Motion | idea bank | Expressive animated faces for AI agents with six work states and voice lip sync |
| [Akoder](akoder.md) | `@akoder` | Motion, Behaviour, Material | idea bank | Small hand-tuned pieces: matter.js pill cloud, dotted maps, press button, rolodex stack and a dot-lattice snake |
| [Akssora UI](akssoraui.md) | `@akssoraui` | Motion, Material, 3D | idea bank | Silk or edge, void or obsidian variants: gooey liquid controls, refractive glass lens, GSAP text, a three.js warp tunnel |
| [AnimateIcons](animateicons.md) | `@animateicons` | Motion | idea bank | 1500 animated Lucide and Huge style icons in motion/react, each a single editable file |
| [Arc UI](uiarc.md) | `@uiarc` | Motion, Behaviour | idea bank | Free core of calm Motion-built parts: elastic and ruler sliders, morphing selects, text morph, slot text and animated charts. |
| [Ashutosh Tiwari Labs](ashutoshdm1.md) | `@ashutoshdm1` | Motion, Field | watch | A dozen micro-interactions: canvas particle text, circular-reveal theme toggle, blur shimmer text and a spring palette |
| [AtomLoader](atomloader.md) | `@atomloader` | Motion | try | 590 tiny CSS dot-matrix loaders (spirals, orbits, radar, rain) with size, gap, delay and colour props. |
| [audiocn](audiocn.md) | `@audiocn` | Sound, Behaviour, Material | idea bank (tried) | Audio UI kit: meters, knobs, faders, visualizers and sound pads; use for sound-reactive pieces and tactile audio controls |
| [audiocn Solid](audiocn-solid.md) | `@audiocn-solid` | Behaviour, Material, Sound | watch | Studio-style audio controls and visualisers, but written for Solid not React; use as a design reference. |
| [Avara UI](avara-ui.md) | `@avara-ui` | Behaviour, Motion | idea bank | Big set of animated sections and showpiece components, many with GSAP; check the odd ones (folders, split-flap, dock). |
| [AwwwardWinning UI](awwwardedui.md) | `@awwwardedui` | Field, Motion | idea bank | Four self-contained WebGL shader backgrounds with cursor effects and no dependencies; small but directly usable. |
| [bash/ui](bash.md) | `@bash` | Motion, Material | idea bank | Theme-swappable animated components on one token set; small inventive interactions like Thanos-snap delete and gooey input. |
| [beUI](beui.md) | `@beui` | Motion, Behaviour, Sound | idea bank | Large Motion kit: morphing surfaces, six slider styles, rolling digits, text effects and a full UI sound set. |
| [Björk UI](bjork-ui.md) | `@bjork-ui` | Motion, Field, 3D | idea bank | Animated components, text effects and rare custom controls (click wheel, spring tuner, draggable rope) on framer-motion. |
| [blobatar](blobatar.md) | `@blobatar` | Material, Behaviour | watch | Generated geometric faces from any string, with a few characterful examples such as a face that watches the caret. |
| [BoldKit](boldkit.md) | `@boldkit` | Behaviour, Material | watch | A full neubrutalist control set; take the jelly slider and toasts for a loud flat-shadow look. |
| [Braille Loader](braille-loader.md) | `@baraile-loader` | Motion | idea bank | Unicode braille loaders in 25 patterns with zero dependencies; a cheap glyph-animation piece or texture. |
| [Bricked UI](bricked-ui.md) | `@bricked` | Material, Behaviour | idea bank | Complete pixel-art control kit in orange and ink bricks, plus playful toys (dice, coin flip, wall builder). |
| [Chamaac UI](chamaac.md) | `@chamaac` | Field, Motion, 3D | idea bank | Seven three.js shader backgrounds plus animated icons and text effects, all free. |
| [Chewypixel](chewypixel.md) | `@chewypixel` | Motion, Behaviour | idea bank | Squishy Motion-driven controls with frosted panels; one tidy set of tactile basics. |
| [Clover UI](clover-ui.md) | `@clover-ui` | Material, Motion, Field | idea bank | Glossy tactile controls plus ready-made gradient fields, physics tokens, particle text and petals. |
| [Colorshot](colorshot.md) | `@colorshot` | Behaviour | watch | One colour and gradient picker with conic gradients, OKLCH and eyedropper; handy as a tuning control. |
| [Componentry](componentry.md) | `@componentry` | Motion, Field, Material | idea bank (tried) | Dither gradients, ASCII art, WebGL liquid and cursor-driven image trails in one free registry. |
| [Corr UI](corr.md) | `@corr` | Motion, Behaviour | watch | Quiet Motion and NumberFlow wrappers plus dnd-kit blocks; useful parts, little spectacle. |
| [Corsair UI](corsair-ui.md) | `@corsair-ui` | Behaviour, Motion, Field | idea bank | 148 copy-in parts: scramble, split-flap and dissolve text, magnetic, spotlight, WebGL warp-gradient, topography, scroll-scene. |
| [Crafter UI](crafterui.md) | `@crafterui` | Motion, Field, 3D, Behaviour | idea bank | Eighteen unusual interaction pieces: mercury metaball menus, dither helix, molten ring and glass lens carousels. |
| [craftUI](craftui.md) | `@craftui` | Motion, 3D, Behaviour | watch | Paid library of hand-tuned animated blocks and isometric art; strong but gated behind money. |
| [crd-ui](crd-ui.md) | `@crd-ui` | Behaviour, 3D | watch | One credit-card preview with a 3D flip; a neat single object, narrow in scope. |
| [D2 UI](d2.md) | `@d2` | Material, Motion, Field | idea bank | Monospace dark-glass kit with pixel spinners, a physics id-card and particle portraits. |
| [DavinciUI](davinciui.md) | `@davinciui` | Motion, Field, 3D | idea bank | Many showpiece effects: cursors, shader fields, particle text, preloaders and UI sounds, mostly with few dependencies. |
| [Delta Components](delta-components.md) | `@delta` | Behaviour, Motion | watch | Small refined set: double-bounce switch, waveform audio player, thinking-effort picker and motion tokens. |
| [Detent](detent.md) | `@detent` | Behaviour, Motion | idea bank | Free MIT parts with unusual touch interactions: rewindable textarea, cursor popup select, sentence controls. |
| [Devsloka UI](devsloka.md) | `@devsloka` | Motion, Material | watch | Mixed bag of Motion widgets and landing blocks; mine receipt-printer, fuzzy-mascot and dock-gallery, skip the rest. |
| [DiMaac UI](dimaac.md) | `@dimaac` | Motion, Behaviour, 3D | idea bank | Awwwards-style GSAP effects from the HankTheTank videos: reveals, trails, preloaders, 3D rails and physics letters. |
| [Dot](dot.md) | `@dot` | Material, 3D, Motion | watch | Small catalogue of showpiece components; only the free eight install without a token (liquid-metal, particle-logo, dot-clock). |
| [Dots Engine](dots-engine.md) | `@dots-engine` | Field, Motion | idea bank (tried) | A free dot-matrix engine: 34 generative patterns across 7 layouts and 9 dot shapes. |
| [Eased](eased.md) | `@eased` | Behaviour, Motion | try | Reference-quality tuned springs, rolling digits, gesture and inertia hooks, plus demo-cursor tools for making product-demo videos. |
| [easeUI](easeui.md) | `@easeui` | Behaviour, Motion | idea bank (tried) | Compact set of well-described motion components: dynamic-island, notification-stack, hold-to-confirm, theme-toggle reveal. |
| [Ein UI](einui.md) | `@einui` | Material, Behaviour | idea bank | Frosted and liquid glass UI kit; glass-orb, glass-waveform, glass-dock and the widget set give ready glassy scenes. |
| [Eldora UI](eldora-ui.md) | `@eldoraui` | Motion, Field, Material | idea bank | Large free set of text effects, backgrounds, a cobe globe, holographic card and device frames; popular and long-running. |
| [ElevenLabs UI](elevenlabs-ui.md) | `@elevenlabs-ui` | 3D, Sound, Motion | try | Audio-reactive orb, waveforms and a dot-matrix display for voice-style pieces. |
| [Ericts UI](ericts-ui.md) | `@ericts` | Motion, Behaviour | idea bank | Fluid micro-interactions on Motion: expandable controls, like-burst, ring-hud, text-morph, plus scene and deck transitions. |
| [Fancy UI](fancy-ui.md) | `@fancy-ui` | Motion, Field, Sound | try | Strongest effects pick: fluid-cursor, datamosh-transition, pixel-scene, displacement-text, fireworks-hdr and a synthesised sound engine. |
| [Formetry](formetry.md) | `@formetry` | Behaviour, Motion, Sound | idea bank | Hand-tuned interactions with sound, cursors and liquid glass; the sound and tactile controls are the draw. |
| [framecn](framecn.md) | `@framecn` | Motion | watch | Fifteen animated caption styles for video, built on Editframe; interesting for MP4 output but tied to that engine. |
| [Furin](furin.md) | `@furin` | Motion, Material, Field | idea bank | 92 free dependency-free animated pieces: living backgrounds, text effects, cursors, foil and metal materials. |
| [GetUrUI](geturui.md) | `@geturui` | Behaviour, Motion | watch | Motion-based animated components, blocks, charts and AI-chat UI; solid but mostly familiar app pieces. |
| [Glass UI](glass-ui.md) | `@glass-ui` | Material | watch | A broad set of frosted glass shadcn-style controls; useful as a look, thin on interaction. |
| [glasscn](glasscn.md) | `@glasscn` | Material, Motion | watch | Apple-inspired glass versions of Base UI controls, with a few liquid-glass and shader pieces. |
| [Glassy UI](glassyui.md) | `@glassyui` | Material, Behaviour | idea bank | A glass system with real refraction: a WebGL scene, a draggable lens and 37 glass controls. |
| [Glint UI](glint-ui.md) | `@glint-ui` | Motion, Field, Material | idea bank | 369 free effects: fluids, dithered waves, text effects, cursors, physics and odd tactile controls. |
| [Goose UI](goose-ui.md) | `@gooseui` | Behaviour, Motion, Sound | watch | Radix and Tailwind kit with a few gems: Web Audio UI sounds, a dither background, a rotary dial and a gauge. |
| [GPUIxUI](sudokw.md) | `@sudokw` | Behaviour, Material | watch | Native-desktop React components drawn by a GPU runtime (no DOM); its shader-layer effects are the only draw for the lab. |
| [Heroicons Animated](heroicons-animated.md) | `@heroicons-animated` | Motion | watch | 316 Heroicons with Motion hover animations; handy for small icon motion, nothing more. |
| [Honest UI](honest-ui.md) | `@honestui` | Motion, Field, Behaviour | idea bank | Editable-source shaders, dither, halftone and fluid effects plus animated controls; no account needed. |
| [Hugeicons Animated](hugeicons-animated.md) | `@hugeicons-animated` | Motion | idea bank | Animated Hugeicons for React: icons that move on hover, each installed as one source file. |
| [Hyperblur](hyperblur.md) | `@hyperblur` | Motion, Field, Material | idea bank | Large free set of dependency-free canvas backgrounds, text effects, cursor effects and buttons. |
| [ibiUI](ibiui.md) | `@ibiui` | Motion, Behaviour | watch | Spring-physics React components with AI-interface pieces; about half are Pro-only. |
| [Jyotirmoy Das](jyotirmoydas.md) | `@jyotirmoydas` | Material, Motion, Behaviour | idea bank | iOS 26-style liquid glass slider, searchbox and slide-to-unlock with SVG refraction, plus small motion pieces. |
| [karaUI](karaui.md) | `@karaui` | Motion, Behaviour | idea bank | 213 Motion-based components and blocks, including odd slider variants, text effects and AI agent controls. |
| [kavynUI](kavynui.md) | `@kavynui` | Motion, Material, Field | idea bank | Monochrome animated components and page sections, with gooey buttons, scroll scenes and shader backgrounds. |
| [Keyframery](keyframery.md) | `@keyframery` | Motion, Behaviour | watch | Motion layer for Vercel's UI SDK, with CSS-written motion and agent views. Needs beta SDK packages. |
| [KeyframeUI](keyframeui.md) | `@keyframeui` | Motion, 3D | idea bank | Section-sized animated components with one signature move each, on Motion and GSAP. 300 items including demos. |
| [knot-ui](knot-ui.md) | `@knot-ui` | Motion, Material | idea bank | 15 hover-driven showpieces: snowflake button, 3D flip button, fan and open folders, dithered theme toggle. |
| [Krave Docs (Vision Lab)](krave-docs.md) | `@krave-docs` | Behaviour | watch | Three MediaPipe webcam components: face detection, hand landmarks and face landmarks. |
| [Liquid Charts](liquid-charts.md) | `@liquid-charts` | Material, Field, Sound | watch (tried) | Charts drawn as glass, liquid and light on a WebGL2 painter, with 17 chart families. |
| [litt.md](litt.md) | `@litt` | Behaviour, Motion, Material | idea bank (tried) | Hardware-style controls (knob, fader, VU meter, step sequencer, seven-segment) plus spring and curve editors, in several skins. |
| [Loading UI](loading-ui.md) | `@loading-ui` | Motion | idea bank | 47 spinners and loading animations, from rings and dots to ASCII-block loaders and thinking text. |
| [lucide-animated](lucide-animated.md) | `@lucide-animated` | Motion | idea bank | Drop-in Lucide icons that animate on hover, one file each, built on Motion. |
| [Mekai UI](mekai-ui.md) | `@mekai-ui` | Motion, Field, Behaviour | idea bank | Free animated text effects, pointer-reactive backgrounds and game HUD pieces like XP and health bars. |
| [mewo](mewo.md) | `@mewo` | Field, Motion, 3D | idea bank | Free WebGL 2 effects and scroll stages: venom text, picture clouds, spring dot grid, concave carousels. Reduced-motion safe. |
| [MicroKit UI](microkit.md) | `@microkit` | Behaviour, Motion | idea bank | 57 self-contained microinteractions: hold-to-delete, fuse-undo, glow and fill buttons, sliding tabs, count-up numbers. |
| [Mise UI](mise-ui.md) | `@miseui` | Behaviour, Motion, Material | watch | Whole screens, themes and AI-state effects (thinking-orb, voice-glow, globe, page-wipe), each with a note on when not to use it. |
| [Mizzle](mizzle.md) | `@mizzle` | Field, Motion, Material, Sound | idea bank | Animated components for React, Svelte and Solid: shader fields, dither, halftone, riso, dissolve, number-roll. $87 once; a few are free. |
| [Motion Lexicon](motion-lexicon.md) | `@motion-lexicon` | Motion, Behaviour, 3D, Field | idea bank | 150 copy-ready blocks, components and named motion primitives (spring, hold-to-confirm, morph) with reduced-motion paths. |
| [MotionKit](motionkit.md) | `@motionkit` | Motion, Material, Field | idea bank | Pointer-reactive photo and field effects (velvet nap, snowfall, folded planet, steamed glass) plus physical press buttons. |
| [Motiq](motiq.md) | `@motiq` | Field, Motion, Behaviour, Material | idea bank (tried) | Free animated React components: canvas fields (loom, copperplate, riso), spring pointer effects, split-flap board, kinetic type. |
| [Moumen Lab](moumen-lab.md) | `@moumenlab` | Behaviour, Motion | idea bank | 14 everyday components rethought for feel (wheel picker, FLIP reorder, odometer, morphing checkout) with write-ups of how each was built. |
| [movin.design](movin.md) | `@movin` | Material, Behaviour, Motion | skip | Huge set of heavily themed animated controls and loaders (toggle-bat, loader-fountain, button-keycap); install needs an account token. |
| [ndekoui](ndeko.md) | `@ndeko` | Behaviour, Motion | watch | 1,216 items built on Base UI and motion where every state change animates; mostly app blocks. Check motion-presets and the agent-run pieces. |
| [neobrutal-ui](neobrutal-ui.md) | `@neobrutal-ui` | Behaviour, Material | watch | Neobrutalist shadcn-style controls with staged press, 18 colour themes and page templates, on Base UI. A look, not a lab part. |
| [Neumorphism UI](neumorphism-ui.md) | `@neumorphism-ui` | Material, Behaviour | watch | Soft raised-and-pressed neumorphic controls on Base UI with five style presets, charts and templates. A skin, not a lab part. |
| [NightMarquee](nightmarquee.md) | `@nightmarquee` | Motion, 3D | watch | Whole cinematic landing pages with real footage; study them for scroll-scrubbed video, but most need a paid plan. |
| [nostalgia-ui](nostalgia-ui.md) | `@nostalgia-ui` | Behaviour, Material, Sound | idea bank | Mac OS 9 platinum components and whole desktop screens (boot, Finder, installer, sad Mac) for nostalgic UI pieces. |
| [ns-ui](ns-ui.md) | `@ns-ui` | Motion, Material, Field, 3D | idea bank (tried) | A personal registry of 542 odd animated components: ASCII fields, dither and halftone charts, particle heroes, mechanical-metaphor controls. |
| [Ombak UI](ombak-ui.md) | `@ombak` | Motion, Field | idea bank | Water-themed motion parts on GSAP: wave and caustics backgrounds, text effects, tactile buttons, cursor and scroll effects. |
| [Opaline](opaline.md) | `@opaline` | Material, Behaviour | idea bank | Apple-style liquid glass with real backdrop refraction: dock, control center, sheets, knob, stepper, widgets. |
| [OrganUI](organui.md) | `@organui` | 3D, Behaviour | watch | Healthcare components: 42 rotatable 3D organs, body map, ECG trace, molecule and DNA viewers. Niche, but the 3D parts are polished. |
| [PaceUI GSAP](paceui-gsap.md) | `@paceui-gsap` | Motion, Behaviour | idea bank | Free GSAP timeline components: text squash and bounce, spring buttons, liquid cursor, liquid glass overlay, scroll staggers. |
| [PanelUI](panelui.md) | `@panelui` | Behaviour, Motion | idea bank | Animated, data-rich web components: charts, KPI tiles, rolling number, XY pad, globe, thinking orbs, lane board. |
| [photocn](photocn.md) | `@photocn` | Material, Behaviour | watch | A full WebGL photo editor as components: curves, filters, crop, histogram, before and after. Useful as a tool, not a motion kit. |
| [Pipecat UI](pipecat-ui.md) | `@pipecat` | Behaviour, Sound | watch | Voice-AI UI for Pipecat: bar, radial and wave audio visualizers, a pipeline graph, transcript and call controls. |
| [pixel-openspace](pixel-openspace.md) | `@pixel-openspace` | Motion, Material | watch | A pixel-art office where jobs and agents are workers: they type, get coffee, or smoke when failed. One charming scene. |
| [Pixelact UI](pixelact-ui.md) | `@pixelact-ui` | Material, Behaviour | watch | Pixel-art restyle of 28 standard shadcn components for retro and game-like interfaces. Look only, little motion. |
| [PluginUI](pluginui.md) | `@pluginui` | Behaviour, Material, Sound | watch | Audio-instrument UI: dozens of styled knobs and faders, oscilloscope, spectrogram, Chladni plate, dot matrix displays, 12 themes. |
| [PrequelUI Animate](prequelui-animate.md) | `@prequelui-animate` | Behaviour, Motion, Field | idea bank | Tactile control moments (detent-dial, jelly-pad, rocker-switch) plus animated text, numbers and pointer-reactive fields, all on Motion. |
| [Prestige UI](prestige.md) | `@prestige` | Behaviour, Motion, Material | watch | Free hold-to-confirm, slide-to-confirm and ink background; the rest (shader heroes, backgrounds) needs a paid licence key. |
| [RawkitUI](rawkitui.md) | `@rawkitui` | Behaviour, Material | watch | A complete pop-brutalist control set (hard shadows, press physics) when a piece needs that one look. |
| [React95 UI](react95-ui.md) | `@react95-ui` | Material, Behaviour | watch | A Windows 95 look for the whole shadcn set, with bevel utilities and 59 themes, for a retro desktop-style piece. |
| [ReactFrame](reactframe.md) | `@reactframe` | Motion, Field, 3D, Material | idea bank | 584 free-to-fetch pieces: cursor effects, plasma and aurora fields, 3D photo galleries, liquid text, glare cards. |
| [ReactHive](reacthive.md) | `@reacthive` | Motion, Material, Field | idea bank | 25 free, dependency-free WebGL and scroll pieces: arc gallery, warp grid, mercury clock, flap board, sticker trail, kaleido tunnel. |
| [Remocn](remocn.md) | `@remocn` | Motion, Field, Behaviour | try | 929 Remotion components (text, shader backgrounds, transitions, whole scenes) for making MP4s directly, with a Claude Code plugin and MCP. |
| [RemotionUI](remotionui.md) | `@remotionui` | Motion, Field, Material | try | Frame-exact Remotion backgrounds, transitions and motion maths for making MP4 pieces. |
| [Republic](republic.md) | `@republic` | Motion, Behaviour | idea bank | 13 free Motion pieces: photo-deck, fan-gallery, timeline-scrubber, morph-island, slat-shutter-hero, sector-wheel. |
| [Rhoe UI](rhoe-ui.md) | `@rhoe` | Motion, Behaviour | idea bank | Morph-from-trigger panels plus text scramble, morph and rolling digits, all on motion; good for UI transition pieces. |
| [Riff UI](riff.md) | `@riff` | Behaviour, Motion | watch | 13 small microinteraction pieces: dock, robot-avatar, hover-preview, dot-rings, file-tree; some need beta UI SDK packages. |
| [s7ui](s7ui.md) | `@s7ui` | Behaviour, Material, Sound | idea bank | A System 7-style 1-bit desktop kit: windows, zoom rects, dither, screensaver, sounds. |
| [sans](sans.md) | `@sans` | Motion | watch | One item: a recreation of the Claude Code CLI terminal spinner (glyph, status label, elapsed time, token counter). |
| [Satori UI](satori-ui.md) | `@satoriui` | Motion, Field, 3D | idea bank | 15 motion pieces: keyboard, flip-clock, encoded-reveal, repelling-grid, kinetic-grid, fluid-shader, sphere-shader (Three.js bloom). |
| [scrollfx](scrollfx.md) | `@scrollfx` | Motion, Field | try | Scroll sections whose line art draws itself: flow fields, contours, wireframe globes, harmonographs, hatched charts and ink strokes. |
| [seamui](seamui.md) | `@seamui` | Behaviour, Motion, Sound | watch | Base UI controls with spring, depth and haptic feedback plus an agent tier: voice-visualizer, voice-avatar, agent-status, composer. |
| [SF Fleet HUD](sf-fleet-hud.md) | `@sf-fleet-hud` | Material, Field | idea bank | Dark sci-fi HUD kit: radar sweep, interactive dot globe, ring gauges and telemetry bars in one themed look. |
| [Shadcn Loaders](shadcn-loaders.md) | `@shadcnloaders` | Motion | watch | One loader component with 50 pure-CSS animated variants and no dependencies; handy for loading states. |
| [shadcn-3d-viewer](3d-viewer.md) | `@3d-viewer` | 3D | watch | Composable React Three Fiber model viewer with cameras, animation controls, inspector and screenshots |
| [ShitUI](shitui.md) | `@shitui` | Motion, Material, Field | idea bank | 22 playful Motion components: gooey liquid buttons, smoke text, magnetic scatter text, a three.js liquid wave. |
| [Silicon UI](silicon-ui.md) | `@silicon-ui` | Behaviour, Motion | try | Calm, physical-feeling Motion controls: elastic slider, text morph, slot text, hold-to-confirm, theme-switch wipes. |
| [Siteplane UI](siteplane.md) | `@siteplane` | Behaviour | watch | Large polished SaaS kit on Base UI and React Aria; few showpiece effects, but useful agent-chat parts. |
| [snapcn](snapcn.md) | `@snapcn` | Motion, Material | idea bank | Remotion video components that render to MP4: kinetic text, captions, phone frames, terminal sessions, logo stings. |
| [Sora UI](sora-ui.md) | `@soralabs` | Motion, Material, Field | idea bank | Motion-first primitives plus shader backgrounds (silk, flow lines, liquid metal) and many text-reveal effects. |
| [Space UI](space-ui.md) | `@spaceui` | Motion, Material, Field, 3D | idea bank | Huge library of expressive parts: shader clouds and gradients, 3D particle orbs, gooey blobs, liquid switches. |
| [Spark UI](spark-ui.md) | `@spark-ui` | Motion, Material, Field, 3D | watch | Small set of toys: WebGL ghost-ether and gradient fields, image trail, 3D keyboard, dynamic island, draggable pet. |
| [Stealth UI](stealth-ui.md) | `@stealth` | Behaviour, Motion, Sound | idea bank | 326 micro-interaction components with springs on everything: dial, detent-slider, speed-dial, morph-dialog. |
| [stickies](stickies.md) | `@stickies` | Behaviour | watch | Sticky note board with drag, resize, pan and clipboard sharing; a single focused toy. |
| [suiss/ui](suiss-ui.md) | `@esuiss` | Behaviour | watch | Big cross-platform kit with a minimal look; mine island, wheel-picker, swipe-actions and preview-menu for iOS-style interactions. |
| [SunUI](sunui.md) | `@sunui` | Motion, Behaviour, 3D | idea bank | 130 free framer-motion blocks: springs, pressed states, cloth and point cloud, text and cursor libraries, anime-style controls. |
| [svg-scroll-draw](svg-scroll-draw.md) | `@svg-scroll-draw` | Motion | watch | Nine scroll-animation blocks on a 10 KB dependency-free scroll library: self-drawing signature, pinned tours, text reveals. |
| [Taut UI](taut-ui.md) | `@taut-ui` | Behaviour, Motion, Material | idea bank | Base UI controls with CSS spring easing and shape morphing: buttons, switches, sliders, sheets, toasts that feel tactile. |
| [TentUI](tentui.md) | `@tentui` | Behaviour, Motion, Sound, Material | idea bank | Tactile motion components with click sounds and haptics: knobs, wheel pickers, scratch card, pull cord, liquid glass, morph dialog. |
| [tenvell](tenvell.md) | `@tenvell` | Material, Behaviour | watch | Thin liquid-glass React kit with four glass finishes; useful as a glass material reference, small and early (v0.2.1). |
| [Terrae](terrae.md) | `@terrae` | Field, Motion | try | 40 animated map items on Mapbox GL or MapLibre: arcs, radar, rain, snow, fire, lightning, tsunami over real maps. |
| [text-ui](text-ui.md) | `@text-ui` | Motion | watch | One item, EchoText: layered stroke text that shifts with the pointer to leave an echo trail. |
| [The Gridcn](thegridcn.md) | `@thegridcn` | Material, 3D, Field | idea bank | Tron theme system for shadcn with glow levels, HUD frames, radar, gauges, CRT effect and Three.js grid floor and tunnel. |
| [Theme Toggles](toggles.md) | `@toggles` | Motion | watch | 14 animated dark and light mode toggles: sun and moon, eclipse, lightbulb, wall switch, horizon. |
| [Tween UI](tween-ui.md) | `@tween-ui` | Motion, 3D | idea bank | GSAP and CSS animated pieces, one file each: text-roll buttons, kinetic type ring, 3D testimonial ring, shutter slider, preloaders. |
| [tweenly](tweenly.md) | `@tweenly` | Motion, Behaviour, Field | idea bank | 74 Motion and GSAP components with a live prop playground: ascii-image, confetti, textured charts, elastic controls, hero canvases. |
| [UI Layouts](ui-layouts.md) | `@ui-layouts` | Motion, Material, 3D, Field | idea bank | 331 free items: liquid glass, mesh and shader gradients, cobe globe, R3F blob, image mouse trails, sparkles, Mac genie, Swapy drag. |
| [UI Loft](uiloft.md) | `@uiloft` | Motion, Material, Behaviour | idea bank | 1087 items with live previews: object-like buttons and toggles, liquid effects, 493 self-drawing icons, themed text effects and sections. |
| [UI Patterns](ui-patterns.md) | `@ui-patterns` | Behaviour, Sound | watch | 28 small UX parts: Web Audio feedback sounds, Web Animations feedback motion, haptics, URL-state dialogs, smart inputs. |
| [UI TripleD](uitripled.md) | `@uitripled` | Motion, Behaviour | watch | 282 Framer Motion components, blocks and pages in shadcn and Base UI flavours; mostly standard, a few cursor and spring pieces. |
| [UI95](ui95.md) | `@ui95` | Material, Sound, Behaviour | idea bank | Win95-style shadcn parts with Bayer dither, stepped motion, synthesized clicks and a Hardware95 knob and CRT set. |
| [uibrik](uibrik.md) | `@uibrik` | Motion, Field, Behaviour | idea bank | 154 free animated parts: text scrambles and reveals, shader backgrounds (halftone, grain, silk), squishy toggles and elastic sliders. |
| [UICapsule](uicapsule.md) | `@uicapsule` | Behaviour, Motion, 3D, Field | idea bank | 60 curated interaction concepts: dynamic island, drum picker, shader orbs, ASCII renderer, jiggle mode and tactile volume controls. |
| [Uniquel](uniquel.md) | `@uniquel` | Motion, Field | watch | 65 minimalist SaaS parts; the interesting ones are canvas backgrounds (aurora, neon flow, meteors), coverflow gallery and dotted globe. |
| [unlumen UI](unlumen-ui.md) | `@unlumen-ui` | Motion, Field, Behaviour | idea bank | Motion primitives plus eye-catching pieces: pixel Navier-Stokes fluid, gravity stars, cursor image trail, LED matrix, dock and tilt cards. |
| [useLayouts](uselayouts.md) | `@uselayouts` | Motion, Behaviour, Material | idea bank | 69 single-file Motion interactions: 3D book, polaroid pile, analog stick, folder sleeves, wheel pickers and gooey nav. |
| [usva](usva.md) | `@usva` | Field, Motion, Behaviour | idea bank | Eight ogl WebGL atmospheres (hehku, loimu, utu and more) to put a living room behind controls and cards. |
| [UUI](uui.md) | `@uui` | Motion | watch | Inspiration gallery of real product UIs; its registry holds only 6 items, such as a shader card effect and a theme picker. |
| [Velora UI](velora-ui.md) | `@velora` | Motion, Field | watch | Free animated components and section blocks for marketing pages; mostly familiar patterns, light on novelty. |
| [viberdy.dev](viberdy.md) | `@viberdy` | Motion, Material, Behaviour | idea bank | Dense set of crafted React components in many named styles (glass, dither, aurora, squish); free items are very imaginative. |
| [vip/ui](vip-ui.md) | `@vip-ui` | Behaviour, Motion | watch | Accessible React Aria parts with a motion-effects set (text scramble and reveal, border beam, layout morph) and 73 chart blocks. |
| [Watermelon UI](watermelon.md) | `@watermelon` | Motion, Behaviour | watch | 1178 free React items: spring-animated components, blocks, dashboards and templates; wide but mostly generic, with base variants. |
| [waves-cn](waves-cn.md) | `@waves-cn` | Sound, Behaviour | watch | 11 wavesurfer.js players: recorder, regions, minimap, spectrogram, zoom, hover and volume envelope; for audio UI, not sound design. |
| [Whiskeyjack](whiskeyjack.md) | `@whiskeyjack` | Behaviour | watch | Thumb-first Tauri parts: pivot nav, frosted bottom bar, confirm button, reorder list, pull-to-refresh hooks. |
| [Yi UI](yiui.md) | `@yiui` | Motion, Field, 3D | watch (tried) | Line-grid style kit with a glyph-field canvas, a dot globe, orbit and ripple motifs, a shuffle grid and an XY pad. |
| [zriz](zriz.md) | `@zriz` | Behaviour, Motion | idea bank | Headless image cropper with the iOS Photos feel: straighten dial, pinch zoom, rubber-band edges and animated rotate and flip. |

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

## Pieces made with custom techniques

Some looks in our pieces use no library beyond Motion: they're our own code. They count as "custom technique" in a recipe, and these pieces show how we did them. **The ones that won a comparison have their own entries**, with how to recognise them by eye: [Canvas 2D dot field](custom-canvas-dot-field.md), [Canvas 2D glyph field](custom-canvas-glyph-field.md) and [Card stack written with Motion](custom-motion-card-stack.md).

| Look | How | Pieces |
|---|---|---|
| LED dot display | DOM dots (`rounded-full` cells) lit by state | Halogen Timer |
| Pixel or particle field on a canvas | Canvas 2D, drawn each frame ([entry](custom-canvas-dot-field.md)) | Green Dot Terrain, Vibe Select (pixel canvas over Dots UI), Particle Toggle (particle shape morph) |
| Noise glyph field | Canvas 2D with simplex noise ([entry](custom-canvas-glyph-field.md)) | ASCII Field; the glyph-field comparison build |
| Goo join between shapes | SVG filter (`feGaussianBlur` + `feColorMatrix`) | Action Split |
| Glass and neon rim | Layered CSS (borders, gradients, blur) | Particle Toggle, Jelly Control |
| Hairline dark card | Tokens: 1px borders on a near-black surface | Collapsing Sidebar (partly) |

Motion-only looks (width morphs, blur text swaps, spinner to check, slot rolls, lead and trail stretch) are listed in [Motion](motion.md)'s "What we made with it".

## Installing from shadcn registries

The shadcn CLI writes into `components/ui/`, `hooks/` and `lib/` by default. After each install, move the files to `components/lab-vendor/<registry>/` and rewrite their `@/` imports. The folder records provenance: it shows at a glance which code came from which registry. (We publish MP4 recordings, not code, so licences never rule a library out; the `licence` field is a plain fact.) Vendored files stay as installed, apart from a one-line, rule-specific `eslint-disable` at the top when they break our React Compiler rules. Free packages are fine to install, pinned to an exact version and recorded in the entry; spending money or creating an account goes to the main thread first. **Never leave a library's CSS in `globals.css`:** it's Making's file and it's built into every published piece. If an item adds CSS there (tokens, `@utility` rules, font `@import`s), copy it into `components/lab-vendor/<registry>/<registry>.css` as a small Tailwind entry (`@reference` to `globals.css`, utilities only, `@source` on its folder and lab route), import that from the lab page, and send Making the exact blocks to remove. Dry-run before any install (`npx shadcn add <item> --dry-run`), because some items add CSS variables to `globals.css` (SmoothUI's tokens) or unused packages (Aceternity's `@tabler/icons-react`).

## How an entry is written

One file per library, `<library>.md`. A custom technique that wins a comparison gets an entry too, `custom-<name>.md`, with `url` and `repo` null and `licence: our own code`. The front matter uses the same fields in the same order every time, so entries can become database rows later. Lists are inline (`[a, b]`); unknown values are `null`.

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
verdict:     # adopt / try / idea bank / watch / skip
good_for: [] # short list
tried_on:    # YYYY-MM-DD, or null
example:     # path to what we built, or null
---
```

The body has five sections:
1. **What it is**, with the author credited.
2. **How to recognise it**: what its output looks like on screen, and the details that give it away, especially what tells it apart from look-alikes. Once we've made something with it, point to our frames (the lab route or piece). Until then, describe its own demos, link them, and say "from its own demos" (and whether we saw them running or only read the pages). Libraries with nothing visual (state, search tools) say so.
3. **What it can do, and what it can't.**
4. **What we made with it**: path and a short "how", including any existing piece that already uses it.
5. **When to reach for it**, versus alternatives.

Experiments live on their own route at `app/lab/<library>/`. When you learn something about a library while using it, add it to that library's entry and keep this index current.
