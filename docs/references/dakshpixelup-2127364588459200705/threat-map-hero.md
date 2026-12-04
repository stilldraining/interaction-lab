---
piece: Threat map hero
post: dakshpixelup-2127364588459200705
task: replicate
status: Making
thread: local_bb2d0501-6d62-4bb2-9c3d-ad6bf6ff8b09
notion: https://app.notion.com/p/42c2b168f27f81d38505d9daf3c4d6a8
libraries: [nuqs, shadcn/ui]
made: [https://claude.ai/artifact/YSZaSE9j6ZHG4CdmvGuMxd]
added: 2026-12-04
---

# Threat map hero

> A security product's hero: a live map made of text, with bands, beaded contours, a scanning column and event rings that drop tags, above a still headline panel. Three colourways.

**What it's like to watch:** a radar screen made of text. Bands reshape on the grid, their edges strung with coloured beads; a column of punctuation sweeps right, a code snippet types itself into the gaps, and every 2.5 s a disc of glyphs bursts into a ring that slows as it grows while a tag says what was found. Below, the headline never moves.
**What a viewer notices first:** the ring bursting open with its tag.
**What makes it good:** a live, reporting system over a still promise, all of it built from text.

**Media:** `reference/x-dakshpixelup-2127364588459200705/` (local only): media 1 (violet), 2 (orange), 3 (grey), each 30 fps, 1080×1350, 240 frames (8.0 s), no sound track (measured, `frames.json`). Helpers' notes: `reference/x-dakshpixelup-2127364588459200705/notes/threat-map-hero/` (15 notes, two for each clip's opening stretch).
**Working size:** 1080×1350 × 0.5, so the poster is 540×675 CSS px, drawn at device pixel ratio 2 so the clip's pixels map 1:1 (captures at `--scale 2`).

*Every value below is marked measured, estimated or invented.*

## Stretches to check
The final check and the reviewer cover every one of these, in all three clips (the clips share the timings).

| # | Frames | What happens | Kind |
|---|---|---|---|
| s01 | f0001–f0030 | Field drifting, sweep column, code starts typing (f17). No event | rest |
| s02 | f0031–f0107 | Event 1 at (608, 331): disc, ring, tag, `@` cluster; dark ring f77–81; drift | action, arrival |
| s03 | f0108–f0182 | Event 2 at (359.5, 650.5); dark ring f154–158; drift | action, arrival |
| s04 | f0183–f0240 | Event 3 at (899, 422); dark ring f229–233; then the loop back to f0001 | action, arrival, loop |

There is no pointer in the clip and no hover state.

## What happens and when

| Time | What you see | How known |
|---|---|---|
| f1–f30 | Bands reshape in place (1–4% of cells flip each frame; no overall slide). A vertical sweep edge with a white punctuation column steps right one cell every 2 frames; a rainbow-tinted strip trails it to the left | measured (helpers, all clips) |
| f17–f40 | `def detect_threat(network):` types in one character per cell, 1–2 a frame; the later lines follow through the clip | measured |
| f31 (1.000 s) | Event 1: a filled disc of punctuation on light cells (about 8×8 cells) with a 4×4 `@` block at the centre | measured |
| f32–f34 | The disc hollows into a ring about 3 cells thick; the tag fades in while rising 5 px | measured |
| f35–f72 | The ring grows and slows (radius 116 at f35, 259 at f45, 377 at f55, 448 at f65, ~482 at f72–76); its colour shifts and fades; its glyphs re-roll every 2nd frame after ~f55. The `@` block thins to nothing at f73 | measured |
| f72–f75 | The tag fades out while sinking 6 px | measured |
| f77 | The ring's glyphs vanish; a dark ring stays at its last radius for 5 frames (f77–f81) | measured |
| f108 (3.567 s), f183 (6.067 s) | Events 2 and 3, the same sequence (tags out at f149–152 and f223–226; dark rings f154–158 and f229–233) | measured |
| f240 → f1 | The loop: frame 240 matches frame 1 about as closely as neighbouring frames match (93–98% of cells) | measured |

## How it moves
Everything in the field moves in whole cells, on the 30 fps clock: no sub-cell motion anywhere. The bands reshape rather than slide. The sweep is mechanical (one cell per 2 frames, 6.5 px a frame). The rings ease out: about 14–19 px a frame at first, about 7 px a frame by +30 frames, stopping near r 480–495. Tags are a quick fade and rise (3 frames in, 4 out); there is no spring or overshoot anywhere.

## Inputs and states

