# Comparison: dot, dither and pixel fields, against the green terrain

*Libraries thread, 3 December 2026.* The first of three comparisons that test the method in [DEFINITION.md](../../DEFINITION.md), "Choosing which libraries make it 1:1", on a piece Making has already built. Reference: dakshpixelup's green dot terrain ([concept](../../references/dakshpixelup-2122713964056637514/green-dot-terrain.md)). The side-by-side frames stay local.

## Fixed before building

- **The moment:** 0.60 to 1.55 s of the clip: the whole first flash (it enters at 0.72 s, peaks near 1.15 s and drains), with the map and twinkles around it. Captured as **19 frames at 20 fps**.
- **Rendering, identical for every candidate:** headless Chrome 158 on Vulkan, 1080 × 1350 CSS px at scale 1. The page clock is frozen before the page loads, so time 0 is the page's start; then the clock steps to 0.60 s and one frame is taken every 50 ms. The script is `capture.mjs`, local with the frames.
- **Time allowed:** every candidate gets **45 minutes and about 70 tool calls** of a fresh agent with the same brief. That includes "write it ourselves": a fresh agent writes it in Canvas 2D without seeing Making's code.
- **The defining property, measured first:**
  - **The map.** Every cell of the clip's 80 × 100 grid (13.5 px pitch) is classified by colour into water, mint shoreline, mid, dark, small, white and yellow, then averaged over the 19 frames.
  - **The flash.** White coverage per frame: the curve the flash draws over time.
- **Then a blind review:** a fresh reviewer agent sees the candidates' frames unlabelled, in shuffled order, next to the reference, and ranks them.

## Candidates

| Candidate | What it's asked to use |
|---|---|
| Shipped | Making's build, `components/green-dot-terrain/` (Canvas 2D), as it is |
| Ours, same budget | A fresh Canvas 2D build from the concept's spec, without Making's code |
| [Paper shaders](../paper-shaders.md) | `Dithering`, or its own GLSL on `ShaderMount` |
| [dotgrain](../dotgrain.md) | its dot and dither items |
| [Doto UI](../doto-ui.md) | its dot canvas and dot primitives |
| [Crucible UI](../crucible-ui.md) | its Bayer stipple field |
| [Componentry](../componentry.md) | its dither and dot items |
| dots-engine | its dot items (new registry, 3 December) |

**The rule for libraries:** the library must draw the marks. Our code may compute what each cell shows (land or water, which tone) only where the library takes that as input. Where it can't, the candidate uses the library's own controls, and that limit is a result.

## Results

**Measured** on the reference's cell grid (shares are % of cells, averaged over the 19 frames; flash error is the mean distance from the reference's white-coverage curve, in points), then **judged blind** by a fresh reviewer.

| Candidate | water / mint / mid / dark / small | Flash peak | Flash error | Blind review |
|---|---|---|---|---|
| **Reference** | 46.4 / 10.1 / 11.5 / 9.5 / 10.6 | 7.7% at f12 | — | — |
| **Shipped** (Making's Canvas 2D) | 43.9 / 9.8 / 7.6 / 12.4 / 15.1 | 8.1% at f12 | 0.60 | **1st= , 8/10** |
| [dotgrain](../dotgrain.md) (on Making's map) | 43.9 / 9.9 / 7.7 / 12.5 / 15.1 | 7.1% at f12 | 0.78 | **1st=, 8/10** |
| [Doto UI](../doto-ui.md) (forked dot canvas) | 46.0 / 11.6 / 12.1 / 9.1 / 10.8 | 8.0% at f10 | 1.02 | 3rd, 7/10 |
| dots-engine | 46.6 / 10.2 / 12.3 / 10.2 / 11.8 | 7.6% at f11 | **0.51** | 4th, 6.5/10 |
| Ours, same budget (Canvas 2D) | 45.0 / 14.7 / 11.2 / 9.5 / 11.0 | 7.7% at f13 | 0.93 | 5th, 6/10 |
| [Paper shaders](../paper-shaders.md) (own GLSL on `ShaderMount`) | 47.8 / 13.3 / 6.6 / 5.3 / 18.3 | 7.1% at f7 | 1.23 | 6th, 5/10 |
| [Componentry](../componentry.md) (on Making's map) | 43.9 / 9.9 / 7.7 / 12.5 / 15.2 | 13.8% at f13 | 3.07 | 7th, 3.5/10 |
| [Crucible UI](../crucible-ui.md) stipple | 35.8 / 6.2 / 25.5 / 27.1 / 0.2 | 9.9% at f13 | 1.25 | 8th, 1.5/10 |

**Two agents took the land map from Making's code** (dotgrain and Componentry: allowed, since the library still draws every mark). Their maps match the shipped one, so in the review they differ only in how the marks are drawn.

**The winner, "strong (won comparison)": our own Canvas 2D, as shipped.**
- **The tie:** it shared first place with dotgrain, which drew the same map almost identically. The reviewer gave dotgrain a slight edge on the flash's dithered edge, from its blue-noise pattern.
- **What dotgrain cost to get there:** about 12 stacked layers (one per colour and size), a CSS mask to make its square marks round, and a new image decoded every frame.
- **For a dot map with several tones and sizes, use our own Canvas 2D, not dotgrain:** dotgrain draws one colour per layer, in square marks, from images. **Borrow its idea instead:** a blue-noise threshold for the flash's dithered edge.
- **Against what Making shipped:** the comparison agrees with it. The reviewer flagged one thing to check: its mint shoreline often reads one dot wide, where the clip's is 2–3. The cell shares put mint at 9.8% against 10.1%, so this is about thickness in places, not amount.

**Not this:**
- **Paper shaders:** its stock `Dithering`, `DotGrid` and `HalftoneDots` take no per-cell input. With our own GLSL on `ShaderMount` it drew round dots, but at equal budget the interiors came out dark and the flash was blobby, clean-edged and early. That's Paper as a canvas for our GLSL, not as a dither library.
- **Doto UI:** its dot canvas is a fixed 232 × 288 widget with its own glyph and no props. It had to be forked into what is effectively plain canvas dots, so nothing about it would show in a clip.
- **dots-engine:** the closest flash curve of all (0.51), round dots and good shares. But it bakes a scene ahead of time, which blocked the page for about 10 s and limits the loop to about 1.7 s. Its flash came out solid with a hard edge, and its twinkles were too dense.
- **Componentry:** `dithered-logo` draws square tiles from an image, one colour per instance. Updates arrive in pairs, a frame late.
- **Crucible UI:** `stipple` draws square Bayer blocks over its own drifting noise. It takes no map, so there are no coastlines and the flash isn't held to land.

**On the method:**
- **Measure and review agreed** on the order, except dots-engine: best on the numbers, 4th by eye. Its flaws (a hard flash edge, too many twinkles) are visible but not measured, which is why both steps are needed.
- **Equal budget held,** at 45 minutes and about 70 tool calls. No agent needed more than 47 calls.
