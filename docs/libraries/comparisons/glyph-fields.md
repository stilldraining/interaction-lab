# Comparison: glyph and ASCII fields, against the violet glyph web

*Libraries thread, 3 December 2026.* The second test of the method in [DEFINITION.md](../../DEFINITION.md), "Choosing which libraries make it 1:1". Reference: dakshpixelup's violet glyph web ([concept](../../references/dakshpixelup-2122713964056637514/violet-glyph-web.md)). It hasn't been made yet; our earlier try is `/lab/glyph-web` (textmode.js). The side-by-side frames stay local.

## Fixed before building

These were set in the agents' shared brief before any candidate was built. The brief and the frames are local; this file was written with the results.

- **The moment:** 1.00 to 1.95 s of the clip, **19 frames at 20 fps**: enough for the glyphs' re-rolls and the web's drift.
- **Rendering, identical for every candidate:** headless Chrome 158 on Vulkan, 1080 × 1350 CSS px at scale 1. The page clock is frozen before load and stepped every 50 ms.
- **Time allowed:** **45 minutes and about 70 tool calls** for every candidate, each built by a fresh agent with the same brief. That includes "write it ourselves" (Canvas 2D), whose agent didn't see our textmode try.
- **The defining property, measured first:** on the clip's 21 px cell grid, by colour:
  - **lit:** the share of cells holding a glyph;
  - **colour mix:** violet, pink and teal among lit cells;
  - **strands:** lit cells with 2 or more lit neighbours;
  - **flicker:** lit cells whose glyph changes between frames;
  - **drift:** lit-mask overlap, first frame against last.
- **Then a blind review:** a fresh reviewer saw five sheets and full-size frames under random letters, with the reference on top.

## Ruled out at screening

- **Morphiq:** its glyph and dither items (`ascii-field`, `bitmap-noise`) need GSAP, which isn't installed and which we rejected. Reading their source: `ascii-field` draws one-colour ASCII that scrambles only under the cursor, and `bitmap-noise` draws one-colour 1-bit dither. Neither takes per-cell input, so it can't make the web even with GSAP.

## Results

| Candidate | lit | violet / pink / teal | strands | flicker | drift | Blind review |
|---|---|---|---|---|---|---|
| **Reference** | 21.4 | 71 / 15 / 14 | 87 | 78 | 0.35 | — |
| **Ours, Canvas 2D (same budget)** | 22.5 | 73 / 12 / 15 | 87 | 74 | 0.35 | **1st, 7/10** |
| [textmode.js](../textmode-js.md) | 19.3 | 70 / 15 / 15 | 93 | 83 | 0.52 | 2nd, 5/10 |
| [dotgrain](../dotgrain.md) ASCII | 22.0 | 72 / 18 / 10 | 90 | 22 | 0.19 | 3rd, 4/10 |
| [ns-ui](../ns-ui.md) ASCII dither | 21.1 | 77 / 12 / 11 | 76 | 75 | 0.23 | 4th, 3/10 |
| [Yi UI](../yiui.md) glyph-field | 0.6 | — | 0 | 0 | 0.05 | 5th, 2/10 |

**The winner, "strong (won comparison)": our own Canvas 2D**, drawing each mark as a shape.
- **What won it:** the reviewer put it first on the marks, which matter most. Its solid, outlined and hatched squares, brackets, slashes and dots are hard-edged, about the right size, and mixed in colour within strands. It's also the only candidate within a few points of the reference on every number.
- **Where it fell short:** its strands are blotchier and more grid-bound than the clip's loops, pink and teal look sparser, and its hatching leans the wrong way.

**For a glyph field whose marks are geometric shapes, draw them ourselves on a canvas, not with textmode.js or an ASCII kit, because those draw font characters.**
- **textmode.js** had the best web and shimmer (all on the GPU, zero JavaScript per frame). But its marks came from its bundled pixel font: brackets as the letters r, 7, L and J, hatching as checker blocks.
- **The way to flip the result:** textmode.js would take it with a font whose glyphs are exactly these shapes. That's a font to draw, not a library to add.
- **For fields of real characters** (ASCII, code rain), textmode.js stays the pick.

**Not this:**
- **dotgrain:** a glyph and its colour follow the smooth noise value, so strands come out in one colour each, as runs of identical characters, and they barely flicker (22 against 78). Speed and flicker are tied: raising one moves the web faster.
- **ns-ui:** it draws only its ASCII ramp (`.:-=+*#%@`) in one dimmed colour per layer. There are no shapes, and pink and teal come out off-hue.
- **Yi UI glyph-field:** it scatters glyphs uniformly at random, with no web input, at a random 18–73% opacity on non-square cells, and on its own clock.

**Against what was built:** no piece has shipped. Our earlier textmode.js try (`/lab/glyph-web`) came second, so a replica should start from the Canvas 2D winner, `app/lab/compare/glyph/ours/`.

**On the method:**
- The numbers and the blind review agreed on the top two and on the order of the rest.
- The colour-exact measure undercounts candidates that fade or tint their marks (Yi UI, ns-ui). Their low scores are partly the measure, but the reviewer saw the same faults.
- No agent needed more than 40 tool calls, so the time cap didn't decide anything here.
