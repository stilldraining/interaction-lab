---
concept: ASCII threat map hero
post: dakshpixelup-2127364588459200705
author: "@dakshpixelup"
what_it_is: A security-product hero; a living ASCII field of drifting noise bands with dotted contours and pulse rings that drop HUD tags, over a calm headline panel.
kind: Generative
drawn_with: [Glyphs, Dots]
material: [Flat, Glow]
motion_feel: [Smooth]
libraries: [Motion]
status: In review
made: [https://claude.ai/artifact/7nZQbg1bsq2fbretB7ec5m]
analysed: 2026-12-02
thread: local_bb2d0501-6d62-4bb2-9c3d-ad6bf6ff8b09
slot: none (round 1 is review only; a slot is taken if a round 2 is needed)
---

# ASCII threat map hero

> A security-product hero; a living ASCII field of drifting noise bands with dotted contours and pulse rings that drop HUD tags, over a calm headline panel.

**What it's like to watch:** the top half is a radar screen made of text. Bands of colour slide slowly like weather on a map, their edges traced with strings of coloured beads. Every couple of seconds something is "found": a ring of punctuation bursts out from a point and widens, and a little tag pops up beside it ("NEW HOST api-7"). Below, the headline sits completely still, so the page feels calm and confident while the system works above it.

**Frames:** `reference/x-dakshpixelup-2127364588459200705/media-1/`, `media-2/`, `media-3/` (local only)

**Scale:** 1080×1350 (4:5 portrait). As a web hero, the working size is video px × 0.5, so the poster is 540×675 CSS px. Every size below is at that scale.

## What makes it good

**A live system over a still promise.** The field never stops moving and keeps reporting events, which shows the product working; the headline below never moves, which makes it trustworthy. The field is built from text, so it feels like a terminal, not a picture.

## What happens

| # | State or move | What you see | Time | How known |
|---|---|---|---|---|
| 1 | Field drifting | Noise bands (colour vs dark) slide and morph; contours redraw with them | continuous, ~20 px/s | estimated (1 and 10 fps frames) |
| 2 | → event: ring born | At a random spot, a small cluster of `@` and a ring of punctuation glyphs on highlighted cells appear | ~0.1 s | measured (10 fps frames) |
| 3 | → tag pops | A pill tag appears just right of the origin | at birth | measured (frames) |
| 4 | → ring widens | Ring expands, 2–3 cells thick, its colour cooling and fading as it grows | ~1.2 s to ~200 px radius | measured (10 fps frames), radius estimated |
| 5 | → tag fades | Tag dims and goes | ~1.5 s after birth | measured (frames) |
| 6 | Repeats | A new event elsewhere | about every 2.5 s (seen at ~1.0, ~3.5, ~6.5 s in clip 1) | measured (1 fps frames) |
| 7 | Lower panel | Headline, body and footer, completely still | whole clip | measured (frames) |

**Always moving or following the pointer.**

| What moves | How it moves | Speed, period or range | How known |
|---|---|---|---|
| Noise bands and contours | Drift and morph | ~20 px/s | estimated |
| Background glyphs | Faint `+` and `×` cells shimmer slightly | subtle | estimated |
| Word fragments | Clusters of repeated letters (`tt`, `ss`, `ww`, `kk`, `oo`) sit just off the contours and move with them | — | measured (frames) |

**Not shown in the clip.**

| Situation | What we'll make it do | Why that choice |
|---|---|---|
| Pointer | A click or tap on the field triggers an event ring there, with a random tag | Natural interaction for a hero; the clip has no pointer |
| Looping | Seamless loop; events on a seeded schedule | Poster clip |
| Narrow screens | The field crops; the panel text reflows | Web hero |
| Reduced motion | The field freezes on one frame; tags still appear without the ring | Standard practice |

## Properties

### Content

| Where | Exact content | Stand-in (brands only) |
|---|---|---|
| Wordmark (top left, in a dark box) | Hypen | Nexil |
| Status (top right, mono, two lines) | AI PENTEST AGENT / ALL AGENTS ONLINE | |
| Code snippet in the field (faint mono, spaced) | `def detect_threat(network):` / `for node in network:` / `if node.risk_score > 0.8:` / `flag(node)` / `isolate(node)` / `return CONTAINED` (the `return` line is partly overdrawn by contour dots) | |
| Spaced word in the field | ( n e t w o r k @ ) | |
| Event tags | ■ NEW HOST  api-7 · ■ EXPOSURE FOUND · ■ AGENT ATTACHED · ■ FIX READY · ■ ASSET FOUND  1,284 | |
| Violet: eyebrow / headline / body | // RECON · ATTACK SURFACE / **Every exposure,** found first. / Hypen finds every system you expose to the internet, then attacks it daily so you see it first. | Hypen → Nexil |
| Orange: eyebrow / headline / body | // EXPLOIT · VERIFIED FINDINGS / **Threats found.** Breaches stopped. / Agents map your attack surface, exploit what's real and ship the exact fix, before anyone else finds it. | |
| Grey: eyebrow / headline / body | // SECURITY · CONTINUOUS PENTEST / **Attacked daily.** Fixed by morning. / Hypen's AI agents attack every internet-facing system you own, every day, and hand back verified fixes. | Hypen → Nexil |
| Footer | RECON · EXPLOIT · VERIFIED FIX (left), HYPEN (right) | HYPEN → NEXIL |

### Source assets

| Asset | What it is | How it maps to what you see | How known |
|---|---|---|---|
| Band noise | Smooth 2D noise drifting in time | Above a threshold = coloured band; below = dark | estimated |
| Contours | Iso-lines of the same noise at the threshold | Traced as round dots on the cells they cross, coloured along a gradient (pink → lavender → blue → cyan → yellow-green) | estimated |
| Glyph sets | Background `+`/`×`; ring punctuation `[ ] { } % $ & @ # ? < > / ; = !`; letter pairs | Background fill; ring cells; fragments near contours | measured (frames) |
| Fonts | A light grotesque for the headline (Inter Tight or similar); a monospace for everything else (JetBrains Mono or Geist Mono) | | estimated |

### Behaviour

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Events | S | The field "finds" things: ring plus tag, on a schedule | every ~2.5 s | measured |
| Split layout | S | Live field on top, still message below | field ~59%, panel ~41% of the height | measured |

### Layout

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Glyph grid | S | Monospace cells across the field | pitch ~8.5 px (~63 columns) | measured (counted) × 0.5 |
| Field | S | Top of the poster, full width | 540×400 | measured × 0.5 |
| Hairline frame | F | Thin vertical and horizontal rules with `+` marks at crossings, over both halves | verticals at x ≈ 31, 371, 509; horizontals at the field's bottom and above the footer | measured × 0.5 |
| Wordmark box | F | Top-left, dark box | ~70×28, text ~12 px | estimated |
| Panel text | S | Left-aligned at the left rule | eyebrow ~7 px mono; headline ~45 px, two lines, tight leading (~1.0); body ~11 px, ~1.4 leading, ~290 px wide | measured × 0.5 (sizes), estimated (leading) |
| Tags | F | Small pills with a square bullet | ~70×10, mono ~5 px caps | estimated |

### Motion

- **What drives what:** time drives the field noise; a scheduler drives events, each with its own clock (ring radius, tag opacity).

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Field drift | F | Slow, smooth | ~20 px/s | estimated |
| Ring expansion | F | Quick at first, slowing, fading as it goes | ~1.2 s, ease-out | measured (timing), estimated (curve) |
| Tag | F | Pops in, holds, fades | in ~0.1 s, hold ~1.2 s, out ~0.3 s | estimated |

### Material

- **Depth:** flat. The panel and the dark bands have a fine paper-like grain.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Violet bands | F | Purple with grain, over near-black | ~#5a2a7a on ~#160f1c | estimated |
| Orange bands | F | Vivid orange-red over dark grey-green | ~#ff5a10 on ~#2a2e2a | estimated |
| Grey bands | F | Mid grey over charcoal | ~#4a4a4c on ~#1c1c1e | estimated |
| Contour dots | F | A rainbow-pastel gradient along each line | pink #ff6fb0, lavender #b08cff, blue #7aa8ff, cyan #6fe0e8, yellow-green #d8e88a | estimated |
| Ring cells | F | Glyphs on cell-sized highlight squares in the ring's colour (pink, steel blue or yellow-green), fading as it grows | — | measured (frames) |
| Tags | F | Solid pastel pills, dark text | lime ~#c6e07a, pink ~#ff6fc0, cyan ~#5fd8ec | estimated |
| Panel | F | Near-black with grain | ~#121212 | estimated |
| Headline | F | First line near-white, second line mid grey | ~#f2f2f2 / ~#8a8a8e | estimated |
| Rules and crosses | F | Hairlines in dim grey; one `+` near the eyebrow in the colourway's accent | — | measured (frames) |

### Drawn with

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Glyph cells | S | Everything in the field sits on the monospace grid | — | measured (frames) |
| Dots on the grid | S | Contours are drawn as dots in cells, not lines | dot ~6 px | measured × 0.5 |

**How the marks move.**

| Phase | What the marks do | Values | How known |
|---|---|---|---|
| Drift | Band and contour cells change as the noise moves | continuous | estimated |
| Ring | Cells within the ring's band switch to punctuation on highlights | band 2–3 cells | measured (frames) |
| Fade | Ring cells lose highlight and brightness with radius | over ~1.2 s | estimated |

### Sound
No audio track.

## How it's built

| Part | Library or technique | How sure | What gave it away |
|---|---|---|---|
| Glyph field and bands | **textmode.js** (per-cell GPU logic on WebGL2), or our own Canvas 2D like the ASCII Field | strong | Monospace glyph field over noise; seen running in `/lab/textmode-js`, and our ASCII Field is the same family |
| Contours | **d3 modules** (`d3-contour`) for the iso-line, then light the grid cells it passes through as dots, coloured by position along the line | strong | Catalogue: live vector contours at 2.3 ms/frame in our lab |
| Pulse rings | **Custom:** a list of rings; each frame, cells whose distance from the origin is within the ring band take a punctuation glyph and a highlight | guess | Crucible's sonar has rings, but as lines, not glyph cells |
| HUD tags | **Motion**: DOM pills placed at the event cell, fade and scale in and out | strong | Plain DOM over the canvas |
| Panel, rules and grain | Plain DOM and Tailwind; grain from an SVG noise filter or Paper's grain | guess | |
| Semantics and focus | The panel is real text (an `h1`, `p` and nav links); the field is decorative (`aria-hidden`) | | |
| Where state lives | Seed and time; the colourway as a variant (nuqs `?colourway=`) | | |

**Sent to the Libraries thread:** nothing needed.

## What a remix keeps and changes

- **Keeps (structure):** a monospace field of drifting noise bands with contours drawn as dots on the grid; events that send glyph rings out from a point and drop a tag; a still headline panel under the live field; a hairline frame tying the two together.
- **Changes (feel):** the colourway, the glyph sets, the contour gradient, the tag colours and texts, the copy, the type, the grain, the speeds and event cadence.

## What we made from it
### Handover (Making, 2026-12-03)

> **Superseded 2026-12-03 (Main, rollout step 0).** The state is unchanged: the remix "Sonar" (round 1) is published and waits for the user's verdict in this thread (NOTES step 18). Its libraries line is corrected to Motion only (the code imports nothing from textmode.js or d3); it also uses `hash` from `components/green-dot-terrain/noise.ts`, which gets copied into this piece in rollout step 1. This line and the new brief (`docs/briefs/piece.md`, once rewritten) beat everything below it in this Handover.

**Verdict log:**
- 2026-12-04, user, round 1 (no reviewer check; built before the gate): "This remix is okay, however, what I would like to do instead is replicate the three references. So it might make sense for you to start the process from the beginning, referencing these MP4s that I downloaded and saved locally (the part that is the beginning of your brief), then follow the rest of your brief for replication tasks)". The replica is its own piece, `threat-map-hero` (record `threat-map-hero.md`), made from all three clips.

**Where the code lives:**
- `app/sonar-hero/page.tsx`.
- `components/sonar-hero/`: a Canvas 2D glyph field, with Motion for the tags. It uses `components/green-dot-terrain/noise.ts`.
- Colours: `--sonar-*` in `app/globals.css`.

**State:**
- **The remix "Sonar"** (https://claude.ai/artifact/7nZQbg1bsq2fbretB7ec5m) is **In review** with the user.
- It was built before the blind-table and review-gate method existed. For a remix, the gate judges structure and whether the feel holds together, not a 1:1 match.

**Still different from the clip (structure):** see "Fell short" above:
- the letter-pair fragments by the contours aren't drawn;
- the bead colours shift by position, not along each line;
- there's one colourway against the clip's three;
- the per-frame redraw of every glyph hasn't been profiled on a slow machine;
- (found 2026-12-03 by this thread, clip states 01/07/17 against an 8 s capture of the export) the band shape: the clip's bands are 2–3 wide, smooth ribbons running parallel on the diagonal; Sonar's break into many jagged lobes with sharp corners, so there's far more edge and bead line on screen;
- (same check) the bead spacing: the clip's beads have gaps and skip cells; Sonar's run as solid strings.

**Next step:** wait for the user's verdict. If it's "not good enough":
1. Fresh blind looks at the clip's structure. Normal speed matters most for a remix.
2. Compare the remix's structure frame by frame with clip 1.
3. Keep the chosen feel unless the user says otherwise.


### 2026-12-02: remix ("Sonar"), https://claude.ai/artifact/7nZQbg1bsq2fbretB7ec5m

Built at `app/sonar-hero/` and `components/sonar-hero/`. It's laid out at 540 × 675, the clip's size at half scale, and scaled to fit.

- **The feel I went for: bioluminescent deep-sea sonar under dark glass.**
  - **Field:** an abyss of near-black blue-green. The bands are slow teal currents, drawn as soft fog under the glyph grid. Their edges are glowing plankton beads, shifting from cyan to aqua to pale to lavender along each line.
  - **Events:** sonar pings. Each opens from a disc into a ring that grows quickly, then slows. It carries a soap-film sheen, the same family as the task-toast stack's ring, which cools to steel as it fades.
  - **Tags and panel:** tags are small frosted-glass pills. The headline sits on a slab of frosted glass, with the field drifting on, blurred, beneath it.
  - **Copy:** rewritten to listen rather than attack, around the stand-in brand Nexil: "Every exposure, heard first."
  - **Interaction:** clicking the field sends a ping of your own.
  - **Drawn from:** the user's recorded taste (dark and glass; subtle and refined; motion that grows into place) and the reference library (the toast stack's thin-film ring; the green terrain's beaded dot lines).
- **Structure kept, checked against clip 1's frames side by side:**
  - a monospace field (8.5 px grid) of large diagonal noise bands that drift and morph;
  - single bead lines along the band edges, with punctuation gathering just outside them;
  - faint `+` and `×` in the grid;
  - a spaced code snippet in the field;
  - events every 2.5 s, each a disc that opens into a two-cell glyph ring on highlight squares, reaching ~250 px over ~1.5 s and fading, with a tag beside the origin for ~1.2 s;
  - the wordmark top left and the status top right;
  - the still panel over the bottom 41% (eyebrow, two-line headline in two tones, body, footer);
  - the hairline rules at the clip's positions, with `+` at the crossings and one accent `+` by the eyebrow;
  - a fine grain.
- **Fell short, still different:**
  - The clip's letter-pair fragments by the contours (`tt`, `ss`, `ww`) aren't drawn.
  - The clip's bead colours run along each line; ours shift by position across the field, so neighbouring lines share colours more than in the clip.
  - Ours has one colourway; the clip shows three (violet, orange, grey).
  - The canvas redraws every glyph each frame. It was smooth here, but hasn't been profiled on a slow machine.
- **What it took:** the first field was too busy (small, fragmented bands with doubled bead lines). Large, single-octave noise stretched along the diagonal, a soft fog fill instead of cell blocks, and one bead line per edge brought it back to the clip's structure.
- **Learned about libraries:** none new. Motion for the tags; the rest is Canvas 2D and the noise module from the green dot terrain.
