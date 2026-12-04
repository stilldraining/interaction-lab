---
concept: Deployment deck
post: stoicdesignn-2127646050039267684
author: "@stoicdesignn"
what_it_is: A build shown as a deck of stage cards; each stage fills an LED bar in its own colour, then folds into a thin row on top, ending in a "Deployed" summary or a red failure.
kind: Interface
drawn_with: [Plain UI, Dots]
material: [Matte, Glow]
motion_feel: [Smooth]
libraries: [Motion]
status: In review
thread: local_a9ac9fd7-cfdb-416d-84b1-388a5fc76a73
slot: none (freed 2026-12-03; paused, next step is publish as it stands)
made: [https://claude.ai/artifact/JdGfec9yEbNMBW3ZnCmcUy, https://claude.ai/artifact/JkFw2xGUhs4HzuwJHb9Xbq, https://claude.ai/artifact/8wQEgXoeX8wagQ13QfTyRJ]
analysed: 2026-12-02
---

# Deployment deck

> A build shown as a deck of stage cards; each stage fills an LED bar in its own colour, then folds into a thin row on top, ending in a "Deployed" summary or a red failure.

**What it's like to watch:** a deploy you can actually feel progressing. The front card's bar is a grid of tiny LEDs that fills in the stage's colour, with a chevron shimmer running through it like data flowing. When a stage finishes, its card folds up into a slim row at the top of the deck, leaving a little glow of its colour, and the next stage rises in. At the end, the deck settles into a "Deployed" card with a row of duration chips. Tick "Fail the build next time" and redeploy, and the Building bar turns into red static and stops.

**Frames:** `reference/x-stoicdesignn-2127646050039267684/` (`states/`, `transitions/`, `overview.png`) (local only)

**Scale:** 3272×2160, a zoomed screen recording. Working size is video px × 0.33, so the front card is ~560×130. Every size below is at that scale.

## What makes it good

**Progress you can read at a glance and feel over time.** Each stage gets its own colour, the LED bar makes progress tactile, and finished stages pile up visibly as history on top, so the deck itself is the log. The ending pays it off with a summary of every stage's time.

## What happens

Stages run 2.4, 1.9, 3.8, 4.6 and 2.7 s, as the chips report. Times below are clip seconds, counted at the true 60 fps (corrected in round 2).
- **Run 1:** a pending deck from 0 to 0.167 s, then the bar starts. Folds at 2.683 (Cloning), 4.583 (Installing), 8.383 (Building), 13.000 (Deploying) and 15.717 (Deployed).
- **Run 2:** Redeploy at 18.45 cuts straight to a running Initializing. Folds at 20.867, 22.767 and 26.583; it fails at 29.333.

| # | State or move | What you see | Time | How known |
|---|---|---|---|---|
| 1 | Stage running | Front card: icon, stage name, a counting timer ("0s", "1s"…) and a spinner ring in the stage colour; the LED bar filling; a log line below | the stage's duration | measured (frames) |
| 0 | Pending (clip opening) | Empty bar well, no timer or spinner, timestamp "--:--:--.---" | 0.167 s | measured (round 2) |
| 2 | → log swaps | The log message changes every 1.4 s from the stage's start: the old line blurs up and out, the new one blurs in from 4 px below (timestamp stays) | ~0.17 s | measured (round 2) |
| 3 | → stage done | The bar never fills (it eases out to ~0.72). The next card slides over the front one at once, covering its body, which vanishes in a frame. The old card tips back in 3D (~0.2 s), lifts ~12 px past its new row slot and settles, and shrinks to the row inset. A wash of the stage colour sweeps across the new row, left to right | tilt 0.2 s, lift peaks at 0.2 s and settles by 0.45 s; wash 0.15–0.5 s | measured (round 2, 60 fps) |
| 4 | → next stage rises | The next card appears just under the old one's header, grows to full width and moves into place: +7 → −6 → 0 px while the deck re-centres, or +22 → 0 px when it is full. Its title turns from grey to white; its body stays empty ~0.2 s, then blurs in; its timer starts at 0s | ~0.3 s | measured (round 2) |
| 5 | → finished row settles | The new row shows the stage's duration in mono on the right ("2.4s") | ~0.3 s after the fold | measured (frames) |
| 6 | → last stage done | Deploying folds up as the others; the final card arrives with an empty circle and the total ("15s") | ~0.3 s | measured (20 fps frames) |
| 7 | → summary | Five duration chips blur in one after another, left to right; the circle pops white and a check appears; "Deployed" fades in | chips staggered ~50 ms; done ~0.7 s after the fold | measured (20 fps frames) |
| 8 | → Redeploy enabled | The Redeploy button's label turns from grey to white | at the end of the run | measured (frames) |
| 9 | → Redeploy (second run) | A hard cut on one frame to a running Initializing (no pending state) | at 18.45 s | measured (round 2) |
| 10 | Failure | With "Fail the build next time" ticked: at Building the card turns red, its bar fills with red static, the spinner becomes an ×, and the log reads "Building failed after 2.8s" | at ~29.3 s | measured (by Making) |

**Always moving or following the pointer.**

| What moves | How it moves | Speed, period or range | How known |
|---|---|---|---|
| Filled LEDs | An ordered (4 × 4 Bayer) dither of a 28-cell cosine band per row; the bands drift right while a 7-row wave of offsets travels up the rows: a swaying herringbone. Cells toggle in place | bands ~22 cells/s (~66 px/s); wave 6.3 cells, 1.44 rows/s | measured (round 3) |
| Pulse | A soft pale band runs through the lit cells | every 1.92 s from 0.5 s into the stage; 125 cells/s | measured (round 3) |
| Leading edge | A bright full-height column of cells at the fill edge | moves with the fill | measured (frames) |
| Unfilled LEDs | Dim grey; random cells twinkle brighter | sparse | measured (frames) |
| Spark | As a stage starts, a soft comet in the edge colour, ~7 cells long, sweeps the unfilled cells from the left | ~965 px/s, ~0.55 s | measured (round 3) |
| Spinner | A ~90° arc of the stage colour on a faint track, turning clockwise | 1 turn a second | measured (round 2) |
| Timer | Counts whole seconds | 1 s steps | measured |

**Not shown in the clip.**

| Situation | What we'll make it do | Why that choice |
|---|---|---|
| Redeploy during a run | Disabled until the run ends (the clip shows its label grey during a run) | The clip shows the disabled look |
| After a failure | Redeploy enabled; unticking the box lets the next run succeed | Matches the success path |
| Keyboard | The checkbox and button are focusable; the stage list is an ordered list with a live status line | Skecher's version does this |
| Reduced motion | The pattern stands still (no drift, sway, pulse, spark or twinkle); the fill still grows; stages swap with a fade | Standard practice |

## Properties

### Content

| Where | Exact content | Stand-in (brands only) |
|---|---|---|
| Stage names and icons | Initializing (gear), Cloning (download tray), Installing (package box), Building (layered stack), Deploying (rocket), Deployed (check circle) | |
| Initializing log | 11:34:27.231 Running build in Washington, D.C. (iad1) → Retrieving list of deployment files… | |
| Cloning log | 11:34:29.636 Cloning github.com/acme/storefront (Branch: main, Commit: 3f2… (truncated by the card edge) | |
| Installing log | 11:34:31.542 Running "bun install" → Resolving 1,284 packages… → Linked 1,284 packages in 2.1s | |
| Building log | 11:34:35.352 Running "next build" → Creating an optimized production build… → Compiled successfully → Collecting page data… | |
| Deploying log | 11:34:39.957 Uploading build outputs… → Deploying to 18 regions… | |
| Deployed card | Deployed · 15s · chips: Initializing 2.4s, Cloning 1.9s, Installing 3.8s, Building 4.6s, Deploying 2.7s · log 11:34:27.231 Ready in 15s | |
| Second run | Initializing 11:34:45.415 · Cloning 11:34:47.824 · Installing 11:34:49.729 · Building 11:34:53.535 Building failed after 2.8s | |
| Controls | Redeploy · Fail the build next time | |

### Source assets

| Asset | What it is | How it maps to what you see | How known |
|---|---|---|---|
| Icons | Small filled duo-tone glyphs (gear, tray, box, layers, rocket) | Stage headers and rows | measured (frames) |
| Fonts | A neutral sans (Inter or Geist) for titles and controls; a monospace for timers, timestamps and logs | | estimated |

### Behaviour

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Stage sequence | S | Five stages run in order, each for its own time | 2.4 / 1.9 / 3.8 / 4.6 / 2.7 s | measured |
| History stacks up | S | Finished stages stay as cards behind the front one with only their headers showing; at most three rows show (the oldest stays put and fades as the next row slides over it) | 3 rows; eviction fades ~0.16–0.32 s | measured (round 2) |
| Summary at the end | S | A Deployed card with a chip per stage | — | measured |
| Failure path | S | A checkbox makes the next run fail at Building | — | measured |
| Redeploy | S | Restarts the run when the last one has ended | — | measured |

### Layout

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Front card | S | Wide, short card | 567×131, radius 12 | measured (round 2, ÷ 3) |
| Card padding | F | Comfortable | 15 px sides; header 32 tall | measured (round 2) |
| LED bar | S | Full card width inside the padding, rounded | 536×55.7, 33.7 below the card top, radius ~7; ~179 columns × 16 rows of 2 px cells on a 2.96 pitch | measured (round 2) |
| History rows | S | Thin rows stacked above, each a little narrower going up, as if further back: whole cards scaled down (their titles shrink too) | 29.6 apart; each 10 px narrower per side (scale −3.5 % a level) | measured (round 2) |
| Cards behind | F | One card edge per stage still to come, up to three, peek below the front card | 8.9 px apart; inset ~12/23/31 per side | measured (round 2) |
| Controls | F | Centred below the deck: Redeploy button, then checkbox and label | 58.7 below the front card; button ~89×32 | measured (round 2) |

### Motion

- **What drives what:** a stage clock drives the bar fill, timer and log swaps; each stage change hands over from one card to the next (the next slides over, the old one tips back and lifts into a row).
- **Paths per part:** fitted to the clip's edges and titles frame by frame (round 2); see `deck-config.ts`.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Bar fill | S | Eases out and never fills | p = 0.959·(1 − e^(−1.4u)), u = share of the stage elapsed (~0.72 at the end) | measured (round 2) |
| Hand-over to a row | F | The old card tips back in 3D, lifts past its row slot and settles | tilt ~16° for 0.2 s; lift −12 px at 0.2 s, settled by 0.45 s | measured (round 2) |
| Next card arrives | F | Already over the old card; grows to full width, eases into place; content blurs in after ~0.2 s | ~0.3 s | measured (round 2) |
| Colour wash on a new row | F | A wash of the stage colour sweeps the row left to right and fades | 0.15–0.5 s | measured (round 2) |
| Log swap | F | The old line blurs up and out, the new one blurs in from 4 px below | ~0.17 s | measured (round 2) |
| Summary chips | F | Staggered blur-in | ~50 ms apart | measured |
| Check | F | The outline circle fills white from its centre, then the check shows | fill 0.08 s, from ~0.38 s after the fold | measured (round 2) |

### Material

- **Depth:** the front card is raised over the deck (cards behind and rows above are darker and narrower); the LED bar is a recessed well; the chips are flat outlined pills.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Page | F | Black | #040404 | measured (sampled) |
| Card | F | Charcoal with a faint 1 px lighter border | #161616 | measured (sampled) |
| Bar well | F | Slightly lighter inset, 1 px border, rounded corners | #181818, border #272727, corner radius ~8 px (the border curves over ~23 clip px; round 2's 7 px radius curved over ~16) | measured (round 3, full resolution) |
| Stage colours | F | One per stage, muted rather than saturated | lit cells / edge column: Initializing #4384a1 / #4ab1db · Cloning #7268a5 / #baadea · Installing #a05b80 / #d1709c · Building #a78a41 / #d6b03f · Deploying #489379 / #53c5a1 · failure red #f86370 | measured (round 2), converted to the browser's decode in round 3 (BT.709; the frames had been decoded as BT.601), then the lit colours nudged so the piece, encoded as the clip was (H.264 4:2:0, BT.709), matches the clip's lit-cell means over many frames (it had read up to 18 levels less saturated in Building) |
| Text | F | Title white, rows grey, logs: timestamp white, message grey | title #fbfbfb, row titles #969696, row times #737373, timer #f5f5f5, timestamp #f9f9f9, message #9d9d9d | measured (round 2) |
| Failed card | F | Red border and title, red log message | #f86370 | measured (by Making), converted to the browser's decode (round 3) |

### Drawn with

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| LED cells | S | Small crisp square cells; lit ones all one stage colour; unlit ones behind the edge the colour, dim; ahead of the edge grey #333333 | 180 × 16 cells, pitch 2.952 × 2.958 px (8.855 × 8.875 clip px), cell ~2 px; first column 4 px inside the well's outer edge. Built as 177 × 16 on a whole 3 px pitch (**invented** rounding, so cells land on whole screen pixels) | measured (round 3) |
| Field shape | S | The cell field has rounded corners and fades out at the right | the two left corner cells are absent; the last ~7.5 columns fade linearly into the well (0.94, 0.77, 0.62, 0.51, 0.39, 0.33, 0.18, 0 of full) | measured (round 3, all stages) |
| Red static | F | On failure, filled cells flicker randomly in red | — | measured (frames) |

**How the marks move.**

| Phase | What the marks do | Values | How known |
|---|---|---|---|
| Fill | An ordered dither: each row's density is 0.5 + 0.5·cos(2π(c − x)/28), x = 8.3 + 22.19·t + 6.3·sin(2π(r + 1.44·t)/7 + 3.19) (c column, r row, t s since the stage's bar started); a cell is lit where 16·density beats its standard 4 × 4 Bayer rank + 0.5, the matrix aligned to the grid's first column and row. So bands drift right at ~22 cells/s while a 7-row wave of offsets (amplitude 6.3 cells) travels up the rows at 1.44 rows/s: the herringbone. It restarts with each stage. Unlit cells behind the edge are the well colour 34 % of the way to the lit colour | reproduces 94.7 % of the clip's cells over four stages; ~50 % lit | measured (round 3) |
| Pulse | A soft pale band runs through the lit cells: lit cells go up to 50 % of the way to #b4b4b4, unlit ones 8 % | Gaussian σ 9 cells, 125 cells/s; centre passes column 0 at 0.5 s into the stage, then every 1.92 s | measured (round 3) |
| Edge | The edge column and the three behind it are always lit, shading from the edge colour to the lit colour | 0, 50, 83, 100 % of the way to the lit colour | measured (round 3) |
| Haze | Grey cells ahead of the edge take the edge colour | 18 % at the edge, easing out over ~21 cells | measured (round 3) |
| Glow | The well itself glows in the edge colour around the edge, seen in the gaps between cells | 20 % behind and 18 % ahead at the edge, easing out over ~22 cells each way (gap luma; the clip's gaps behind the edge also take chroma from the lit cells, H.264 bleed) | measured (round 3) |
| Spark | Sweeps the unfilled cells as a stage starts: a soft comet in the edge colour | 327 cells/s (965 px/s); weights 0.1, 0.2, 0.45, 0.71, 1 from 4 cells behind its head, then 0.7, 0.25 ahead | measured (round 3) |
| Twinkle | Random unfilled cells turn pale grey | #7c7c7c, 1.5 % at a time, each lives 8–9 frames | measured (round 3) |
| Fail | Filled cells re-randomise in red every 6 frames (some at the half-step); unfilled cells turn dark red; the fill stops | 10 Hz | measured (round 2) |

### Sound
No audio track.

## How it's built

| Part | Library or technique | How sure | What gave it away |
|---|---|---|---|
| The deck | **Motion** layout animations for the fold and rise, blur swaps for logs; a **custom Canvas 2D** LED bar (~178 × 16 cells) like our Halogen Timer and Vibe Select | confirmed | Made this way and matched (see "What we made from it") |
| Not this | **Skecher UI** `deployment-process` | — | Same structure, but in `/lab/skecher-ui` it reads as outlined, overlapping cards where the clip has clean filled rows, and its LED grid is much coarser. Building it ourselves was closer |
| Semantics and focus | An `ol` of stages with an `aria-live` status line (as Skecher's); real `button` and `checkbox` (shadcn) | | |
| Where state lives | Local: the run's stage index and timings, and the fail toggle | | |

**Sent to the Libraries thread:** nothing needed. Making has told Libraries how Skecher UI's version compared.

## What a remix keeps and changes

- **Keeps (structure):** a sequence of stages as a deck, only the current one expanded; an LED progress track; finished stages folding into history rows on top; a summary of every stage's time at the end; a failure path.
- **Changes (feel):** the stage colours, the icons, the LED pattern (chevron, spark, twinkle), the card styling, the copy and log lines, the timings and the fold.

## What we made from it
### 2026-12-04: user, round 2: not good enough

> "The actual progress bar looks slightly lower resolution than the reference. Also, the border radius of the corners of the progress bar is sharper than the reference. The pattern within the progressing progress bar is different than the reference. There is a subtle gradient at the end of the progress bar, the part that is not filled yet, that we have not replicated."

**Handover: In review, round 3, waiting for the user** (https://claude.ai/artifact/8wQEgXoeX8wagQ13QfTyRJ, no must-fix open, checked in the viewer by Main 2026-12-04). Rounds 1 and 2 stay as they are.

- **Verdict log:**
  - User, round 2: not good enough (handed over with 5 known issues; the pattern was known issue 1).
  - Check 1, round 3 (2026-12-04, fresh reviewer, full-size bar views at six moments, bar motion at working size, whole-deck fold, Deployed and failure): the user's four points match. Must-fix: the pulse never washed over the solid edge block, leaving a darker stripe behind the edge. Worth a look: the edge glow spilled into the well's margins, plus the items below.
  - Fixed: the pulse washes over the edge block and rests there 0.3 s, then fades over 0.15 s; the glow stays on the cell rows.
  - Check 2, round 3: both fixed, nothing worse, no new must-fix. New worth a look: the pale edge comes a little early and long in Installing, and shows at Init 1.5 s and Cloning 4.55 s where the clip's edge stays saturated.
- **Still different (round 3, open, worth a look; the same text ends the sheet's `how`):**
  1. The pulse is narrower (~17 cells pale against ~28 at working size); on the edge it rests a little early and long, and sometimes where the clip's edge stays fully coloured.
  2. The stage-start spark is narrower and crisper (~5–6 cells against ~8; the clip's gaps glow inside it at working size, maybe its own blur).
  3. At a hand-over the outgoing card shrinks into its row ~0.1 s early and without the clip's colour wash (round 2's known issue 3).
  4. Failure: the static is busier (~34 % bright cells against ~21 %) with some whitish cells; cells ahead of the edge never switch fully off; the red outline arrives ~0.25 s early and ~1.7× brighter.
  5. Text renders slightly brighter and heavier, the Redeploy label most (round 2's known issue 5).
  - Frame-only: rows 8–9 one px further apart at 1:1; a harder well border line; twinkles all one brightness; the Deployed hand-over at 15.75 s ~0.05–0.1 s early; the Initializing row ~4 px further tucked; a centre dot in the check circle at 16.10 s; lit pink and yellow ~10 levels bluer.

### 2026-12-04: round 3, the LED bar re-measured cell by cell

The user's four points were all about the bar, so the bar was studied again at the clip's full resolution: every cell's colour read from 60 fps crops of all five stages and the failure (`tools/deployment-deck/cellmap.mjs`, `cells.mjs`; working files in `reference/<folder>/r3/`). The tables above are corrected in place.

- **"Lower resolution": four causes, all ours.**
  1. The canvas was drawn at 537 × 55.7 px but shown at 535 × 53.7 inside the well's 1 px border, so the browser resampled every cell.
  2. Every card carried `perspective(1000px)` at rest, which makes it a 3D layer the GPU resamples on 125 % and 150 % screens.
  3. The card body kept `filter: blur(0px)` after its fade-in.
  4. Cards and the deck sat on fractional pixels (the deck's anchor is 102.3 px; its −7 px shift is fractional on scaled screens).

  Now the canvas is sized from its bitmap, the perspective is applied only while a card tilts, the filter is removed at rest, cards and the shift are on whole device pixels, and the canvas is drawn pixelated, so any shift left over moves whole pixels. The pitch is a whole 3 px (**invented** rounding of 2.952). Checked headless at 1, 1.25, 1.5, 1.75, 2 and 3× and at odd window sizes: 0 % blended pixels at every scale (round 2: blended at every scale but 1).
- **Corners.** The clip's well corner curves over ~23 clip px; round 2's over ~16. Radius 7 → 10. The clip's cell field also drops its two left corner cells and fades out over its last ~7.5 columns, so the field itself looks rounded; round 2's field was a hard rectangle up to the right wall.
- **The pattern.** It's an ordered dither, not noise: the standard 4 × 4 Bayer matrix, aligned to the grid (99.7 % of 2-cell pairs and the 4-cell runs follow its order), over a cosine density band per row with a 28-cell period. Each row's band drifts at its own speed; the speeds form a 7-row sine wave that travels up the rows, which gives the herringbone. Fitted per row and frame: one model with each stage's own clock fits all four stages (row positions to 0.8 cells) and reproduces 94.7 % of the clip's cells. Round 2's random per-cell thresholds made the patchy noise. Also found: a soft pale pulse through the lit cells every 1.92 s, which round 2 didn't have, and unlit cells behind the edge that are much less dark (34 % towards the lit colour, not 18 %).
- **The unfilled end.** The "subtle gradient" is the field fading over its last ~7.5 columns into the well; twinkles there fade too.
- **Found at working size:** the well glows around the edge, between the cells too (gap luma +16 at the edge, gone by ±22 cells); round 3 adds it. The spark's gaps stay dark, so it is drawn on the cells only.
- **Also re-measured:** the edge (4 solid columns shading edge → lit colour; round 2 had a 13-cell density ramp), the haze ahead (18 % at the edge; round 2's was up to ~56 %), the spark (a comet in the edge colour, not a crisp 3-cell column) and twinkles (#7c7c7c, 1.5 %, 8–9 frames).
- **Colours in the browser's decode.** Main found that our frames were decoded as BT.601 where browsers use BT.709 (2026-12-04). Every stage colour and the failure red are converted (e.g. Installing #9c527a → #a25b7b); greys don't change. Clip views for the review are re-extracted the browser's way.
- **Checked against the clip at the same moments** (`tools/deployment-deck/compare.mjs`, piece captured at 3× from mount): lit cells agree 97.4 % (Init, 1.5 s), 96.4 % (Cloning, 3.9 s), 96.6 % (Installing, 7.0 s), 93.4 % (Building, 10.0 s), 95.1 % (Deploying, 14.8 s); lit and gap colours within a few levels. The failure still matches (red static, red border, title and log line). The fold's tilt still shows.

### Handover (round 2, piece thread, 2026-12-03)

> **Superseded 2026-12-03 (Main, rollout step 0).** The state is: round 2 is built; the self-check fixes, the sheet text (ae50686) and the failing-run fix (5fa34d4: a failing run no longer schedules Infinity timers that fire at once, which may be the "early reset") are in master; the licensing sentence is gone from the sheet text (2e14a9b). It has not been exported. The next step is NOTES step 18: publish round 2 **as it stands** as a new artifact, marked "(3 known issues)": the wrong stage showing for 1.6 s in run 2, the early reset (check whether 5fa34d4 fixed it), the LED texture. No further self-check or gate. This line and the new brief (`docs/briefs/piece.md`, once rewritten) beat everything below it in this Handover.

**Handover: In review, round 2, waiting for the user** (https://claude.ai/artifact/JkFw2xGUhs4HzuwJHb9Xbq, 5 known issues, checked in the viewer by Main 2026-12-04).

**2026-12-04: round 2 published as it stands.**
- **Checked before publishing,** as the line above asks: a preview of the current code, filmed through the Redeploy press and run 2's first 2.5 s.
  - **The wrong stage in run 2 is fixed by 5fa34d4.** Run 2 opens on Initializing with 11:34:45.415, changes its log line at ~1.4 s and folds to Cloning at ~2.4 s.
  - **The early reset is fixed too.** The press cuts to a running Initializing card on one frame, as in the clip (clip f1108 → f1109). Both were the same bug: the Infinity timers.
- **Still different from the original** (open; the same text ends the sheet's `how`):
  1. **The LED fill's texture.** The clip's lit cells form a regular herringbone of chevrons (an ordered dither), with dim, stage-tinted unlit cells. Here they read as patchier noise with darker gaps. The fill also has fewer of the brightest cells: 0–3 % of fill pixels above 100 luminance, against 7–12 %.
  2. **The fill's leading edge.** The bright ramp over the 8–15 px behind it is weaker (peak 93 vs 113), and the haze spills past it.
  3. **The row wash** starts ~4–6 frames late and is a narrower band. The clip's covers ~70 % of the row by 0.25 s and reaches the end by ~0.3 s.
  4. **The spark** is ~4 px wide and crisp; the clip's is ~7 px and soft, in the stage's lit colour, not the bright edge colour.
  5. **Text** renders slightly brighter and heavier: titles, timestamps, the Redeploy label and the checkbox label, by about 10–15 % in lit-pixel brightness.
  - **Frame-only, listed by the reviewer:**
    - mid-fold, the new card widens faster than the clip's;
    - log lines swap ~5 frames early in stages after the first: the clip's beat is 1.5 s from the fold, then every 1.4 s;
    - the failure's red header and border arrive ~4 frames before the clip's;
    - the Deployed check fills without the clip's pop;
    - the chips sit ~3 px further left.
- **Verdict log:**
  - Gate 1, round 2 (2026-12-03, before the new brief): **not good enough**. The wrong stage and the early reset (both fixed since), plus items 1–5 above.
  - No further check, per the line above.

**State:** round 2 is being built. The study is done: my table, two blind tables and the merged list are below. The code is rebuilt to the merged list and is being checked frame by frame against the clip.

**Where things are:**
- **Code:** `app/deployment-deck/` and `components/deployment-deck/`. Every measured value is in `deck-config.ts`. The glyphs are drawn in `deck-icons.tsx`; the LED bar is `led-bar.tsx`.
- **Frames:** in the main folder's `reference/x-stoicdesignn-2127646050039267684/r2/`:
  - `s60/`: the clip at 60 fps and a third of its size (1 px = 1 CSS px).
  - `full/`: full-resolution stills.
  - `p60/` and `piece2/`: the piece captured on the same grid.
- **Lining the captures up:** capture with a frozen load (the clock paused before the page loads). Then clip frame = piece frame + 4.
- **The capture clock:** `scripts/piece-frames.mjs` steps its fake clock 17 ms a frame at 60 fps, so captures run 2 % fast. My local copy steps in whole milliseconds that add up exactly; the main thread has been told.

**Next step:**
1. Finish the frame-by-frame self-check.
2. Gate.
3. Export round 2 as a **new** artifact. Round 1 (https://claude.ai/artifact/JdGfec9yEbNMBW3ZnCmcUy) stays as it is.

### 2026-12-03: round 2 study (replica)

The clip is truly 60 fps, and its scale is clip px ÷ 3 = CSS px. Round 1 got the deck's mechanism wrong: the stage change is a card hand-over, not a fold (merged list, rows 1 and 2).

#### My table (as first written)

Clip 3272×2160, truly 60 fps (no identical consecutive frames). **Scale: clip px ÷ 3 = CSS px** (front card 1701 clip px wide = 567). Times are clip seconds; "f" = frames at 60 fps. M = measured (script or frame count), E = estimated.

**Moments (measured boundaries):**
- **Pending:** 0–0.167.
- **Run 1:**
  - Init: bar starts at 0.167, timer zero at 0.283.
  - Folds at 2.683 (→ Cloning), 4.583 (→ Installing), 8.383 (→ Building), 13.000 (→ Deploying, the first fold where a row drops) and 15.717 (→ Deployed).
  - The summary settles by about 16.45.
- **Idle with the pointer:** 16.45–18.45. The pointer ticks the checkbox at about 17.9–18.0, hovers Redeploy from 18.18, and presses it at 18.45.
- **Reset:** a hard cut at 18.467.
- **Run 2:** folds at 20.867, 22.767 and 26.583; it fails at 29.333; the failed state is idle to 31.95.
- **Stage timing:** every stage starts at its fold. The log clock reads 11:34:27.231 + (t − 0.283) at each stage start, checked against all 9 stamps.

| Element | Pending | Stage running | Log swap | Fold: old front card | Fold: new front card | Fold: rows above | Summary (Deployed) | Idle, hover, press | Reset | Failure |
|---|---|---|---|---|---|---|---|---|---|---|
| Page | #040404 (M) | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged |
| Deck position | Centred on its rows plus the front card; the cards behind overflow. It sits about 7 px left of the frame's centre (M) | unchanged | unchanged | The deck re-centres by −14.8 for each row added (M) | — | Rows glide to their new slot, ~0.3 s ease-out, no overshoot (M); from 3 rows on, they start ~0.08 s late (M) | — | unchanged | Cut to the 0-row layout (M) | unchanged |
| Card surface | #161616, 1 px border ~#2b2b2b, radius 12 (M) | unchanged | unchanged | Lifts: top = slot path + an extra −12 px that peaks at ~0.2 s and is gone by ~0.45 s (M, folds 1, 2 and 4). It first widens ~1.5–2 %, then shrinks to the row inset (10 px per side per level) by ~0.27 s (M) | Starts at the first peek slot (inset ~12, about 0.89–0.96 of the height; first frame ~60 % opacity, opaque by ~0.08 s, E). It widens to full width (567) and rises ~6 px past its slot before settling, done by ~0.3 s (M) | — | The Deployed card slides in the same way (M) | — | — | Border turns red (#eb5271 at ~55 %, E) |
| Front card | 567 × 131 (M) | unchanged | unchanged | — | — | — | Same size (M) | unchanged | unchanged | unchanged |
| Rows (finished stages) | — | 29.6 apart; each level 10 px narrower per side; at most 3 (M) | — | Becomes a row. Its colour **wash** starts ~0.15 s after the fold: a gradient of the stage colour that sweeps left to right across the row over ~0.25 s, fades by ~0.45 s, and reveals the duration on the right (M) | — | The evicted top row stays put and fades out (~0.13–0.22 s) as the next row slides over it (M) | The wash sweeps the Deploying row in green (M) | unchanged | removed | Rows in red run: unchanged |
| Cards behind (peeks) | 3 cards (one for each remaining stage, up to 3), bottoms 8.9 apart below the front card, insets ~12/23/31 (M) | unchanged | unchanged | Each moves up a slot (M), path not fitted | — | — | No peeks under Deployed (M) | — | 3 peeks (M) | 1 peek (Deploying) (M) |
| Header icon | Duotone filled glyph, ~16 px (E): cog | unchanged | unchanged | Turns grey with the row | Visible from the first frame | — | Deployed: a white circle with a dark check | — | — | Red (layers glyph) |
| Header title | "Initializing" #fbfbfb (M) | unchanged | unchanged | Grey (#969696) as a row (M) | Dim on the first frame, white by ~0.15 s (E) | — | "Deployed" blurs in at 16.33 → 16.45 (M) | — | — | Red #eb5271 (M) |
| Timer | **none** | Whole seconds ("0s", "1s"…), #f5f5f5, mono (M) | — | Becomes the row's duration ("2.4s", #737373, mono) as the wash passes (~0.3 s) (M) | "0s" appears ~0.17 s in (E) | — | "15s" on the right (M) | — | "0s" | Red "2s" (floor of 2.75) (M) |
| Spinner | **none** | A ~90° arc of the stage colour on a track of the colour at ~25 %; ring ~10.3 px across, stroke ~1.5; 1 turn per ~1.0 s, clockwise (M) | — | gone | appears with the timer | — | — | — | yes | Replaced by a red × (M) |
| Bar well | Empty: the well (#181818, 1 px border ~#272727) with **no cells** (M) | 536 × 55.7, 15 in from the card sides, 33.7 below the card top (M) | — | Fades with the body | Body empty ~0.2 s, then the bar and log blur in over ~0.12 s (M) | — | No bar; a chip row instead | — | — | — |
| LED grid | — | 16 rows × ~179 columns, 2.96 pitch, cells ~2 px, padding ~4 px sides and ~4.7 px top/bottom (M) | — | — | — | — | — | — | — | — |
| Fill edge | — | p = 0.893·(1 − e^(−1.64·u)), u = share of the stage elapsed (M, fits 4 stages; ~0.72 at the stage end, so it **never fills**). A solid bright column of the edge colour (#deb735 peak for Building) (M) | — | — | — | — | — | — | — | It stops where it is (0.557 at 2.75 s) (M) |
| Filled cells | — | Each cell lit (stage colour, ~#a68c3a for Building) or unlit (warm dark ~#2a2623) (M). The lit density follows an X/chevron field (period ~82 px ≈ 28 cells, mirrored about the middle row) that **moves right at ~60 px/s**; seen through a dither, so cells toggle in place, ~5 % a frame (M). Some lit cells are pale near-white (E). The ~30 px behind the edge ramp brighter and denser (M) | — | — | — | — | — | — | — | Red static: cells re-randomise; lit red/pink cells, some near-white (M) |
| Ahead of the edge | — | A glow of the stage colour over ~45 px, then grey cells #323232–#363435 on a #1b1b1b well (M) | — | — | — | — | — | — | — | Unfilled cells turn dark red (M) |
| Twinkles | — | Pale cells among the unfilled ones, ~1–3 % at a time, re-rolled every ~8 frames (M) | — | — | — | — | — | — | — | — |
| Spark | — | A column ~10 px wide leaves the bar's left end at stage start and sweeps right at ~965 px/s, reaching the end in ~0.55 s (M, Init, Building and run 2) | — | — | — | — | — | — | — | — |
| Log line | "--:--:--.---  Running build in Washington, D.C. (iad1)" (M) | Timestamp #f9f9f9, message #9d9d9d, mono (M) | Every **1.4 s** from stage start; blur out/in over ~0.1 s (M, 13 swaps) | Fades | Blurs in with the body | — | "11:34:27.231  Ready in 15s", message whiter (E) | — | Run 2's first stamp, 11:34:45.415 | The message blur-swaps to red "Building failed after 2.8s" (M) |
| Chips | — | — | — | — | — | — | Five outlined pills, blurring in left to right from 16.08, ~0.04–0.05 s apart, each over ~0.12 s (M) | — | — | — |
| Check circle | — | — | — | — | — | — | An outline circle first; it **fills white from the centre** (16.10 → 16.18), then the check shows (M) | — | — | — |
| Redeploy button | Disabled: bg #0c0c0c, label #828282 (M); 32 px tall | unchanged | — | — | — | — | Enabled at 15.73: bg #161616, label #fbfbfb (M) | Hover from 18.18: bg #252525 (M). Press: scales ~0.985 (M) | Disabled again at once | Enabled after the failure (E) |
| Checkbox | Unticked: fill #3a3a3a, lighter border (M) | unchanged | — | — | — | — | — | Ticked at ~17.9–18.0: a white box with a dark check (M) | unchanged | unchanged |
| Checkbox label | "Fail the build next time", #a0a0a0 (M) | unchanged | — | — | — | — | — | — | — | — |
| Controls position | 58.7 px below the front card's bottom edge (M) | Move with the deck | — | — | — | — | — | — | — | — |
| Pointer | not visible | not visible | — | — | — | — | — | A visible macOS arrow (on purpose, not made) | — | not visible |

<details><summary>Blind table A (subagent, as written)</summary>

**media-1.mp4: frame-by-frame measurement table**

Clip: 3272×2160, 31.95 s, 1917 frames, extracted with `fps=60`. Frame numbers are 1-based (f1 = 0.000 s, t = (f−1)/60).
**M** = measured (a script or a frame count gave it). **E** = estimated (by eye, or inferred from measured values).
All sizes are clip pixels unless they say CSS.

What the clip shows: a deployment-pipeline card on a near-black page. It steps through Initializing → Cloning → Installing → Building → Deploying → Deployed. Each stage has a dot-matrix progress bar in the stage colour and a one-line log. Finished stages collapse into a stepped deck of rows above the card, and future stages show as thin lips under it. Below the card are a **Redeploy** button and a **Fail the build next time** checkbox. A pointer ticks the checkbox and clicks Redeploy. The second run fails during Building and the card turns red.

---

**0. Clip facts**

| Item | Value | M/E |
|---|---|---|
| True frame rate | **True 60 fps.** While anything animates, consecutive frames differ on almost every frame (dot field, sweep band, spinner, text). Static stretches: f1–f10 and f993–f1025. Single duplicate frames sit just before most stage changes (f84, f117–f123, f162, f276, f288, f504, f781, f943, f1253, f1367, f1596). These are recorder hitches, not app behaviour | M |
| Exception | From the failure on (f1762→), the card's pixels change only every 6th frame (f1768, 1774, 1780 …), so the red dot field is stepped at **10 Hz**. The pointer still moves at 60 fps in that stretch (f1825→) | M |
| Scale | **≈3 clip px per CSS px.** Evidence: 1-CSS-px borders measure 3–4 px; dot pitch is 8.85 px (≈3 CSS px); the title cap height is ≈30 px (≈14 px font); mono text cap height is ≈27 px (≈12–13 px font); the macOS arrow cursor is 44×76 px, about 3× its point size. On that scale the card is ≈566 CSS px wide | E (from M values) |
| Page background | #040404, flat. No grid, texture or vignette | M |
| Clip edges | 1-px grey line (≈#898989) on rows y=0 and y=2159 (recording artefact) | M |

---

**1. Event timeline (measured boundaries)**

| # | Frames | Time (s) | Dur (f) | Event | M/E |
|---|---|---|---|---|---|
| 0 | f1–f10 | 0.000–0.150 | 10 | Static: Initializing card, empty bar, timestamp `--:--:--.---`, message "Running build in Washington, D.C. (iad1)", no timer or spinner | M |
| 1 | f11–f162 | 0.167–2.683 | 152 | **Run 1 · Initializing** (blue). Timer starts `0s` at f11 and ticks at f71 and f131 | M |
| 1a | f11–f42 | 0.167–0.683 | 32 | Start sweep: fill shoots out from the left, and a bright band splits off at f16 and runs to the right end, gone by f43 | M |
| 1b | f95–f104 | 1.567–1.717 | 10 | Log message swap → "Retrieving list of deployment files…" | M |
| 2 | f163–f276 | 2.700–4.583 | 114 | **Cloning** (purple). Card transition f163→≈f195. Log swap → "Cloning completed: 412ms" at f252–f261 | M |
| 3 | f277–f504 | 4.600–8.383 | 228 | **Installing** (pink). Log swaps: "Resolving 1,284 packages…" f366–f376; "Linked 1,284 packages in 2.1s" f450–f460 | M |
| 4 | f505–f781 | 8.400–12.999 | 277 | **Building** (amber). Log swaps at f594, f678 and f762 ("Running "next build"" → "Creating an optimized production build…" → "Compiled successfully"…) | M (times), E (text order) |
| 5 | f782–f943 | 13.017–15.700 | 162 | **Deploying** (green). "Uploading build outputs…" → "Deploying to 18 regions…" at f870–f880 | M |
| 6 | f944–≈f992 | 15.717–16.517 | ≈48 | **Deployed** transition (detail in §4) | M |
| 7 | f993–f1025 | 16.533–17.067 | 33 | Idle. No pixel changes | M |
| 8 | f1026–f1066 | 17.083–17.750 | 41 | Pointer enters at the left edge and arcs to the checkbox | M |
| 9 | f1067–f1078 | 17.767–17.950 | 12 | Pointer on checkbox: hover from f1067, press f1073–f1078 | M |
| 10 | f1079 | 17.967 | 1 | Checkbox becomes checked (instant, no tween) | M |
| 11 | f1078–f1100 | 17.950–18.317 | 23 | Pointer slides left onto Redeploy. Button hover ramps f1081–f1097 | M |
| 12 | f1101–f1108 | 18.333–18.450 | 8 | Press on Redeploy (button slightly darker f1102–f1107) | M |
| 13 | f1109 | 18.467 | 1 | **Run 2 starts.** The card hard-cuts back to the Initializing layout in one frame, and Redeploy starts to disable | M |
| 14 | f1109–f1146 | 18.467–19.083 | 38 | Pointer flies fast to the bottom-left and parks at (228,1800) | M |
| 15 | f1109–f1253 | 18.467–20.867 | 145 | Initializing (2.42 s). Sweep f1109–f1140. Log swap f1193 | M |
| 16 | f1254–f1367 | 20.883–22.767 | 114 | Cloning. Log swap f1343 | M |
| 17 | f1368–f1596 | 22.783–26.583 | 229 | Installing. Log swaps f1457, f1541 | M |
| 18 | f1597–f1761 | 26.600–29.333 | 165 | Building (2.75 s). Log swap f1685 | M |
| 19 | f1762–f1767 | 29.350–29.433 | 6 | **Failure** transition (detail in §5) | M |
| 20 | f1768–f1917 | 29.450–31.933 | 150 | Failed rest state. Red dots re-randomise at 10 Hz | M |
| 21 | f1825–f1917 | 30.400–31.933 | 93 | Pointer leaves its park, travels right and up to just below Redeploy, then drifts down-left. No click | M |

Stage lengths match the durations the UI prints: Cloning 1.9 s = 114 f, Installing 3.8 s = 228 f, Building 4.6 s = 277 f, Deploying 2.7 s = 162 f, and the failure reads "after 2.8s" vs 165 f measured. Run-1 Initializing ran 152 f (2.53 s) but is labelled 2.4 s; run-2 Initializing ran 145 f (2.42 s). M

---

**2. Every element at rest (geometry and colour)**

Reference frames: f1 (empty), f120 (Initializing), f400 (Installing), f900 (Deploying), f1000 (Deployed), f1900 (failed).

| Element | Rest value | M/E |
|---|---|---|
| **Front card** | Initializing: x 766–2464 (w 1699), y 787–1182 (h 396). Same height in every stage (Deployed: y 920–1315). Fill #161616–#171717. Border ≈3 px, peak #2d2d2d. Outer corner radius ≈36 px (≈12 CSS) | M |
| Card inner padding | Left 48 px (card edge 766 → icon 814); right ≈47 px (spinner and `15s` right edge 2417) | M |
| **Deck of past-stage rows** (above the card) | Each finished stage becomes a row. Rows are on an **88-px pitch** (≈29 CSS): tops at 655, 743, 832, then the card at 920 (f900/f1000). Each row up is ≈30 px narrower on each side (f900 left edges 854 / 824 / 795 / 765). Row fill #161616, border #2c2c2c. At most 3 rows show; the oldest drops off (Initializing is gone in Deploying and Deployed) | M |
| Row content | Stage icon + name in grey (≈#a0a0a0, ≈14 px sans, smaller and dimmer than the front title). Duration right-aligned in grey mono, e.g. `2.4s`, `1.9s`, `3.8s`, `4.6s`, `2.7s` | M (text), E (colour) |
| **Back lips** (below the card) | Thin lips of future-stage cards under the front card. Their bottom edges sit 26–27 px apart (y≈1209, 1235, 1262 in f1), each narrower than the one above (rounded corners). Fill darkens with depth (#141414 → ≈#101010), border ≈#1e1e1e–#212121. Count = stages remaining, max 3: Init 3, Cloning 3, Installing 2, Building 1, Deploying 0 | M (y), E (fills, insets) |
| Layout centring | Each stage adds one 88-px row: the card top moves **up 44 px** and the controls move **down 44 px** (card top 784 → 740 → 696 → 652; controls top 1356 → 1400 → 1444 → 1488). The whole group stays vertically centred | M |
| **Header icon** | 40×41 px glyph at x 814, y 814 (Init), #f5f5f5. Glyphs: gear (Initializing), tray with down-arrow (Cloning), box (Installing), layered stack (Building), rocket (Deploying), white filled circle with dark tick (Deployed, 53×53 px) | M (size), E (glyphs) |
| **Header title** | "Initializing": x 889–1081, y 818–856, cap ≈30 px (≈14 px medium sans), #f4f4f4. 35 px gap after the icon | M |
| **Timer** | `1s`: right edge x 2329, y 819–849, #eeeeee, sans. Whole seconds only | M |
| **Spinner** | Ring ≈34–36 px across, centre ≈(2400, 834), 16 px right of the timer. A stage-coloured arc on a faint track (Init arc peak #50c4e8). The arc centroid goes round once in ≈60 f (≈1 s), with uneven speed (arc length breathes) | M (size, colour, period), E (breathing) |
| **Progress bar box** | x 810–2420, y 890–1056 (Init; 103 px below the card top, 44 px inset from the card sides). Border ≈3 px #282828, radius ≈24 px (≈8 CSS), fill #161616 | M |
| **Dot grid** | 16 rows of square dots, ≈6 px each, pitch **8.85 px** both ways (≈3 CSS px), first dot centre ≈(820, 906). ≈180 columns. The last ≈5 columns fade to nothing (right-edge mask), and the corner dots are clipped by the bar radius | M (pitch, rows), E (columns, fade) |
| Unlit dots | #2e2e2e–#333333 | M |
| Lit dots, by stage (centre colour) | Initializing **#467f93** (peak #4a8599) · Cloning **#71649d** · Installing **#955275** · Building **#88763e** (peak #967f3f) · Deploying **#489274** · Failed **#db5973** (peak #e35670) | M |
| Dark dots inside the fill | Stage-tinted: Init #27373f, Cloning #37304b, Installing #412a38, Building #38331d, Deploying #263d31, Failed #321f24 | M |
| Fill pattern | Inside the fill, lit dots form chevron / diamond shapes that change in place; they do not scroll (best horizontal shift between frames = 0) | M (no scroll), E (shape) |
| Fill leading edge | One bright column at the front of the fill, with a coloured glow fading ≈60–100 px to the right | E |
| Sparkles | Single bright dots (#787878 up to #ffffff) scattered over the unlit part, twinkling on and off | M (colour), E (behaviour) |
| **Log timestamp** | Mono, #f3f3f3, x 811–1063, y 1100–1127 (≈12–13 px mono). Run 1 `11:34:27.231` / `29.636` / `31.542` / `35.352` / `39.957`; run 2 `11:34:45.415` / `47.824` / `49.729` / `53.535` | M |
| **Log message** | Mono, #9b9b9b (peak #a7a7a7), starts at x≈1102 (39-px gap). Long lines truncate with "…" | M |
| **Deployed chips** | 5 pills: y 1035–1111 (h ≈77 px, ≈26 CSS); x ≈810–1131, 1152–1432, 1452–1755, 1775–2084, ≈2104–2404; gap ≈20 px. Border ≈#252525, fill ≈card fill. Text grey #9c9c9c, sans name + mono value ("Initializing 2.4s" …) | M |
| Deployed log | `11:34:27.231  Ready in 15s`: both parts white (#f3 / #f1), y 1233–1264 | M |
| `15s` total | Grey mono #9b9b9b, x 2359–2417, y 954–978 | M |
| **Redeploy button** | x 1217–1486 (w 270, ≈90 CSS), y 1489–1589 (h 101, ≈34 CSS). Border ≈3 px peak #2e2e2e. Fill: disabled ≈#0c0c0c, enabled #161616, hovered #252525. Text: disabled #808080, enabled #f4f4f4 (≈14 px medium sans, x 1265–1441) | M |
| **Checkbox** | 39×39 px at x 1522, y 1520 (Deployed layout), 36 px right of the button. Unchecked: grey border (#838383) on a dark fill; checked: white fill with a dark tick | M |
| Checkbox label | "Fail the build next time", x 1588–2010, #9d9d9d (≈14 px sans) | M |
| Card → controls gap | ≈174 px from the lowest lip to the button top | M |

---

**3. Per-moment behaviour of each element**

Columns are the moments from §1. A stage change is the same each time (f163, f277, f505, f782; run 2: f1254, f1368, f1597).

| Element | Stage rest (e.g. f120) | Stage change | Deployed f944–f992 | Idle f993–f1025 | Pointer, checkbox, click f1026–f1108 | Restart f1109 | Failed f1762→ |
|---|---|---|---|---|---|---|---|
| Front card | static | f163: body (bar + log) blurs and fades out within ≈4 f. The next back lip tilts up (trapezoid wider at the bottom, like a 3D rotateX flip) and grows into the front card, f163–f171. The new stage's header shows at once; its bar and log fade in with blur f173–f183. Settled ≈f195 (≈32 f, 0.53 s) | f947–f950 the card tilts and blurs; f953 dark empty shell; f956–f962 the Deployed card arrives; settled ≈f992 | unchanged | unchanged | Hard cut in one frame to the Initializing layout (card top 652 → 784) | Border turns red (#6b2b35–#6e2e38) over f1762–f1767 |
| Deck rows | static | The finished stage becomes a row (88 px pitch). A gradient wash in that stage's colour sweeps across the row from left to right and fades: it is in the left quarter at f174, the middle at f177–f180 and the right quarter at f183–f186, and is gone by ≈f190 (≈16 f; ≈130 px/frame; measured blue-minus-red tint up to +42). Its duration label (e.g. `2.4s`) fades in at the right | Deploying row gets a green wash f956–f968; `2.7s` appears | unchanged | unchanged | Rows vanish | unchanged |
| Back lips | static | The top lip becomes the new front card; one fewer lip remains | none left | – | – | 3 lips return | 1 lip (Deploying) |
| Header icon + title | white | Swaps to the new stage's glyph and name | ✓ badge: the outline circle fills white f962–f971, the tick draws f977–f986, "Deployed" blurs in f983–f986 | unchanged | unchanged | gear + "Initializing" | Glyph and "Building" turn red #e55471 (peak #f3516a) |
| Timer | ticks every 60 f; first tick 60 f (Init) or 65 f (later stages) after the stage starts | resets to `0s` | f944: `2s` slides right past the card edge and away; `15s` (grey mono) appears | static | static | `0s` | stays `2s`, turns red |
| Spinner | turns ≈1 rev/s in the stage colour | recolours | replaced by the badge on the left | – | – | blue again | replaced by a red ✕ |
| Bar fill | Front advances with ease-out. It reaches ≈77–79 % of the bar by the end of every stage, whatever its length, roughly 1−e^(−t/τ) with τ ≈ 0.57 × stage duration. Init front x: 944 f11, 1088 f21, 1332 f41, 1540 f61, 1704 f81, 1832 f101, 1916 f121, 2008 f141, 2080 f161 | Fill restarts at the left. A bright vertical **sweep band** splits off the fill at ≈x 1108 and runs right at a constant **≈48 px/frame** (≈960 CSS px/s), reaching the end ≈27 f later (f16→f42; f1114→f1140) | Bar removed; 5 chips stagger in with blur, ≈3 f apart (Initializing chip f965, Cloning f968, Installing f971, Building f974, Deploying f977–f983) | – | – | Fill and sweep start immediately (f1109) | f1762: all dots go dark for 1 frame. From f1763 the old fill area is red noise. The fill extent pulls back from x≈1784 to ≈1676 (≈54 %) |
| Unlit dots + sparkles | grey with twinkling sparkles | – | – | – | – | – | Unlit area tinted dark red (#2c2122–#312024), noise at 10 Hz |
| Log line | Message swap: the old text moves up ≈5–8 px with blur and fades out (2 f); the new text rises in from ≈+4 px with blur. Sharp by +7 f, settled by +10 f (f450 → f460). The timestamp does not move | Timestamp and message blur-fade in with the new body | `Ready in 15s`, message white | unchanged | unchanged | new timestamp `11:34:45.415` | "Building failed after 2.8s" in red; blur-in f1763–f1767 |
| Redeploy button | disabled (fill ≈#0c0c0c, text #808080) | unchanged | Enabled instantly at f944 (region mean 26 → 48) | enabled | Hover ramps f1081–f1097 (mean 48 → 62, fill → #252525, ≈16 f); press slightly darker f1102–f1107 | Disables over ≈7 f (f1109–f1116, mean 30 → 26.5) | Enabled instantly at f1762 |
| Checkbox | unchecked | – | – | unchecked | Hover from f1067 (border brightens, mean 64 → 68); press f1073–f1078 (mean 61–62); **checked at f1079** (instant, mean 203) | stays checked | checked |
| Pointer | absent (run 1) | – | absent | absent | see §6 | flies off to the bottom-left | parked, then moves from f1825 |

---

**4. Deployed transition, frame by frame (f941–f1001)**

| Frames | What happens | M/E |
|---|---|---|
| f941 | Deploying at rest, `2s`, fill front ≈x 1984 | M |
| f944 | Redeploy enables. `2s` jumps right, past the card's right edge | M |
| f947 | Front card tilts back (trapezoid) and begins to blur; the Building row starts to collapse | E |
| f950 | Card body heavily blurred; deck shifts up | E |
| f953 | Front shell dark and empty; the new front card (with a circle outline) shows faintly below | E |
| f956–f962 | Deploying row gets the green wash, which slides right and fades; `2.7s` appears; Deployed card in place with `15s`; log `Ready in 15s` fades in | E |
| f962–f971 | Badge circle fills from outline to solid white | E |
| f965–f983 | Chips appear left to right, ≈3 f apart, each blurring in | E |
| f977–f986 | Tick draws in the badge; "Deployed" title blurs in | E |
| ≈f992 | Settled. f993–f1025 have zero pixel change | M |

**5. Failure transition (f1759–f1782)**

| Frames | What happens | M/E |
|---|---|---|
| f1759–f1761 | Building: amber fill to x≈1784, `2s`, amber spinner, Redeploy disabled | M |
| f1762 | Bar goes all dark (1 frame). Timer `2s` and ✕ turn red. Redeploy enabled | M |
| f1763–f1767 | Red noise fills x 816–≈1676. The log message blurs over to "Building failed after 2.8s" in red. Title and icon fade to red. Card border fades to red | M (frames), E (fades) |
| f1768→ | Red noise re-randomises every 6 f (10 Hz); nothing else on the card changes | M |

---

**6. Pointer track (tip ≈ top-left of the white cursor; clip px)**

| Frames | Time (s) | Position / path | Hover effect | M/E |
|---|---|---|---|---|
| f1026 | 17.083 | Appears at the left edge (0, 1512), motion-blurred | – | M |
| f1029–f1059 | 17.13–17.63 | (200,1668) → (492,1832) → (832,1792) → (1172,1692) → (1436,1608) → (1472,1604). Fast curved swoop that slows on arrival | – | M |
| f1066–f1076 | 17.75–17.92 | On the checkbox, tip ≈(1516–1530, 1545–1556) | Checkbox border brightens | M |
| f1079 | 17.97 | Click registers | Checked, white fill | M |
| f1078–f1100 | 17.95–18.32 | Slides left: x 1504 → 1352, y 1536–1544 | Redeploy hover fades in over ≈16 f | M |
| f1100–f1108 | 18.32–18.45 | On Redeploy ≈(1348, 1540); click | Fill darkens slightly on press | M |
| f1110–f1146 | 18.48–19.08 | (1340,1552) → (1076,1632) → (616,1732) → (304,1788) → (228,1800). Very fast at first (motion-blurred), ease-out into the park | Button returns to disabled | M |
| f1146–f1824 | 19.08–30.38 | Parked at (228, 1800) | – | M |
| f1825–f1917 | 30.40–31.93 | (252,1788) → (560,1784) → (864,1828) → (1096,1716) → (1288,1608) → (1428,1636) → (1616,1724) → (1456,1812). Passes just under Redeploy; no click | none seen | M |
| Cursor size | – | 44×76 px (standard macOS arrow, white with dark outline) | – | M |

---

**7. Known gaps**

- Exact glyph shapes, the radius of the deck rows and back lips, and the spinner track colour were judged by eye.
- The log message text order within Building (run 1) was read from the 1 fps contact sheet, not from every swap.
- Card tilt angles in the stage-change and Deployed flips are not measured. Only the trapezoid shape and its frame span are.


</details>

<details><summary>Blind table B (subagent, as written)</summary>

**media-1.mp4: frame-by-frame measurement**

Clip: `reference/x-stoicdesignn-2127646050039267684/source/media-1.mp4`. 3272×2160, 31.95 s. I extracted 1917 frames with `fps=60`, so frame **f** is at f/60 s.
**M** = measured (a script or a frame count gave it). **E** = estimated (by eye, from 2- or 3-frame contact sheets, or inferred).
Positions are clip pixels with the origin at the top-left of the frame. Scripts, kymographs and crops are in this folder (`stream.js`, `fill.js`, `txt2.js`, `ptr2.js`, `geo.js`, `kymo_*.png`, `ts_*.jpg`, `cs*.jpg`).

**0. Frame rate and scale**

| Question | Answer | M/E |
|---|---|---|
| Is it truly 60 fps? | **Yes.** In motion stretches every consecutive frame differs: 0 of 130 frame pairs were identical in Init (f20–150), and 0 of 160 in Building (f600–760). There's no duplicate-frame pattern anywhere. The only identical runs are genuine idle stretches: f1–9, f985–1023 and similar. The stage timings back this up: the labels say Cloning 1.9 s, Installing 3.8 s and Building 4.6 s, and the counter-start gaps are 114, 228 and 276 frames, exactly those values at 60 fps. The gap between the two runs' log timestamps is 18.18 s, against 1098 frames (18.30 s) in the clip. | M |
| Clip pixels per CSS pixel | **≈2.96 (best fit). Nominally a 3× capture, slightly downscaled.** On that scale the card is 1700 px = 575 css (`max-w-xl` 576), the dot pitch 8.87 px = 3.0 css, the mono advance 21.33 px = 7.2 css (12 px font at 0.6 em), the tab pitch 89 px = 30 css, the tab inset 30 px = 10 css per side, the ghost-card pitch 26.7 px = 9 css, the per-stage stack shift 44.5 px = 15 css, and the header cap height 30 px = ~10 css (a 14 px sans). A 2.8–2.83 scale fits the card padding (45 px = 16 css) and the button (100 px = 36 css) better, but fits the grid, mono and stack numbers worse. 3.0 exactly makes the card 566.7 css. Treat CSS values as ±5 %. | M (inputs), E (conclusion) |
| Frame artefact | Row y=0 is a 1-px grey line (#898989) across the full width in every frame. It's a capture or encode artefact, not part of the UI. | M |

**1. Moments (event boundaries)**

Run 1 succeeds and run 2 fails. Stage "start" here means the frame the new stage's seconds counter reads 0 (each tick back-extrapolated by 60 frames per second shown).

| ID | Moment | Frames | Seconds | Duration (frames) | Source |
|---|---|---|---|---|---|
| A0 | Opening hold: Initializing card present, bar empty, nothing moves | 0–9 | 0.00–0.15 | 10 | M (identical frames f1–9) |
| A1 | **Initializing** runs (cyan) | 10–161 | 0.17–2.68 | 152 | M (first motion f10, first fill colour f11; counter 0→1 s at f70) |
| T1 | Init → Cloning transition (the first one, with the biggest overshoot) | 162–~194 | 2.70–3.23 | ~33 | M (no fill colour f162–172; stack settles f194) |
| A2 | **Cloning** runs (violet) | counter from 167; steady 194–275 | 2.78–4.58 | 109 from counter 0 | M (tick at f227) |
| T2 | Cloning → Installing | 276–294 | 4.60–4.90 | 19 | M (no colour f276–290, stack moves f276–294) |
| A3 | **Installing** runs (magenta) | counter from 281; to 503 | 4.68–8.38 | 223 | M (ticks f341, 401, 461) |
| T3 | Installing → Building | 504–522 | 8.40–8.70 | 19 | M (no colour f504–515) |
| A4 | **Building** runs (amber) | counter from 509; to 783 | 8.48–13.05 | 275 | M (ticks f569, 629, 689, 749) |
| T4 | Building → Deploying (Init tab drops off the top) | 784–~814 | 13.07–13.57 | ~30 | M (no colour f784–791; bottom moves f784–798; top wobble to f814) |
| A5 | **Deploying** runs (green) | counter from 785; to 942 | 13.08–15.70 | 158 | M (ticks f845, 905) |
| T5 | **Deployed** arrival: collapse, new card springs in, check and chips | 943–~990 | 15.72–16.50 | ~48 | M (Redeploy enables at f943; stack still from f986; diff zero from ~f985) |
| B0 | Deployed, idle, no pointer | 990–1025 | 16.50–17.08 | 36 | M |
| B1 | Pointer enters bottom-left and travels to the checkbox | 1026–1063 | 17.10–17.72 | 38 | M |
| B2 | **Checkbox press** (cursor shrunk), checkbox ticks on release | press 1064–1075, tick at 1078 | 17.73–17.97 | 12 press | M |
| B3 | Pointer moves to Redeploy; **hover** fades in | move 1078–1087, hover 1088–1094 | 17.97–18.23 | 7 hover fade | M |
| B4 | **Redeploy press** (button shrinks) | 1101–1107 | 18.35–18.45 | 7 | M |
| R | **Reset**: hard cut to a fresh Initializing card, no transition | 1108 | 18.47 | 1 | M |
| C1 | Run 2 **Initializing** (checkbox ticked; pointer leaves to bottom-left f1110–~1150) | 1108–1257 | 18.47–20.95 | 150 | M (ticks f1168, 1228; no colour f1253–1263) |
| C2 | Run 2 **Cloning** | 1258–1371 | 20.97–22.85 | 114 | M (tick f1318; no colour f1367–1382) |
| C3 | Run 2 **Installing** | 1372–1599 | 22.87–26.65 | 228 | M (ticks f1432, 1492, 1552; no colour f1596–1606) |
| C4 | Run 2 **Building** | 1600–1760 | 26.67–29.33 | 161 | M (ticks f1660, 1720) |
| F | **Failure**: everything in the front card turns red | 1761–~1778 | 29.35–29.63 | ~18 | M (start, all changes), E (end of border fade) |
| G | Failed, idle; red noise animates; pointer rests then approaches Redeploy and backs off (no hover) | 1779–1916 | 29.65–31.93 | 138 | M |

Log-line swaps inside a stage happen 85 frames after the stage's counter-0 frame and then every 84 frames (1.40 s). Blank-text frames:
run 1 at f95, 252, 366, 450, 594, 678, 762, 870; run 2 at f1193, 1343, 1457, 1541, 1685. The failure message comes at f1762. (M)

**2. Resting-frame inventory (Initializing, f60, unless stated)**

| Element | Geometry (clip px) | Colour | Notes | M/E |
|---|---|---|---|---|
| Page background | full frame | #040404 | flat, no texture or vignette (corners and centre all read 4,4,4) | M |
| Front card | x 765–2464 (1700 w), y 788–1180 (393 h) | fill #161616; 1-px border, peak lum ~46 (≈#2e2e2e) | corner radius ≈38 px (circle fit to the edge profile: offsets 15/7/3 px at dy 8/16/24). No visible drop shadow beyond the stack. | M |
| Card inner padding | left 45 px (card edge 765 → bar border 810); right 45 (2420 → 2464) | | | M |
| Ghost cards (upcoming stages), stacked *below* the front card | 3 at Init: bottoms at y 1207, 1234, 1261 (pitch ≈26.7) | fill ≈#131313; bottom borders lum 40 → 37 → 30 (dimmer with depth) | Each is inset ≈30 px per side per level (widths ≈1640/1580/1520, E: measured inside the corner radius). The count equals the stages still to come, capped at 3: Init 3, Cloning 3, Installing 2, Building 1, Deploying 0, failed Building 1. | M (y, count), E (width) |
| Finished-stage tabs, stacked *above* the front card (from Cloning on) | Tab pitch 89 px (front tops 788 → 833 → 877 → 921). The nearest tab is x 795–2435, then 825–2405, then 854–2375 (inset 30 per side per level). | fill #161616, border as the card | Each shows icon, label (#969696) and duration in mono (#737373, e.g. "2.4s"). At most 3 tabs (the oldest drops off at Deploying). | M |
| Whole stack | vertically centred: each new tab moves the stack top up 44.5 and the front card down 44.5 | | stack top 787 → 742 → 698 → 654 (Init → Building); front-card top 788 → 833 → 877 → 921 | M |
| Stage icon (front) | x 814–853, y 815–853 (≈39×39) | #fdfdfd (white) | gear (Init), download tray (Cloning), package (Installing), layered stack (Building), rocket (Deploying), filled check circle (Deployed, 53×54 at 810–862 × 940–993). Tab icons are grey. | M (box, colour), E (glyph identity) |
| Stage label (front) | "Initializing" x 889–1081, cap height y 819–848 (30 px) | #fcfcfc | sans (Geist/Inter-like), ≈14 css, medium weight (E) | M |
| Elapsed counter | "0s" x 2308–2352, y 819–849 | #fbfbfb | mono with a slashed zero; integer seconds; ticks every 60 frames | M |
| Spinner | x 2384–2416 (≈33 px), centre (2400, 835.5) | stage colour (Init #56bada) | ~1/3 arc, turns **clockwise at 6°/frame = 1 rev/s**, linear (0° → 363° over f20–80) | M |
| Progress bar (track) | outer x 810–2420, y 890–1055 (1610×166) | track #191919, border lum ~40 | rounded, radius ≈20–25 px | M (box), E (radius) |
| Dot matrix inside the bar | 16 rows, y 904–1037, pitch 8.87 px; dots ≈5 px with ≈4 px gaps; ≈177 columns (x ≈827–2400) | unlit dots #434344; sparse brighter grey "twinkle" dots scattered in the empty part | lit dots take the stage colour (see section 4) | M (rows, pitch), E (columns, dot size) |
| Fill (lit region) | grows left → right from about 10 % at the start of a stage to about 76–80 % at its end, then resets for the next stage (curve in section 5) | stage colour, a brighter leading edge, a softer glow just past the edge | a chevron/diagonal brightness pattern drifts rightward inside the fill | M (edge), E (pattern) |
| Scan band | one bright vertical band ≈60 px wide | stage colour, bright | At each stage start it sweeps from the fill edge to the bar's right end in ≈32 frames (≈42 px/frame, constant speed), then is gone. Seen at x 1796–1861 at f30. | M (one sweep timed on the kymograph), E (others) |
| Log line | y 1100–1131. Timestamp x 811–1063; message from x 1102 | timestamp #fafafa, message #9d9d9d | mono, advance 21.33 px (≈12 css), gap ≈36 px between timestamp and message. Long messages truncate with "…" | M |
| Redeploy button (disabled while running) | x 1217–1485, y 1357–1456 (≈269×100) | bg #0c0c0c, border ≈#191919, text #818181 | radius ≈ button-height/4 (E) | M |
| Redeploy button (enabled) | same | bg #161616, text #fbfbfb | | M |
| Redeploy button (hover) | same | bg #252525 (lum 37) | | M |
| Checkbox | x 1522–1560, y 1387–1425 (39×39) | unchecked: fill #3a3a3a, border #858585. Checked: fill #fdfdfd with a dark tick. | small radius (E) | M |
| Checkbox label "Fail the build next time" | x 1587–2011, same row | #a0a0a0 | sans, same size as the button text (E) | M |
| Controls row position | button top 1357 (Init) → 1401 → 1446 → 1490 (Building onward) | | moves down 44–45 per added tab, together with the front card | M |
| Pointer | white fill, bbox ≈46×78 (x 228–272, y 1798–1874 at rest) | white with a dark outline | macOS-style arrow drawn by the recorder: it shrinks while the mouse is down (white area −24 %) | M |

**Deployed state (f1020) extras**
| Element | Geometry | Colour | M/E |
|---|---|---|---|
| "Deployed" label | x 893–1075, y 952–988 | #fcfcfc | M |
| Total "15s" | right-aligned like the counter | white-ish | E |
| Check badge | 53×54 at (810–862, 940–993) | white circle #fcfcfd, dark check | M |
| 5 duration chips | y 1035–1111 (76 h). x 810–1132, 1150–1433, 1452–1756, 1775–2064, 2083–2405. Gaps 18–19 px. Text "Initializing 2.4s · Cloning 1.9s · Installing 3.8s · Building 4.6s · Deploying 2.7s" | border lum ~27–30, fill ≈#181818, text #979797 | M |
| Log "11:34:27.231 Ready in 15s" | y 1231–1264 | #f7f7f7 (whole line white) | M |
| Tabs | Installing 3.8s / Building 4.6s / Deploying 2.7s (Cloning dropped off the top). Tops 655, 744, 832; front card 921–1314. | tab text #969696, duration #737373 | M |

**Failed state (f1850) extras**
| Element | Value | M/E |
|---|---|---|
| Card border | red #6e2e38 | M |
| Label "Building", counter "2s", × icon, log message | red #da5a72 / #dc5a72 / #d75a71 / #cf5c72; icon #f0526d | M |
| Fill | red #df5873 dots in random noise, re-randomised almost every frame (123 of 129 frame gaps are 1 frame) up to x ≈1682; past that, dim red noise #362429 to the end of the bar | M |
| Log | "11:34:53.535 Building failed after 2.8s" | M (read) |
| Redeploy | enabled (white text) | M |

**3. Element × moment**

Cells say what the element does in that moment. "=" means unchanged from the previous moment.

**A0–A1 Initializing (f0–161) and T1 (f162–194)**
| Element | A0 f0–9 | A1 f10–161 | T1 f162–194 |
|---|---|---|---|
| Stack | front card + 3 ghost cards, static | = (static, M) | Old card flattens into a header-only tab while a new card appears inside it, starting blurred and slightly smaller. During f162–170 the old card briefly flares wider at the bottom, trapezoid-like (E). Stack top 787 → 706 (f174, overshoots 36 px past target) → settles at 742 by f194 (M). Ghost bottoms 1262 → 1226 (f170) → 1308 (f190) → 1306 (2-px overshoot, M). |
| Tab "Initializing" | — | — | Appears at the top (y 744–833). A cyan colour wash sweeps across it right → left f172–186 and fades by ~f190. Its duration "2.4s" (grey mono) fades in f180–188 (E). |
| Front card content | Placeholder state (M, f0 crop): "Initializing" with gear, **no counter and no spinner**, an **empty bar track with no dot grid**, and log timestamp "--:--:--.---" with "Running build in Washington, D.C. (iad1)". | f10: counter "0s", spinner, dot grid and timestamp 11:34:27.231 all appear (E: first motion frame). Counter 0s → 1s at f70 and 1s → 2s at f137 (both M, the second confirmed on a frame-by-frame crop; 67 frames apart, not 60). Log swaps at f95 to "Retrieving list of deployment files…": old text out f93–94, blank f95–97, new text fades/blurs in f98–103 (M). | Card body swaps to "Cloning", counter 0s (zero at f167, M). Content is blurred f174–~184, then sharp (E). New timestamp 11:34:29.636 and message "Cloning github.com/acme/storefront (Branch: main, Commit: 3f2…" |
| Bar fill | empty | Cyan fill from f11. Leading edge x 987 (f11) → 1371 (f43) → 1670 (f75) → 1885 (f107) → 2002 (f139) → 2086 (f161) (M). The scan band sweeps f~10–42 (M). | No fill colour f162–172 (M). New violet fill + scan band from f173 (M). |
| Spinner | static | clockwise, 1 rev/s (M) | changes to violet with the new card |
| Redeploy / checkbox | disabled, unchecked | = | slide down 1392 → 1436 (row marker) over f162–176, ease-out, no overshoot (14 frames, M) |
| Pointer | absent | absent | absent |

**A2–A5 Cloning, Installing, Building, Deploying, with T2–T4**
| Element | A2 Cloning | T2 f276–294 | A3 Installing | T3 f504–522 | A4 Building | T4 f784–814 | A5 Deploying |
|---|---|---|---|---|---|---|---|
| Stack | 1 tab + front + 3 ghosts | top 742 → 698, ghosts → 2; ease-out over 18 frames, no visible overshoot at the top; bottom 1306 → 1325 → 1324 (M) | 2 tabs + front + 2 ghosts | top 698 → 654 over f504–522; bottom overshoots 1343 then 1341 (M) | 3 tabs + front + 1 ghost | Top stays 654 (the Init tab leaves as Deploying's tab arrives); wobble 652–655 f798–814. Bottom 1341 → 1315 over f784–798 (last ghost gone, M). | 3 tabs (Cloning, Installing, Building) + front + 0 ghosts |
| New tab | — | "Cloning 1.9s" tab, violet wash (E) | — | "Installing 3.8s" tab, magenta wash (E) | — | "Building 4.6s" tab, amber wash (E) | — |
| Counter | 0 → 1 s at f227 | resets | ticks f341, 401, 461 (3 s max) | resets | ticks f569, 629, 689, 749 (4 s) | resets | ticks f845, 905 (2 s) |
| Log (swap frames M; text read) | f252 → "Cloning completed: 412ms" | new ts 11:34:31.542 'Running "bun install"' | f366 "Resolving 1,284 packages…", f450 "Linked 1,284 packages in 2.1s" | new ts 11:34:35.352 'Running "next build"' | f594 "Creating an optimized production build…", f678 "Compiled successfully", f762 "Collecting page data…" | new ts 11:34:39.957 "Uploading build outputs…" | f870 "Deploying to 18 regions…" |
| Fill | violet, edge to ≈2022 by f275 | no colour f276–290 | magenta, edge ≈1079 (f291) → 2062 (f503) | no colour f504–515 | amber, edge 1076 (f524) → 1473 (f588) → 1739 (f652) → 1932 (f716) → 2054 (f772) | no colour f784–791 | green, edge ≈1529 (f840) → 1967 (f920) |
| Controls | row at 1436 | → 1481 over f276–294 (M) | = | → 1525 over f504–522 (M) | = | = (no move, M) | = |
| Pointer | absent | | | | | | absent |

**T5 Deployed arrival (f943–990) and B0 idle**
| Element | What happens | Frames | M/E |
|---|---|---|---|
| Redeploy | enables instantly: text #878787 → #fbfbfb, bg #0c0c0c → #161616 | f943 (one frame) | M |
| Deploying card | Collapses upward: front-card bottom 1315 → 1199 by f952 while the content blurs. "2s" slides off the right. | f944–952 | M (bottom), E (blur) |
| New Deployed card | Appears under the collapsing card at full height, bottom 1349 at f954. Damped spring: 1349 → 1296 (f964) → 1318 (f976–978) → 1315 (f986). About 32 frames, one visible overshoot each way. | f953–986 | M |
| Tabs | Cloning leaves the top; Deploying becomes a tab with a green wash sweeping left → right and fading. "2.7s" fades in. | f955–973 | E |
| Check badge | empty ring (f958–964) → white disc (f967–973) → check stroke drawn (f976–982) | f958–982 | E (3-frame sampling) |
| Chips | appear left → right ~3 frames apart (chip 1 ≈f964 … chip 5 ≈f976), each blurring or fading in over ~6 frames | f964–982 | E |
| "Deployed" label | blurs in | f979–988 | E |
| Log | "11:34:27.231 Ready in 15s", all white | visible from ≈f955 | E |
| Spinner | gone (replaced by the badge on the left; the right side shows "15s") | from f953 | E |
| Bar | no bar in the Deployed card (the chips take its place) | from f948 | M (chroma ≈0 from f985) |
| Whole frame | completely still | f985–1023 | M |

**B1–B4 pointer interaction and R reset**
| Element | B1 f1026–1063 | B2 f1064–1078 | B3 f1078–1100 | B4 f1101–1107 | R f1108 |
|---|---|---|---|---|---|
| Pointer (tip ≈ top-left of the white bbox) | Enters at the bottom-left (66, 1564) at f1026, heads down-right to (544, 1836) by f1035, then curves up-right: (1076, 1724) f1044, (1322, 1644) f1050, (1500, 1626) f1062. Ease-out into the checkbox. | over the checkbox (≈1522–1560 × 1520–1558); **shrunk** f1064–1075 (mouse down), normal size at f1076 | moves left onto "Redeploy" (≈x 1300–1400) by ~f1086 | over the button text; shrunk (mouse down) ~f1096–1106 (E) | Stays put while the layout jumps up beneath it, then leaves (see C1) |
| Checkbox | unchecked | **ticks at f1078** (two frames after release), no visible fade at 1-frame resolution | checked | checked | checked (persists through run 2) |
| Redeploy | enabled, bg #161616 | = | **hover**: bg 22 → 27 → 30 → 31 → 34 → 34 → 36 → 37 lum over f1088–1094 (7 frames, ease-out) = #161616 → #252525 | **press**: outer box shrinks ≈4 px per side (270 → 262 wide, −1 to −2 tall), i.e. scale ≈0.97, f1101–1107 | Hard cut to disabled (text #898989). Bg fades 17 → 12 lum over f1108–1114. |
| Card | Deployed, static | = | = | = | **Instant swap** at f1108 to a fresh Init layout (stack top 786, bottom 1262, controls row 1392). No transition frames. |

**C1–C4 Run 2 (f1108–1760)**
Identical choreography to run 1 (same transitions, colours and message cadence; the T1-type overshoot repeats). Differences:

| Element | Run 2 |
|---|---|
| Timestamps | Init 11:34:45.415, Cloning 11:34:47.824, Installing 11:34:49.729, Building 11:34:53.535 (read) |
| Stage lengths | Init 150 frames (run 1: 157), Cloning 114, Installing 228, Building cut at 161 (M) |
| Checkbox | checked throughout (M) |
| Pointer | Leaves the controls at f1110 (1362, 1626) and eases to (226, 1798) by ≈f1146. It rests there (bbox 228–272 × 1798–1874) from f1146 to f1820, unchanged (M). |
| Fill edges | Init 975 (f1109) → 2089 (f1252); Building 1078 (f1615) → 1789 (f1760) (M) |

**F Failure (f1761–~1778) and G failed idle**
| Element | What happens | Frames | M/E |
|---|---|---|---|
| Fill | Amber → red in one frame. The pattern switches from the drifting chevrons to random per-dot noise that re-randomises nearly every frame. The lit region ends at x ≈1682 (the amber edge was 1789 at f1760: the glow tail is gone). The rest of the bar also gets dim red noise. | f1761 onward | M |
| Counter / spinner | "2s" turns red and freezes; the spinner is replaced by a red × | f1761–1763 | E (sheet), M (colours) |
| Label + icon | "Building" fades to red, icon red | ≈f1763–1769 | E |
| Log | old text blank f1762–1764, then "Building failed after 2.8s" in red blurs in ≈f1765–1770 | f1762–1770 | M (blank), E (fade-in) |
| Card border | fades to red #6e2e38 | ≈f1766–1778 | E |
| Stack / ghosts | unchanged (3 tabs + front + 1 ghost) | | M |
| Redeploy | enables instantly (text #fbfbfb) | f1761 | M |
| Pointer (G) | Rests until ~f1820. Then f1824–1884 travels right and up from (248, 1866) to (1266, 1682), about 90 px below the button's bottom edge, and backs down to ≈(1266, 1860) by f1914. **No hover**: the button bg stays lum 22 throughout (M). | f1824–1916 | M |
| Clip end | f1916 (31.93 s), still in the failed state | | M |

**4. Stage colours (97th-percentile ink, mid-stage)**

| Stage | Fill near the leading edge | Fill body | Spinner | Mean of all saturated px | M/E |
|---|---|---|---|---|---|
| Initializing | #58a6c1 | #4d879e | #56bada | (49,99,118) | M |
| Cloning | #8d78c6 | #7263a6 | #9985d2 | (98,84,138) | M |
| Installing | #ca87ad | #9a5179 | #cf69a0 | (120,60,94) | M |
| Building | #d5b651 | #9b8957 | #e0bc50 | (116,98,45) | M |
| Deploying | #54c290 | #549279 | #5bd5a2 | (54,120,92) | M |
| Failed | #df5873 (noise dots) | dim area #362429 | × #d75a71 | (128,52,66) | M |

The tab wash during transitions uses the finished stage's colour (E).

**5. Fill-progress curve (leading edge, clip x; inner dot area ≈827–2400 = 1573 px)**

| Stage (frames) | Edge at stage start → end | Fraction start → end | Shape |
|---|---|---|---|
| Init run 1 (152) | 987 → 2086 | 10 % → 80 % | Decelerating. Successive 32-frame gains are 384, 299, 215 … px, a ratio ≈0.74 per 32 frames, which gives τ ≈106 frames ≈0.68 × stage length (M points, E model) |
| Building run 1 (275) | 1076 → 2054 | 16 % → 78 % | Gains of 215, 182, 138, 127, 101, 93, 71 px per 32 frames: τ ≈200 frames ≈0.72 × stage length |
| Run 2 Init (150) | 975 → 2089 | 9 % → 80 % | same as run 1 |
| Run 2 Building (cut at 161) | 1078 → 1789 | 16 % → 61 % | same curve as run 1, cut short by the failure |

Model (E): `progress ≈ p0 + (1 − p0)·(1 − e^(−t / (0.7·D)))` with p0 ≈ 0.1 and D the stage duration. It never reaches 100 %: it ends around 76–80 %, and the next stage's bar starts over. Edge values are ±15 px because of the dot pattern; the edge in Cloning, Installing and Deploying is noisier.

**6. Open points / lower-confidence items**
- Run 1 Init counter: 1 s at f70, 2 s at f137 (67 frames, confirmed on a crop). Every other tick in the clip is exactly 60 frames apart, so this is probably a one-off hitch in the source page's timer.
- f0–9 is a placeholder state (no dot grid, no counter, timestamp "--:--:--.---"). Whether the grid and counter fade in at f10 or just appear wasn't checked frame by frame.
- Run 1 Init lasts 157 frames, but its label and timestamps say 2.4 s (144). Run 2 Init lasts 150. The other stages match their labels to the frame.
- Transition internals (blur amounts, the trapezoid flare in T1, the tab wash direction, the chip stagger, the check-draw timing) come from 2- and 3-frame contact sheets and are E.
- Corner radii of the bar, button and checkbox are E. The card radius (≈38 px ≈ 13 css) is M from an edge fit.
- Scale: ≈2.96 clip px per CSS px is a best fit, not a certainty (alternative ≈2.8). See section 0.


</details>

#### Diff and merge (mine against both blind tables)

Every row or cell the blind tables have and mine doesn't is listed here. Each is either added or argued against, and every disagreement was settled by measuring.

| # | What | Analysis said | Mine | Blind A | Blind B | Settled by | Result |
|---|---|---|---|---|---|---|---|
| 1 | The old front card at a fold | "folds up into a thin row" | Lifts ~12 px past its row slot and settles | Tilts in 3D: a trapezoid wider at the bottom, f163–171 | "Overshoots by 36 px" (fold 1) | Zoomed right-edge crops of fold 1: its edges lean out for ~0.2 s. Title track at fold 4: 322 → 279 → 292, so the lift is a fixed −13 px | **Added:** a rotateX tilt (~16°, 0.2 s) and the −12 px lift |
| 2 | The new front card | "grows in under the rows" | Starts at the peek slot | "Back lip tilts up and grows into the front card" | — | Title tracks: fold 1 goes +7 → −6 → 0 (deck re-centring); fold 4 rises +20 → 0, no overshoot | **Two paths,** by whether the deck re-centres |
| 3 | Log swap | blur, ~0.2 s (E) | blur only | The old line moves up 5–8 px with blur (2 f); the new one rises from +4 px; settled +10 f | Blank 2–3 f, fade-in ~6 f | A's frame counts agree with B's | **Added:** the slide |
| 4 | Log beat | evenly spaced (E) | every 1.4 s from stage start (13 swaps) | swaps listed by frame | 85 f, then every 84 f | All agree | 1.4 s |
| 5 | Fill law | linear (E) | 0.893·(1 − e^(−1.64u)), ends ~0.72 | ends 77–79 % | ends 76–80 %, τ ≈ 0.7 D | Same detector on clip and piece through Building: the piece ran 8–14 px ahead mid-stage. Refit: **0.959·(1 − e^(−1.4u))**, within 0.007 of all 7 points. The blind 77–80 % reads the edge further right (into the glow ahead); the edge column itself ends at ~0.72 of the cell span, confirmed on 3× crops | Refit |
| 6 | Chevrons | ~1 bar-width a second (E) | field drifts right ~60 px/s; cells toggle in place | — | — | Blurred-field correlation | 60 px/s, per-cell fixed thresholds |
| 7 | Spark | a stationary bright column, ~0.3 s | sweeps right at ~965 px/s | ~48 clip px a frame for ~27 f (= 960 px/s) | crosses in ~32 f | All agree | Sweep |
| 8 | Redeploy hover | — | bg #161616 → #252525 | ramps over ~16 f | over f1088–1094 | Patch brightness per frame: 22 → 37 over f1089–1095 (7 f) | **B right:** 150 ms |
| 9 | Redeploy press | — | scales ~0.985 | — | ~0.97 while pressed, f1101–1107 | Button edges per frame: left +2 px, top +1, in one frame | ~0.96, instant |
| 10 | Red static rate | flickers randomly | — | stepped at 10 Hz (every 6th frame) | changes almost every frame | Bar-region frame differences: big re-rolls every 6 f (1786, 1792, 1798, 1804), smaller changes between | **Both:** a 10 Hz re-roll plus a partial half-step re-roll |
| 11 | Failed border and title | red | red | border to ~#6c2c36 | border fades to #6e2e38 over f1766–1778; title fades | Frames | **Added:** a 0.28 s fade |
| 12 | Opening hold | — | 0–0.167 s, pending | f11 is the first stage start | f0–9 placeholder | All agree | Pending 0.167 s |
| 13 | First stage length | 2.4 s | bar 0.167 → fold 2.683 | 152 f vs a 2.4 s label | 157 f; one 67-frame tick | Fold detection in clip and piece: the first fold lands 2 f late with a 0.117 s lead | Lead 0.133 s, the chips stay 2.4 |
| 14 | Timestamps | 11:34:27.231 + elapsed | literal per stage | — | match the frame count to 0.12 s | The clip's stamps carry ms jitter (29.636, not 29.631) | **Literal stamps** for runs 1 and 2 |
| 15 | Peeks | two thin edges | 3 | up to 3 lips | 3, 3, 2, 1, 0 | Edge profiles | 3, one per remaining stage |
| 16 | Deployed arrival | ~0.3 s | slides over like a fold | f947–950 tilt and blur; arrives f956–962 | springs in with overshoot each way (E) | The Deploying body blurs out (C947–950), unlike other folds where it vanishes in a frame | **Added:** a blur-out for the last body; the entry uses the measured fold 4 path (B's overshoot is E, not seen on the title track) |
| 17 | Chips | ~50 ms apart | ~0.04–0.05 s | ~3 f apart | ~3 f apart | All agree | 0.045 s |
| 18 | Deploying timer at arrival | — | — | "2s slides right past the card edge" | — | Seen on A's crops only; it leaves with the tilted card | Not built (one card's header, ~3 f) |
| 19 | Lit colours | brightest cells | top 30 % of saturated pixels | centre samples, a little darker | near-edge and body columns | The three methods differ by method, not by stage | Mine for lit cells; B's near-edge values match my edge colours |
| 20 | Pointer after the failure | — | — | — | Returns toward Redeploy, no hover | Clip only | Nothing to build |
| 21 | Scale | × 0.33 | ÷ 3 | ~3 | ~2.96 | All agree | ÷ 3 |


### Round 1 handover (Making, 2026-12-03)

**Where the code lives:**
- `app/deployment-deck/page.tsx`.
- `components/deployment-deck/`: Motion for the rows and swaps, a canvas for the LED track, shadcn controls around it.
- Colours and sizes: `components/deployment-deck/deck-config.ts`, plus `--deck-page` and `--deck-card` in `app/globals.css`. The LED track is `led-bar.tsx`.

**State:**
- **Round 1** (https://claude.ai/artifact/JdGfec9yEbNMBW3ZnCmcUy) was built before the method existed. The main thread pulled it back to **Making** for a second round: blind tables, the review gate, then a new artifact.
- **That round hasn't started:** no study, no code changes since round 1.

**Still different from the clip:** see "Fell short" above:
- the icons are Lucide line icons, where the clip's are filled duotone glyphs;
- the log lines are evenly timed (estimated);
- the deck sits a few px off, and the title font may be Inter rather than Geist;
- reduced motion, phones and the artifact viewer aren't checked.

**Next step:** the brief's step 2, study twice and blind.
1. Extract the clip at a steady rate. Check its true frame rate first.
2. Write your table, with rest and hover as their own columns.
3. Run a blind table, merge the two, and commit.
4. Then rebuild, self-check, gate and export round 2.

Watch for:
- the LED grid: ~178 × 16 cells on a ~2.9 px pitch, measured;
- the log's swap timings, which round 1 only estimated;
- the icons: if no library has the duotone set, draw them.


### 2026-12-02: replica, https://claude.ai/artifact/JdGfec9yEbNMBW3ZnCmcUy

Built at `app/deployment-deck/` and `components/deployment-deck/`. Checked against the clip at its working size (a third of 3272 × 2160), at three moments side by side: mid-Installing (6.0 s), Deployed (17.5 s) and the failed run (30.5 s).

- **Matched:**
  - **The deck:** the geometry (front card 565 × 130, 30 px rows each 10 px narrower per side, at most three, cards still to come peeking below), the surfaces (page #040404, card #161616) and the controls 60 px below.
  - **Timings:** the clip's stage times (2.4, 1.9, 3.8, 4.6, 2.7 s, measured from its own timeline), with the Deployed card at ~15.4 s.
  - **Stage colours:** each is the brightest of its LED cells in the clip: cyan #4b9ab9, violet #a491d4, magenta #b65a8c, amber #b99a40, green #74c3a0, and failure red #eb5271.
  - **Copy:** every log line, the clock from 11:34:27.231, the chips and "Ready in 15s", and "Building failed after 2.8s" with the red border, title and ×.
  - **The LED track:** the clip's fine grid (~178 × 16 cells) with dithered chevrons, a solid bright edge, a glow ahead of it, grey cells with twinkles and an igniting spark. Red static on failure.
  - **Motion:** the fold into a row with a wash of the stage colour, the next card rising in, the blur swaps, the chips blurring in one by one, and the check popping in.
- **Changed from the recipe, and why:** built ourselves (Motion and a canvas track), not adapted from Skecher UI's `deployment-process`. Seen running in `/lab/skecher-ui`, Skecher's version reads as outlined, overlapping cards, where the clip has clean filled rows. The clip's LED grid is also much finer than Skecher's. Building it ourselves also keeps an unlicensed file out of the published page.
- **Corrected from the analysis:** the LED grid is ~178 × 16 cells on a ~2.9 px pitch, not ~122 × 10.
- **Fell short, still different:**
  - **Icons:** the clip's are small filled duotone glyphs; ours are Lucide line icons.
  - **Log timing:** the lines are spaced evenly through each stage. The clip's swap points were hard to read from the frames, so they're estimated.
  - **Small offsets:** the deck sits a few pixels lower and to the right of the clip's on the page. The title type is Geist; the clip's may be Inter.
  - **Not checked:** reduced motion, phones and the artifact viewer itself.
- **What it took:** frame captures on a frozen clock showed half-finished swaps until Motion's browser-run animations were switched off in the capture script (`npm run record` does the same). That's worth knowing for every Motion piece checked this way.
- **Learned about libraries:** Skecher UI's `deployment-process` was close in structure but not in look. I've told Libraries.
