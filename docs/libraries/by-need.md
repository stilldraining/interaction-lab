# By need: which library to use for each job

*Kept by the Libraries thread. Mirrored in Notion as "📌 By need", pinned beside 📚 Libraries.*

Start here when a reference needs a part. Each section is one of the 25 categories that a library's `category` field uses, so the Notion view for a category and its section here line up. In a section, each row is a job: the pick, its evidence, a runner-up, what to avoid, and what we haven't tried yet.

**Evidence** says why the pick is the pick:
- **won comparison:** it beat the look-alikes side by side against a reference (the link goes to the comparison);
- **proven in a piece:** a finished piece uses it (the link goes to the artifact);
- **trial:** we built with it in the lab and it held up, but nothing has been compared or finished with it yet. That's weaker evidence, and a comparison can overturn it.

**Rules:** only a comparison changes a pick, runner-up or Avoid. A solo trial can fill an empty pick, but not displace one. "Not tried yet" can be filled from reading alone. A **#n** is that library's place on the Try next list in [README.md](README.md#try-next).

Finished pieces: [Particle Toggle](https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR) · [Task Toast Stack](https://claude.ai/artifact/PSsdj6epS8p8APQfmsBLaY) · [Green Dot Terrain](https://claude.ai/artifact/BjGzSU3G7PmsaCHWzaQBkj) · [Sonar](https://claude.ai/artifact/7nZQbg1bsq2fbretB7ec5m) · [Tracked Pixel Butterfly](https://claude.ai/artifact/LGgRNM4gwnohYFzCH4QDev) · [Deployment Deck](https://claude.ai/artifact/JdGfec9yEbNMBW3ZnCmcUy)

## Interface motion

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Springs, layout, drag | [Motion](motion.md) | proven in a piece: [Particle Toggle](https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR), [Deployment Deck](https://claude.ai/artifact/JdGfec9yEbNMBW3ZnCmcUy) | — | [GSAP](gsap.md) (rejected: Motion covers it) | — |

## Morphs and transitions

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Shape morph | [flubber](flubber.md) driven by a Motion value | trial ([flubber](flubber.md#what-we-tried)) | [Motion](motion.md) path tween when the path commands match | Motion's `d` tween between unrelated shapes (jumps or warps) | — |
| Morphing surface (an island, a panel that grows from its trigger) | [Motion](motion.md) layout and width morphs | proven in a piece: Collapsing Sidebar (showcase) | — | — | **#13** [Hairline UI](hairline-ui.md); [Kinematic](kinematic.md), [Cloudlet](cloudlet.md), [Rhoe UI](rhoe-ui.md) |

## Controls and dials

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Hold to confirm | None proven. Write it with [Motion](motion.md) (a progress value while pressed) | — | [Kokonut UI](kokonut-ui.md) slide to confirm (a slide, not a hold) | — | **#10** [Silicon UI](silicon-ui.md); [Doto UI](doto-ui.md) and [litt.md](litt.md) hold-confirm (in the lab, not compared) |
| Wheel picker or dial | [Kokonut UI](kokonut-ui.md) wheel picker (lens roller) and detent dial | trial ([Kokonut UI](kokonut-ui.md#what-we-tried)) | [Tactile UI](tactile-ui.md) compass; [Motion](motion.md) inertia-and-snap dial (`/lab/motion-extras`) | — | — |

## Hardware and instrument panels

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Hardware controls and instrument panels | [Bevel](bevel.md) and [Tactile UI](tactile-ui.md) | trial ([Bevel](bevel.md#what-we-tried), [Tactile UI](tactile-ui.md#what-we-tried)) | [litt.md](litt.md) (fader, step sequencer, spring editor); [audiocn](audiocn.md) (LCD, knob, meters) | [PluginUI](pluginui.md) (needs the 62 MB maruaudio toolchain) | **#7** [Relic UI](relic-ui.md); [Visant](visant.md) |

## Numbers and split-flap

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Split-flap board | [Kokonut UI](kokonut-ui.md) Split-Flap Text, set in [Departure Mono](departure-mono.md) | trial ([Kokonut UI](kokonut-ui.md#what-we-tried)) | [Bevel](bevel.md) split-flap; [Motiq](motiq.md) split-flap (no dependencies) | — | [Hyperblur](hyperblur.md) split-flap boards |
| Rolling digits and odometers | [NumberFlow](number-flow.md) for readouts; [Tactile UI](tactile-ui.md) odometer when it must look mechanical (carry-aware) | trial ([NumberFlow](number-flow.md#what-we-tried), [Tactile UI](tactile-ui.md#what-we-tried)) | [Bevel](bevel.md) number wheel | [Animate UI](animate-ui.md) Sliding Number (lands slowly) | About 25 registry odometers; none compared yet |

## Toasts and card stacks

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Toast or card stack | [Card stack written with Motion](custom-motion-card-stack.md) (our own) | won comparison: [toast stacks](comparisons/toast-stacks.md), for the Skip fall only (rest and hover weren't compared); in a piece: [Task Toast Stack](https://claude.ai/artifact/PSsdj6epS8p8APQfmsBLaY) (in review) | [affectUI](affect-ui.md) Notification Stack (closest kit; fixed 320 ms exit) | Kits whose exit is fixed when the reference's isn't theirs: [SmoothUI](smoothui.md) Time Machine, [easeUI](easeui.md), [@abushaidislam](abushaidislam.md); [Aceternity UI](aceternity-ui.md) Card Stack (a timer demo) | [Ding](ding.md), [Kinematic](kinematic.md), [Cloudlet](cloudlet.md) (single morphing toasts; ruled out at screening) |

## Kinetic type

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Kinetic type | [Motion](motion.md) (blur text swaps, slot rolls) | proven in a piece: Reveal to Copy and Segmented Nav (showcase) | — | — | **#12** [0nlyType](0nlytype.md) text wakes and calligrams; [Corsair UI](corsair-ui.md) scramble and dissolve |

## Glass and refraction

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Glass | Layered CSS (our custom technique) for rims and panels; [drei](drei.md) `MeshTransmissionMaterial` in 3D | proven in a piece: [Particle Toggle](https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR) (layered CSS); trial ([drei](drei.md#what-we-tried)) | [Kokonut UI](kokonut-ui.md) liquid glass card | [Liquid Charts](liquid-charts.md) glass (hangs the Claude app on Windows); [canvas-ui](canvas-ui.md) live-DOM glass in the in-app browser (needs Chrome 157) | **#3** [LiquiKit](liquikit.md); [Liquid-glass libraries](liquid-glass-libraries.md), [Liquefy UI](liquefy-ui.md) |

## Shaders and backgrounds

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Shader background or fill | [Paper shaders](paper-shaders.md) (stock, or our own GLSL on `ShaderMount`) | proven in a piece: [Task Toast Stack](https://claude.ai/artifact/PSsdj6epS8p8APQfmsBLaY) (its ring) | [Crucible UI](crucible-ui.md) OGL backgrounds; [lygia](lygia.md) as GLSL building blocks | [ShaderGradient](shadergradient.md) (covered by Paper); [Unicorn Studio](unicorn-studio.md) (authored outside code) | **#8** [Hazeglow](hazeglow.md) |
| Ring, sweep or reveal | [Paper shaders](paper-shaders.md) `ShaderMount` with our own GLSL, driven by one Motion value | proven in a piece: [Task Toast Stack](https://claude.ai/artifact/PSsdj6epS8p8APQfmsBLaY) | [Crucible UI](crucible-ui.md) sonar sweep | Paper's stock `SmokeRing` when the ring must sit on a DOM edge | — |

## Dot, pixel and dither fields

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Dot, dither or pixel field | [Canvas 2D dot field](custom-canvas-dot-field.md) (our own) | won comparison: [dot fields](comparisons/dot-fields.md); in a piece: [Green Dot Terrain](https://claude.ai/artifact/BjGzSU3G7PmsaCHWzaQBkj) | [dotgrain](dotgrain.md) (tied by eye, but 12 layers and an image per frame; borrow its blue-noise edge); [dots-engine](dots-engine.md) (closest flash curve; bakes ahead, ~10 s block) | [Crucible UI](crucible-ui.md) stipple and [Componentry](componentry.md) for round-dot maps (square blocks, no map input) | — |
| Halftone or print texture | [Paper shaders](paper-shaders.md) halftone dots and CMYK | trial ([Paper shaders](paper-shaders.md#what-we-tried)) | [ns-ui](ns-ui.md) chart-bar-halftone (data as ink density) | — | [dotgrain](dotgrain.md) |

## Dot-matrix displays and loaders

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Dot-matrix display or loader | DOM dots (our custom technique) | proven in a piece: Halogen Timer (showcase) | [Doto UI](doto-ui.md) dots and dot font; [ns-ui](ns-ui.md) meter-matrix-scan | — | **#9** [AtomLoader](atomloader.md); [dotmatrix](dotmatrix.md), [Soonish](soonish.md), [Benday](benday.md), [Shadcn Loaders](shadcn-loaders.md) |

## Glyph and ASCII fields

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Glyph field of geometric marks (squares, brackets, hatching) | [Canvas 2D glyph field](custom-canvas-glyph-field.md) (our own) | won comparison: [glyph fields](comparisons/glyph-fields.md) | [textmode.js](textmode-js.md), with a font whose glyphs are exactly those shapes | [Yi UI](yiui.md) glyph-field (random scatter); [dotgrain](dotgrain.md) for per-cell flicker; [ns-ui](ns-ui.md) for anything but its ASCII ramp | [Morphiq](morphiq.md) (needs GSAP; ruled out at screening) |
| Field of real characters (ASCII, code rain) | [textmode.js](textmode-js.md) | trial ([textmode.js](textmode-js.md#what-we-tried)); 2nd in the [glyph-field comparison](comparisons/glyph-fields.md) on geometric marks | — | textmode's bundled font for non-ASCII glyphs; CFF `.otf` fonts in textmode (convert to TTF) | — |

## Retro, paper and ink styles

No job here has a pick yet. Untried, from reading: [mangacn](mangacn.md) and [Frame12](frame12.md) (ink, screentone, 12 fps stepped motion), [Ephemera](ephemera.md) (paper and stationery), [s7ui](s7ui.md), [UI95](ui95.md) and [Nostalgia UI](nostalgia-ui.md) (old desktops).

## Particles

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Particles | [three.quarks](three-quarks.md) in 3D; our own Canvas 2D in 2D | trial ([three.quarks](three-quarks.md#what-we-tried)); proven in a piece: [Particle Toggle](https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR) (Canvas 2D) | [tsParticles](tsparticles.md) for one-call confetti | tsParticles v4's option and plugin traps for anything bespoke | — |

## Physics

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Controls driven by physics | [UI SDK](ui-sdk.md) controller (we wrote the physics) | trial ([UI SDK](ui-sdk.md#what-we-tried)) | — | [p5.js](p5.md) (rejected) | **#4** [Fancy Components](fancy-components.md) gravity; [React Bits](react-bits.md) |

## Fluid, cursor and distortion

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Fluid, cursor and distortion effects | None proven | — | — | — | **#2** [Fancy UI](fancy-ui.md) fluid cursor and datamosh; [Unlumen UI](unlumen-ui.md) pixel fluid; [CrafterUI](crafterui.md) mercury metaballs |

## 3D and splats

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| 3D scene | [React Three Fiber](react-three-fiber.md) with [drei](drei.md) | trial ([React Three Fiber](react-three-fiber.md#what-we-tried)) | [three.js](three.md) directly | [Theatre.js](theatre-js.md) (rejected); [troika-three-text](troika-three-text.md) next to splats | — |
| Gaussian splats | [Spark](spark.md) | trial ([Spark](spark.md#what-we-tried)) | — | [GaussianSplats3D, luma-web, gsplat.js](gaussian-splats-3d.md) | [Spark Radix](spark-radix.md) (WebGPU) |

## Globes, maps and contours

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Dot globe or map | [cobe](cobe.md) | trial ([cobe](cobe.md#what-we-tried)) | — | — | **#11** [Terrae](terrae.md) |
| Contours and topography | [d3 modules](d3.md) contours | trial ([d3 modules](d3.md#what-we-tried)) | [Crucible UI](crucible-ui.md) marching squares | — | [Motiq](motiq.md) luminous-topography (looked at only) |

## Charts and data

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Charts | [visx](visx.md) (styled our way) | trial ([visx](visx.md#what-we-tried)) | [Liquid Charts](liquid-charts.md) flat; [ns-ui](ns-ui.md) halftone bars | [Liquid Charts](liquid-charts.md) glass in the in-app browser or Windows Chrome | — |

## Line art and illustration

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Self-drawing line art (plotter style) | None proven | — | — | — | **#5** [ScrollFX](scrollfx.md); [remotionui](remotionui.md) `pen-plot` |
| Animated spot illustrations | [illos.dev](illos.md) | trial ([illos.dev](illos.md#what-we-tried)) | — | — | — |

## Sound and sound-reactive

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| UI sound | [Soundza](soundza.md) (hit-point timing with `syncMs`) | trial ([Soundza](soundza.md#what-we-tried)) | [soundcn](soundcn.md) | soundcn's Blizzard set | — |
| Sound-reactive visual | [audiocn](audiocn.md) electric waveform on its demo signal (no microphone needed) | trial ([audiocn](audiocn.md#what-we-tried)) | — | — | **#6** [ElevenLabs UI](elevenlabs-ui.md) orb and bar visualizer |

## Video and MP4

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Video (MP4 compositions) | None tried | — | — | — | **#1** [remocn](remocn.md); **#14** [remotionui](remotionui.md); **#15** [Eased](eased.md) demo cursor; [Soundza](soundza.md)'s Remotion component |

## Fonts

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| Sans and mono for pieces | [Geist and Geist Mono](geist.md) | proven in a piece: [Task Toast Stack](https://claude.ai/artifact/PSsdj6epS8p8APQfmsBLaY), [Sonar](https://claude.ai/artifact/7nZQbg1bsq2fbretB7ec5m), [Deployment Deck](https://claude.ai/artifact/JdGfec9yEbNMBW3ZnCmcUy) | — | — | — |
| Pixel mono for HUD, ASCII and block-character pieces | [Departure Mono](departure-mono.md) | trial ([Departure Mono](departure-mono.md#what-we-tried)) | — | — | — |

## Kits and sections

No job here has a pick: a kit is a place to look for a part, not a pick in itself. The standard controls come from [shadcn/ui](shadcn-ui.md) on [Radix UI](radix-ui.md), proven in [Particle Toggle](https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR) and [Deployment Deck](https://claude.ai/artifact/JdGfec9yEbNMBW3ZnCmcUy).

## Tools and directories

| Job | Pick | Evidence | Runner-up | Avoid | Not tried yet |
|---|---|---|---|---|---|
| URL state for variants and presets | [nuqs](nuqs.md) | proven in a piece: [Particle Toggle](https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR) | — | — | — |
| Live tuning panels in lab experiments | [Leva](leva.md) | trial ([Leva](leva.md#what-we-tried)) | — | — | — |
