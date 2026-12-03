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
status: Making
thread: local_a9ac9fd7-cfdb-416d-84b1-388a5fc76a73
slot: piece-slot-1
made: [https://claude.ai/artifact/JdGfec9yEbNMBW3ZnCmcUy]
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

Timings from the first run (stages 2.4, 1.9, 3.8, 4.6 and 2.7 s, as the chips report) and counted from 20 fps frames. In the clip, run 1 starts at 0 s: Cloning ~2.4 s, Installing ~4.3 s, Building ~8.1 s, Deploying ~12.7 s, Deployed ~15.4 s. Run 2 starts ~18.2 s and fails in Building at ~29.3 s.

| # | State or move | What you see | Time | How known |
|---|---|---|---|---|
| 1 | Stage running | Front card: icon, stage name, a counting timer ("0s", "1s"…) and a spinner ring in the stage colour; the LED bar filling; a log line below | the stage's duration | measured (frames) |
| 2 | → log swaps | The log message changes with a blur swap (timestamp stays) | 2–3 messages per stage | measured (frames) |
| 3 | → stage done | Bar reaches the end; the card's content blurs and fades; the card folds up into a thin row on top of the deck, washed with a glow of the stage colour that fades | ~0.15 s fold, glow fades over ~0.4 s | measured (20 fps frames) |
| 4 | → next stage rises | The next card grows in under the rows, its content blurring in; its timer starts at 0s | ~0.25 s | measured (20 fps frames) |
| 5 | → finished row settles | The new row shows the stage's duration in mono on the right ("2.4s") | ~0.3 s after the fold | measured (frames) |
| 6 | → last stage done | Deploying folds up as the others; the final card arrives with an empty circle and the total ("15s") | ~0.3 s | measured (20 fps frames) |
| 7 | → summary | Five duration chips blur in one after another, left to right; the circle pops white and a check appears; "Deployed" fades in | chips staggered ~50 ms; done ~0.7 s after the fold | measured (20 fps frames) |
| 8 | → Redeploy enabled | The Redeploy button's label turns from grey to white | at the end of the run | measured (frames) |
| 9 | → Redeploy (second run) | The deck resets and starts again at Initializing | at ~18.2 s; reset ~0.3 s | measured (by Making), reset estimated |
| 10 | Failure | With "Fail the build next time" ticked: at Building the card turns red, its bar fills with red static, the spinner becomes an ×, and the log reads "Building failed after 2.8s" | at ~29.3 s | measured (by Making) |

**Always moving or following the pointer.**

| What moves | How it moves | Speed, period or range | How known |
|---|---|---|---|
| Filled LEDs | A chevron (">>>") of brightness runs left to right through the filled part | ~2 chevrons visible, moving ~1 bar-width a second | estimated |
| Leading edge | A bright full-height column of cells at the fill edge | moves with the fill | measured (frames) |
| Unfilled LEDs | Dim grey; random cells twinkle brighter | sparse | measured (frames) |
| Spark | Early in a stage, a bright column appears out ahead of the fill (an igniting spark) and fades | ~0.3 s | measured (frames) |
| Spinner | A ring in the stage colour turning beside the timer | ~1 turn a second | estimated |
| Timer | Counts whole seconds | 1 s steps | measured |

**Not shown in the clip.**

| Situation | What we'll make it do | Why that choice |
|---|---|---|
| Redeploy during a run | Disabled until the run ends (the clip shows its label grey during a run) | The clip shows the disabled look |
| After a failure | Redeploy enabled; unticking the box lets the next run succeed | Matches the success path |
| Keyboard | The checkbox and button are focusable; the stage list is an ordered list with a live status line | Skecher's version does this |
| Reduced motion | No chevron or twinkle; stages swap with a fade | Standard practice |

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
| History stacks up | S | Finished stages fold into rows above the front card; at most three rows show (the oldest drops off) | 3 rows | measured (frames) |
| Summary at the end | S | A Deployed card with a chip per stage | — | measured |
| Failure path | S | A checkbox makes the next run fail at Building | — | measured |
| Redeploy | S | Restarts the run when the last one has ended | — | measured |

### Layout

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Front card | S | Wide, short card | ~560×130, radius ~12 | measured × 0.33 |
| Card padding | F | Comfortable | ~18 px sides | measured × 0.33 |
| LED bar | S | Full card width inside the padding, rounded | ~530×53, radius ~7; ~178 columns × 16 rows of cells on a ~2.9 px pitch | measured (by Making, counted at full resolution) |
| History rows | S | Thin rows stacked above, each a little narrower going up, as if further back | ~30 px tall; each ~10 px narrower per side than the one below | measured × 0.33 |
| Cards behind | F | Two thin card edges peek below the front card | ~8 px each, narrower | measured × 0.33 |
| Controls | F | Centred below the deck: Redeploy button, then checkbox and label | button ~87×32 | measured × 0.33 |

### Motion

- **What drives what:** a stage clock drives the bar fill, timer and log swaps; each stage change runs one layout transition (front card folds into a row, the next card rises).
- **Springs per part:** fold and rise are both quick and unbouncy.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Bar fill | S | Smooth, steady across the stage | linear over the stage's duration | estimated |
| Fold into a row | F | Quick collapse with a blur | ~0.15 s; Motion layout, `visualDuration: 0.2, bounce: 0` | measured (timing), estimated (spring) |
| Next card rises | F | Grows in, content blurs in | ~0.25 s | measured |
| Colour wash on a new row | F | The stage colour glows across the row and fades | ~0.4 s | measured |
| Log swap | F | Blur out, blur in | ~0.2 s | estimated |
| Summary chips | F | Staggered blur-in | ~50 ms apart | measured |
| Check pop | F | Circle fills white with a small scale pop | ~0.15 s | estimated |

### Material

- **Depth:** the front card is raised over the deck (cards behind and rows above are darker and narrower); the LED bar is a recessed well; the chips are flat outlined pills.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Page | F | Black | #040404 | measured (sampled) |
| Card | F | Charcoal with a faint 1 px lighter border | #161616 | measured (sampled) |
| Bar well | F | Slightly lighter inset | #1a1a1a | measured (sampled) |
| Stage colours | F | One per stage, muted rather than saturated | Initializing cyan #4b9ab9 · Cloning violet #a491d4 · Installing magenta #b65a8c · Building amber #b99a40 · Deploying green #74c3a0 · failure red #eb5271 | measured (by Making: each stage's brightest LED cells) |
| Text | F | Title white, rows grey, logs: timestamp white, message grey | ~#f2f2f2 / ~#9a9a9a | estimated |
| Failed card | F | Red border and title, red log message | #eb5271 | measured (by Making) |

### Drawn with

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| LED cells | S | Small square cells in a grid; filled ones in the stage colour at varied brightness; unfilled ones dim grey | ~2.9 px pitch | measured (by Making, counted at full resolution) |
| Red static | F | On failure, filled cells flicker randomly in red | — | measured (frames) |

**How the marks move.**

| Phase | What the marks do | Values | How known |
|---|---|---|---|
| Fill | Cells left of the fill edge take the stage colour, brightness from a moving chevron pattern and a Bayer-like threshold | — | measured (frames), method estimated |
| Edge | A full-height bright column at the fill edge | 1–2 columns | measured |
| Twinkle | Random unfilled cells brighten briefly | sparse | measured |
| Fail | Filled cells re-randomise each frame in red; the fill stops | — | measured (frames) |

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
### Handover, round 2 (piece thread, 2026-12-03, stopped by a usage limit)

**State:** round 2's study is **part-done**. No code has changed yet. The two blind tables were started and then stopped before they finished, so **run them again** (piece.md step 2, the same fixed prompt). If anything is left of them, it's in the scratchpad (`blindA/`, `blindB/`), but don't count on it.

**Media made (local, main folder):** `reference/x-stoicdesignn-2127646050039267684/r2/`:
- `s60/f0001.jpg`…`f1917.jpg`: the whole clip at a steady 60 fps, at a third of full size (1091 × 720), which is 1 px = 1 CSS px. Frame N is at t = (N − 1)/60.
- `full/t*.png`: full-resolution stills.
- `gray818.raw`: an 846 MB greyscale dump, used to check the frame rate. Delete it.

**My table so far** (all measured unless marked; CSS px = clip px ÷ 3):
- **Frame rate:** truly 60 fps (no identical consecutive frames).
- **Events** (from frame differences): run 1 starts at **0.167 s**. Before that (0–0.167) there is a **pending state**: the bar is empty with no cells, the timestamp reads `--:--:--.---`, and there's no timer or spinner. Folds happen at 2.683, 4.583, 8.383, 13.000 and 15.717 (Deployed). The Redeploy press is at **18.45**. Run 2 starts there with no pending state. Its folds are at 20.867, 22.767 and 26.583, and it fails at **29.333**.
- **Log swaps:** every **1.4 s from each stage's start**, all 13 checked across both runs (Init 1.57; Cloning 4.18; Installing 6.08 and 7.48; Building 9.88, 11.28 and 12.68; Deploying 14.48). Round 1 spaced them evenly. Cloning's second line is "Cloning completed: 412ms".
- **The fold is not a shrink.** The next card slides **up and over** the old one, covering its body and leaving only the old card's header showing as a row. On the first frame it's narrower and see-through, and it's full width by about 0.05 s. Its body is empty for about 0.18 s, then the bar and log **blur in** (about 2.88 → 3.0 s for fold 1). The deck re-centres smoothly. The new row's **wash is a sweep of the stage colour, left to right**, that starts about 0.17 s after the fold, lasts about 0.25 s, and leaves the row's duration ("2.4s") showing on the right as it passes.
- **Geometry:**
  - Front card 567 × 131, radius about 12.
  - Rows 29.6 apart, each 10 px narrower per side going up; at most 3 rows.
  - Cards still to come peek below, up to **3** of them (round 1 had 2): each 8.9 lower, inset about 12, 23 and 31 per side. They overflow the layout.
  - Layout height is rows plus the front card, centred.
  - The controls sit 58.7 px below the front card's bottom edge.
  - The bar well is 15 in from the card sides, 33.7 below the card top, and 536 × 55.7. Cells: 16 rows on a 2.96 pitch, about 179 columns.
  - The deck sits about 7 px left of the frame's centre.
- **The fill law:** the edge reaches p = **0.893·(1 − e^(−1.64·u))** of the bar, where u is the share of the stage elapsed. It fits Init, Installing, Building and the failure stop, and ends each stage at about 0.72, so **the bar never fills**. Round 1 filled linearly.
- **The bar's other marks:**
  - Ahead of the edge, a colour glow fades over about 45 px.
  - Behind the edge, the cells ramp brighter over about 30 px.
  - Chevron bands run about 82 px apart. Their speed is **not settled**: a correlation script (`scratchpad/mine/chev.cjs`) read 0 to −0.17 px a frame, which suggests the bands barely move or move left. Check by eye on full-rate crops.
  - The filled area mixes stage-colour cells with **pale near-white cells**.
- **The spark:** a column about 10 px wide that leaves the bar's left end at stage start and **sweeps right at about 965 px/s**, reaching the end about 0.55 s in. Round 1 had a static flash.
- **The summary:**
  - The Deployed card slides over the Deploying card the same way, arriving with an outline circle, "15s" and the log line.
  - The green wash sweeps the Deploying row.
  - The circle **fills white from its centre** (16.10 → 16.18), then the check shows.
  - The chips blur in left to right, about 0.04–0.05 s apart, each over about 0.12 s, from 16.08.
  - "Deployed" blurs in at 16.33 → 16.45.
- **Controls:**
  - While disabled, Redeploy is darker with grey text.
  - A **visible cursor** ticks the checkbox at about 17.9–18.0, then hovers and **presses Redeploy, which shrinks slightly** (about 0.985).
  - On the press the deck **resets instantly** to Initializing.
  - Ticked, the checkbox is a white box with a dark check; unticked, it's grey-filled.
- **Failure:**
  - The bar blanks for about 2 frames, then shows red static up to where the fill stopped.
  - The unfilled cells turn dark red.
  - Border, icon, title and timer ("2s") turn red, with an × in place of the spinner.
  - The log message blur-swaps to red "Building failed after 2.8s".
- **Icons:** duotone filled glyphs: a cog, an inbox tray with a down arrow, a package box, three stacked layers (top white, lower ones grey) and a rocket. No installed set matches (Tabler has no filled rocket and isn't duotone), so draw them from the full-resolution frames.

**Next step:**
1. Re-run the two blind tables.
2. Settle the chevron speed, the twinkles, the spinner speed and the cell colours by script.
3. Diff and merge, then commit the tables here.
4. Rebuild:
   - the fold becomes the next card sliding over the old one;
   - three peeking cards;
   - the pending start state;
   - the eased fill;
   - the sweeping spark;
   - the 1.4 s log beat;
   - the row wash as a sweep;
   - the radial check fill;
   - drawn duotone icons.
5. Gate, then export round 2 as a **new** artifact.

### Handover (Making, 2026-12-03)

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
