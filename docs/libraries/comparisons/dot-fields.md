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

*(Filled in after the runs.)*