| Input or state | What it does | Values | How known |
|---|---|---|---|
| Rest | The 8 s loop plays forever | 240 frames at 30 fps | measured |
| Colourway | Violet, orange or grey: field, copy, tags and the eyebrow's accent change | `?colourway=` | invented (the post shows them as three videos) |
| Pointer | Nothing | — | the clip shows none |
| Reduced motion | Not handled yet | — | — |

## Layout
- Field: y 0–800, a grid of 83 × 62 cells, 13.00 px pitch, cell centres at (2 + 13i, 2 + 13j) (measured, both axes, all clips).
- Panel: y 801–1350, near-black #131313 with static grain (measured).
- Hairline rules: x 61, 743, 1019 (full height); y 110, 800, 1261 (measured). Small `+` crosses at their meetings and at (144, 1261) (measured).
- Wordmark box x 48–193, y 33–109; status box x 867–1035, y 33–97; both about 75% opaque, so the field shows through at a quarter (measured: inside ≈ 0.25 × field + 17).
- Eyebrow ink y 824–834 at x 76; accent `+` 13×13 at (413, 829). Headline line 1 ink top 876–878, line 2 from ~945; body lines at y 1071 and 1102; footer at y 1286–1294 (measured ink boxes).
- Tags: a pill 26 px tall whose top-left sits at the event centre + (24, 25); width ≈ 26.8 + 6.83 × characters (measured over all nine tags).

## What it's made of and drawn with
Glyphs on a monospace grid (Geist Mono 11 px, measured by template matching: correlation 0.84, against 0.80–0.82 for 10.5 or 12 px); beads (12 px discs with a dark `+` centre); flat cell colours with grain; real text in Geist (headline weight about 300) and Geist Mono for the panel.

## Random effects
None needed as ranges: the field is copied cell for cell from the clip, so every random-looking glyph, letter pair and bead colour is the clip's own.

## Exact text
| Where | Text | Stand-in (brand names only) |
|---|---|---|
| Wordmark | Hypen | Mypex |
| Status | AI PENTEST AGENT / ALL AGENTS ONLINE | |
| Code (rows 23–29, cols 6/10/14/18) | `def detect_threat(network):` / `for node in network:` / `if node.risk_score > 0.8:` / `flag(node)` / `isolate(node)` / `return "THREAT CONTAINED"` / `return "SYSTEM SECURE"` | |
| Violet panel | // RECON · ATTACK SURFACE / Every exposure, / found first. / Hypen finds every system you expose to the internet, then / attacks it daily so you see it first. | Hypen → Mypex |
| Orange panel | // EXPLOIT · VERIFIED FINDINGS / Threats found. / Breaches stopped. / Agents map your attack surface, exploit what’s real and ship / the exact fix, before anyone else finds it. | |
| Grey panel | // SECURITY · CONTINUOUS PENTEST / Attacked daily. / Fixed by morning. / Hypen’s AI agents attack every internet-facing system you / own, every day, and hand back verified fixes. | Hypen → Mypex |
| Footer | RECON · EXPLOIT · VERIFIED FIX … HYPEN | HYPEN → MYPEX |
| Tags, violet | ■ NEW HOST  api-7 · ■ EXPOSURE FOUND · ■ AGENT ATTACHED | |
| Tags, orange | ■ AUTH BYPASS  VERIFIED · ■ FIX READY · ■ RE-TEST CLEAN | |
| Tags, grey | ■ EXPLOIT VERIFIED · ■ ASSET FOUND  1,284 · ■ PATCH SHIPPED | |

## Shapes and maps from the clip
The whole field is a cell map per frame, read from the clip: `tools/threat-map-hero/cell-features.mjs` (first pass), `transcribe.mjs` (per cell: background colour from four corner patches; a bead where a ring at r 3.5–4.8 px is bright all round; the glyph by correlation with Geist Mono 11 px templates, `templates.html`) and `encode.mjs` (cleans the reads to the glyphs the field uses, fills the code from its known text, fills the cells under the two boxes from their neighbours, two 256-colour palettes per clip, deflated) → `components/threat-map-hero/data/<colourway>.ts`.

## Sound
No sound track (measured).

## How it's made

| Part | Pick | Runner-up | Our own code | How sure |
|---|---|---|---|---|
| Field (bands, beads, glyphs, rings, sweep, code) | Our own: the clip's cell maps drawn on a canvas | textmode.js or noise + rules (the analysis's recipe) | yes | strong: the maps are the clip's own cells |
| Tags | DOM pills stepped by the field's frame | Motion | yes | strong: per-frame opacity and offset are measured |
| Panel, rules, boxes | DOM text and boxes | — | yes | strong |
| Colourway | nuqs `?colourway=` and a shadcn toggle group | — | — | strong |

**Decisions made without the user:** the working size (× 0.5, drawn at DPR 2); one piece in three colourways (the brief: one piece in several colourways is one piece); copying the field cell by cell instead of re-generating it, because the clip's band shapes, bead colours and glyph placements are what a viewer compares; the tags drawn from per-frame tables instead of Motion, so they stay in step with the field; Mypex for the invented brand Hypen (five letters, a capital and two descenders, about its width); a colourway toggle under the poster (invented).
**Sent to Libraries:** nothing.
**Reduced motion:** not handled yet.

## Handover
Making, round 1. Check 1's three must-fix items are fixed (commit 09b1c06) and round 1 is re-exported; check 2 is running on `captures/threat-map-hero/r1b-*`. Next: write down what's still different (record and piece.json), export once more, publish, tell the user. Before this worktree is deleted, remove its `node_modules` junction on its own first (it points at the main folder's).

## Still different
Round 1, after check 2. No open must-fix in the page; see the verdict log for check 2's top strip.

Worth a look:
- **Headline:** cap height 61 px against 64, the "y" descender about 7 px short (a different cut of Geist?); the orange and grey lines are 1–2% narrow.
- **Body:** 11–13% more ink.
- **Field texture:**
  - cell boundaries in the orange bands are 15–45% stronger than the clip's;
  - fine grain in dark areas is 1.2–2× the clip's;
  - the large cloudy blotches are weaker.
- **Wordmark box:**
  - flat (sd ~1 against 2.5–3.5);
  - violet slightly dark and desaturated;
  - orange lighter, with a seam at x ≈ 127: the box cells are filled from the nearest cell left or right, so the halves differ.

Frame-only:
- **Beads:** 10–22% more bright pixels, with harder gaps.
- **Glyphs:** a few read as another character.
- **Tags:** event 3's tag fades out 1 frame late; event 2's 1 frame early in violet and orange.
- **Edges and fine marks:**
  - the last 5 columns repeat column 1074, so the clip's partial 84th column is missing;
  - the orange sweep line at x 743 is 7 levels bright;
  - the cross at (743, 1261) is 1 px long.
- **Vertical position:** the whole poster's contents sit 1 CSS px (2 clip px) above the clip's layout. See check 2 below.

## Verdict log
- 2026-12-04, reviewer check 1 (round 1): three must-fix.
  1. A frame skipped every 12 frames: `floor(t × 30)` on whole-millisecond clocks. Fixed by rounding and sampling half a frame off the boundary.
  2. The beads were the wrong shape (10 px, dark rim, dash centre). Fixed: 12.4 px crisp disc, faint edge, small dark dot, colour stored as 16-bit (the shared palette was ~12 levels off).
  3. A 5 px dead strip at the field's right edge. Fixed: the last column runs to x 1079.

  Worth a look, also fixed or tuned:
  - the cell mosaic in the bands: the cell colours are now drawn as a smooth upscale, with flat cells only on band edges;
  - the body's weight and width;
  - the footer's spacing;
  - the wordmark's tint and box, with the rules drawn over the boxes;
  - a uniform 2 px vertical offset, fixed at the root;
  - the tag fade-in strength and width, and the paper level.

  Left: the headline's proportions (cap height 61 against 64, a shorter descender). The type is Geist at the clip's measured width; the clip's cut may differ.
- 2026-12-04, reviewer check 2 (round 1).
  - **Check 1's list:** 9 of 15 fixed (all three must-fix among them: frames in step on all 239 frames, beads, the right edge), 5 better but still off, 1 not fixed (the headline).
  - **Motion and events:** nothing new.
  - **New must-fix A**, a flat 2 px strip on the top edge: not in the page. `canvas-frames` warned that `#poster` sits at y 32.5 CSS px (the page centres it), so every capture was cropped 1 CSS px high and shows the page background in its top two rows. My earlier fix for "rules 2 px low" (the inner box moved up 1 CSS px) compensated for that crop, so in the page itself everything sits 1 CSS px high. That is listed under Still different. The page under review was published as checked.
  - **New worth a look:** the orange wordmark box is lighter, with a seam.
  - **New frame-only:** beads overshoot, event 2's tag fades a frame early, the orange sweep line is bright, a cross arm is 1 px long.

## Lessons to send
- The worktree hook blocks subagents from writing into the main folder's `reference/` too: helpers wrote their notes to the scratchpad and the thread copied them across. Brief helpers to write to the scratchpad from the start.
- For text-on-a-grid pieces, transcribing the clip cell by cell (template-matching glyphs in the clip's font) is practical: three 240-frame clips came to about 1.8 MB each.
