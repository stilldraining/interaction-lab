---
concept: Task toast stack
post: a1x45h-2125954480701329717
author: "@a1x45h"
what_it_is: A deck of dark task cards in depth; Skip drops the front card away in a blur, Done bursts into a soap-film ring that sweeps the card into a "Done" state.
kind: Interface
drawn_with: [Plain UI, Shader]
material: [Matte, Glow]
motion_feel: [Smooth, Snappy]
libraries: [Motion, Paper shaders]
status: In review
thread: none (the old thread is gone; a new card comes in rollout step 4)
slot: none (round 3 is review only; a slot is taken if a round 4 is needed)
made: [https://claude.ai/artifact/NPqbgAyfHBweqrC2emHwuz, https://claude.ai/artifact/GrXQ4v45DdZvJcmhZz1ruw, https://claude.ai/artifact/PSsdj6epS8p8APQfmsBLaY]
analysed: 2026-12-02
---

# Task toast stack

> A deck of dark task cards in depth; Skip drops the front card away in a blur, Done bursts into a soap-film ring that sweeps the card into a "Done" state.

**What it's like to watch:** a calm, quiet stack of to-do cards from an AI agent, with two blank sheets peeking over the top. Point at it and the stack fans out, the sheets behind lifting and tilting this way and that. Skip is a shrug: the card falls away, turning slightly and blurring out, and the next one swings level. Done is a small celebration: the white button squeezes like goo, pulling the card's text toward it, collapses into a dark orb in a cloud of specks, and a rainbow ring like the rim of a soap bubble rolls across the card, bending the text as it passes and leaving a quiet "Done · Just now" behind. Then that card fades where it is.

**Frames:** `reference/x-a1x45h-2125954480701329717/` (`states/`, `transitions/`, `overview.png`) (local only)

**Scale:** 1200×920, zoomed in on the card. Working size is video px × 0.6, so the card is 361×248 (close to a standard toast width). Every size below is at that scale, in CSS px.

## What makes it good

**Two exits with two different weights.** Skip is cheap and soft (the card just falls away, blurring out); Done is earned and bright (a ring that sweeps the whole card). Because the stack is so dark and still, the one burst of colour lands hard, and you want to press Done again.

## What happens

Timings from Making's frame-by-frame study (two blind tables and its own, in "What we made from it"), at the clip's 54 fps. Video px are converted at × 0.6.

| # | State or move | What you see | Time | How known |
|---|---|---|---|---|
| 1 | Resting | Front card sharp, two blank, darker sheets peeking above it | holds | measured (frames) |
| 2 | → hover the stack | The stack fans out: the sheets behind rise and tilt ±1–3°, alternating left and right, and a fourth sheet appears | eases in | measured (Making's study) |
| 3 | → hover Done | The tick icon in the Done pill turns from black to green | instant | measured (frames) |
| 4 | → click Skip | No press state. From the click the front card falls with an ease-in (~69 px), turns ~−1.5° and blurs out; it stays on top while it drops | ~190 ms | measured (Making's study, re-timed at a steady 54 fps) |
| 5 | → next card | The sheet behind comes forward and swings level from its own tilt, sharpening and brightening; cards behind darken rather than fade; its Done pill starts grey and lights ~0.28 s after the card arrives | ~250 ms (pill lights at ~0.28 s) | measured (frames, Making's study, 54 fps) |
| 6 | → press Done | The Done pill squeezes like goo to ~82% of its width (126 → 103 video px across its middle row, ~76 → 62 px), and the whole card's content is pulled ~9 px toward it, bending the text | ~0.17–0.20 s (9–11 frames) | measured (Making's study, 54 fps) |
| 7 | → orb, first beat | A grey pill wrapped in dotted specks | ~1 frame | measured (Making's study) |
| 8 | → orb, second beat | A dark pill inside ~30 specks with a pink halo | ~1 frame | measured (Making's study) |
| 9 | → sweep | A ring is born at the orb and rolls across the card. Its radius follows r ≈ 886·√t px (t in seconds), so it's fast at first and slows. Inside it the card is dark with white specks; outside it the old content stays. Text near the ring's edge bends outward | ~0.19 s from first visible to the far (top-left) corner | measured (Making's study, re-timed at a steady 54 fps) |
| 10 | → Done state resolves | A blurred green glow in the badge sharpens into a green check; "Done" (green) and "Just now" (grey) fade in; the card's border stays lit with an iridescent tint | fully sharp ~0.40 s after the burst | measured (Making's study, 54 fps) |
| 11 | Done, holding | Card shows the Done state, border still lit | ~0.22 s | measured (Making's study, 54 fps) |
| 12 | → Done card leaves | Fades in place, shrinking very slightly (scale ~0.993); no tip | ~0.04 s (2 frames); ~0.62 s from the burst to the fade on both Dones | measured (Making's study, 54 fps) |
| 13 | → next card arrives | Swings level from its own tilt and brightens | ~250 ms | measured (Making's study) |

**Always moving or following the pointer.**

| What moves | How it moves | Speed, period or range | How known |
|---|---|---|---|
| Specks inside the ring | Tiny white dots scattered over the dark interior, twinkling | 1–2 px, fade within ~150 ms of the Done state forming; a few linger | estimated |
| The stack on hover | Fans out while the pointer is over it: the sheets behind rise and tilt ±1–3°, alternating, and a fourth sheet appears; settles back when the pointer leaves | ±1–3° | measured (Making's study) |
| Nothing at rest | No idle motion when the pointer is away | — | measured (frames) |

**Not shown in the clip.**

| Situation | What we'll make it do | Why that choice |
|---|---|---|
| After the last card | The stack empties to a quiet "All caught up" line in the body colour, centred where the card was | The clip never runs out |
| Keyboard | Tab to Skip and Done; Enter or Space activates; focus ring in the body text colour | A real control needs it |
| Screen readers | The front card is announced when it arrives (polite live region) | Cards change without a page change |
| Press and drag off | Releasing off the button cancels; nothing moves before release, since Skip has no press state | Standard button behaviour |
| Clicking during a transition | Ignored until the next card has settled | Avoids two cards leaving at once |
| Reduced motion | No ring and no blur: Done cross-fades to the Done state; cards cross-fade | Standard practice |
| Hover Skip | Skip's label brightens slightly | Matches the Done pill's hover response |

## Properties

Every property is marked **S** (structure: a remix keeps it) or **F** (feel: a remix changes it). The feel comes first, in plain words, then the exact values.

### Content
The cards in the order shown. Each has a coloured status dot, a model name, a title and a body with inline code chips (shown in backticks).

| Where | Exact content | Stand-in (brands only) |
|---|---|---|
| Card 1 (red, Haiku 5.5) | **Fix a failing test** / `checkout.spec.ts` breaks on a rounding error. Paste the trace and get a one-line patch. | |
| Card 2 (violet, Opus 5.5) | **Review a pull request** / `#482` touches auth and billing. A short summary first, then the risky lines to check. | |
| Card 3 (cyan, Sonnet 5.5) | **Update dependencies** / 12 packages have patch releases. Bump them, run `pnpm test` and flag anything that breaks. | |
| Card 4 (amber, Haiku 5.5) | **Write a migration** / Add a nullable `archived_at` column to `projects`, backfill it in batches and keep it reversible. | |
| Card 5 (green, Opus 5.5) | **Profile a slow query** / The dashboard takes 4s to load. Find the query behind it and suggest the right index. | |
| Card 6 (indigo, Sonnet 5.5) | **Add rate limiting** / Cap the public API at 60 requests a minute per key, with `X-RateLimit` headers that show what is left. | |
| Card 7 (red, Haiku 5.5) | **Clean up feature flags** / Nine flags have been on for every user since March. Remove them and the dead branches. | |
| Card 8 (violet, Opus 5.5) | **Document the webhooks** / Write a page for each event with its payload, retries and how to verify the signature. | |
| Card 9 (cyan, Sonnet 5.5) | **Fix a memory leak** / The `queue-worker` grows 40 MB an hour. Find what holds on to job results and release it. | |
| Card 10 (amber, Haiku 5.5) | **Add dark mode tokens** / Map every surface and text colour to a semantic token so the theme switch is one line. | |
| Card 11 (green, Opus 5.5) | **Split a large file** / `utils.ts` has grown to 1,900 lines. Break it into modules without changing behaviour. | |
| Card 12 (indigo, Sonnet 5.5) | **Add an audit log** / Record who changed a billing setting, when, and the before and after values. | |
| Card 13 (red, Haiku 5.5) | **Retry failed emails** / Queue sends that hit `ETIMEDOUT` and retry them with backoff, then alert after the third miss. | |
| Card 14 (violet, Opus 5.5) | **Tighten types** / Replace the `any` types in the payments client with real interfaces from the API schema. | |
| Card 15 (cyan, Sonnet 5.5) | **Speed up CI** / The pipeline takes 18 minutes. Cache dependencies and run the test shards in parallel. | |
| Model names | Haiku 5.5 · Opus 5.5 · Sonnet 5.5 | Ember 5.5 · Nova 5.5 · Cirrus 5.5 (product names, so stand-ins of the same length; yours to change) |
| Buttons | Skip · Done (with a circle-check icon) | |
| Done state | Done · Just now | |
| Actions taken in the clip | Skip, Skip, Done, Done, Done, Skip, Skip, Skip, Skip, Skip, Done, Done, Done, Skip, (ends on card 15) | |

### Source assets

| Asset | What it is | How it maps to what you see | How known |
|---|---|---|---|
| Icons | Circle-check outline (Done pill), filled circle-check (Done badge) | Lucide `CircleCheck` / `CircleCheckBig`-style | estimated |
| Sans font | Geist | Titles, body, buttons | measured (confirmed by Making from the slanted t and the flat-topped g) |
| Mono font | Geist Mono | Code chips | measured (confirmed by Making) |

### Behaviour

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| A queue worked one card at a time | S | Only the front card is live; the sheets behind are blank | 2 sheets visible behind, a 3rd on hover | measured (frames, Making's study) |
| Two actions | S | Skip (falls away, no fanfare) and Done (celebrate, then fade) | — | measured |
| Done shows a result before leaving | S | The card turns into its Done state and holds before going | ~0.22 s hold once fully sharp | measured (Making's study, 54 fps) |
| Stack fans on hover | F | The sheets behind lift and tilt when you point at the stack | ±1–3°, alternating | measured (Making's study) |
| Done press pulls the card | F | Squeezing the Done pill drags the card's content toward it | ~9 px | measured (Making's study) |
| Hover feedback | F | Done's tick turns green | black → #3bbc51 | measured (frames, sampled) |

### Layout

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Card | S | A dark, roomy rounded card with buttons pinned to the bottom; height fixed whatever the body length | 361×248, radius ~16 | measured × 0.6 |
| Padding | F | Even, generous | 20 left, right and bottom; 20 top | measured × 0.6 |
| Header row | S | Badge top-left, model name top-right, centred on the badge | badge 38×38, radius ~9; dot 8 px | measured × 0.6 |
| Title and body | S | Title under the badge, body directly below | title top at y 83; body lines at ~117 and ~137 (20 px line height) | measured × 0.6 |
| Buttons | S | Skip bottom-left, Done bottom-right, both pills | Skip 56×33, Done 85×33 | measured × 0.6 |
| Stack behind | S | Two blank sheets above the front card, each a little narrower and higher | sheet 2: ~13 px higher, ~11 px narrower per side; sheet 3: ~26 px higher, ~22 px narrower per side | measured (Making's study: 21 and 43 video px up, 18 and 36 narrower) × 0.6 |
| Ring origin | S | The ring is born where the Done button was | centre of the Done pill | measured (frames) |
| Ring band | F | A wide, soft band with a dim peak | ~120 px wide (~200 video px), fading both sides | measured (Making's study) |
| Stage | F | Card alone, centred, on near-black | — | measured |

### Motion

- **What drives what:** hover drives the fan. Each action is its own sequence. Skip: click → fall → next card swings level. Done: gooey squeeze (pulling the content) → orb in two beats → ring radius (one value that drives both the ring and the reveal behind it) → Done state → hold → fade in place → next card swings level.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Hover fan | F | Sheets behind lift and tilt, alternating | ±1–3°; a 4th sheet appears | measured (Making's study) |
| Skip fall | S | The card drops away, accelerating, turning slightly and blurring out, staying on top | ease-in, ~69 px down, ~−1.5°, ~190 ms | measured (Making's study, re-timed at a steady 54 fps) |
| Next card | S | Comes forward from its tilted place and swings level, sharpening | ~250 ms | measured (Making's study) |
| Depth per place | F | Each place back is narrower, higher and darker (darkened, not faded) | per place: ~13 px up, ~11 px narrower per side | measured (Making's study) × 0.6 |
| Done pill squeeze | F | Gooey, pulling the card's content toward it | to ~82% of its width (~76 → 62 px) over ~0.17–0.20 s; content pulled ~9 px | measured (Making's study, 54 fps) |
| Orb | F | Two beats: grey pill in dotted specks, then a dark pill inside ~30 specks with a pink halo | ~1 frame each | measured (Making's study) |
| Ring sweep | S | Fast at first, slowing as it grows, so the end feels like it lands | r ≈ 886·√t px (t in s, at the working size); ~0.19 s from first visible to the far corner | measured (Making's study, re-timed at a steady 54 fps) |
| Done state reveal | F | Content inside the ring is the Done state; it sharpens from a blur just after the ring passes | fully sharp ~0.40 s after the burst | measured (Making's study, 54 fps) |
| Done exit | F | A quiet fade where it stands, not a fall | after a ~0.22 s hold; fades in ~0.04 s (2 frames); scale ~0.993 | measured (Making's study, 54 fps) |

### Material

- **Depth:** the front card is raised (soft dark shadow below, cards behind it); the badge and code chips are flat insets; the Done pill is raised (bright, solid).

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Stage | F | Flat near-black | #0f0f0f | measured (sampled) |
| Card | F | Dark charcoal with a faint violet cast, no visible border at rest | #161518; sheets behind #141316 and #131215 | measured (sampled, Making's study) |
| Card edge, Done | F | After the sweep a thin light border, iridescent in tint, that stays lit through the hold | ~1 px, ~#5a5a5e | measured (Making's study: lit through the hold), colour estimated |
| Badge | F | A rounded square tinted by the status colour, with a soft border in the same tint and a bright dot | red: bg #2d1b1c, dot #e0495e; Done: bg #1d2b1e, check #3bbc51 | measured (sampled) |
| Title | F | Off-white, medium weight | ~14 px, weight 500, ~#ececf0 | estimated |
| Body | F | Muted grey | ~13 px, #858488 | measured (Making's study), size estimated |
| Code chips | F | Small mono text on a slightly lighter inset with a faint border | text #cdcdcf on #212023, border #2b2a2d, radius ~4, ~12 px | measured (Making's study), size estimated |
| Model name and "Just now" | F | Dim grey, small | ~12 px, #515054 | measured (Making's study), size estimated |
| Skip pill | F | Dark, barely-there | bg #201f22, text ~#8a8a8e | measured (bg) |
| Done pill | F | Bright, near-white, dark text | bg #ebeaed, text ~#111 | measured (bg) |
| "Done" label | F | Green | ~#3bbc51 (sampled #267232 through anti-aliasing) | estimated |
| Ring colour | S | Thin-film iridescence: hue changes round the ring and across it, magenta and violet at the top, pale lavender-white at the lower left, teal-green on the inner edge | gradient across the band (inside → out): teal → pale lavender → magenta → transparent, all dim: the band's peak only reaches luminance ~120 (it adds ~0.4 to the card); at the top it peaks around #614c67 to #563359 | measured (top ray; peak luminance by Making), hues estimated |
| Ring interior | F | Dark with a slight blue cast | #191b1f | measured (sampled) |
| Lensing | S | Text near the ring's inner edge is pushed outward and slanted, like seeing it through the edge of a bubble | displacement a few px, radial | measured (frames), size estimated |

### Drawn with

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Card UI | S | Plain DOM: text, pills, badge | — | estimated |
| Ring | S | A shader band: soft, blurred, colour shifting with angle and radius | — | estimated |
| Specks | F | White dots: first round the orb (~30), then inside the ring | 1–2 px | measured (count by Making), size estimated |
| Text bending | S | The card's content is displaced twice: pulled toward the squeezing pill, then pushed outward at the ring's edge | ~9 px pull | measured (Making's study) |

**How the marks move.**

| Phase | What the marks do | Values | How known |
|---|---|---|---|
| Gather | ~30 dotted specks surround the grey, then dark, orb (with a pink halo on the second beat) | ~1 frame per beat | measured (Making's study) |
| Burst | The specks spread with the ring as it is born | at once | measured (frames) |
| Travel | Specks sit inside the expanding ring, mostly still, scattered over the dark interior | — | measured (frames) |
| Settle | Specks fade; a few linger in the Done state | most gone within ~150 ms | estimated |

### Sound
No audio track.

## How it's built

| Part | Library or technique | How sure | What gave it away |
|---|---|---|---|
| Depth stack, hover fan and swaps | **Motion**: per-depth y, width and darkness on springs, with an alternating tilt on hover; `AnimatePresence` for the leaving card (an ease-in fall with a slight turn for Skip, a fade in place for Done) | strong | The look matches SmoothUI's Time Machine stack in our frames (`/lab/smoothui`: panels pushed back and down, blurred behind). Build it on Motion rather than install Time Machine: that one is scroll-driven, and Aceternity's entry says to build a real-state stack ourselves |
| Ring sweep and reveal | **Paper shaders**: our own `film` GLSL on `ShaderMount`, with one Motion value driving both the shader's radius and a `radial-gradient` mask on the Done layer | strong | Already built from this very post in `/lab/paper-shaders` ("Iridescent wipe"); seen running there, not yet compared frame by frame with the reference |
| Lensing of the text | **Custom: SVG `feDisplacementMap`** on the card's content layer, with a radial displacement map whose ring follows the same Motion value. Or canvas-ui's Live HTML (real refraction of the page) where HTML-in-canvas exists | guess | The lab ring doesn't bend text. canvas-ui bends live text (seen in `/lab/canvas-ui`), but only in current Chromium, not in our built-in browser |
| Done pill squeeze and orb | **Motion** for the squeeze and the two orb beats, with a **custom SVG goo filter** (`feGaussianBlur` + `feColorMatrix`) for the gooey edge; the content pull is the same displacement layer as the lensing | strong (squeeze), guess (pull) | The lab's done card has a collapsing orb (`/lab/paper-shaders`); the catalogue's goo join (Action Split) is this filter |
| Specks | Inside the same shader (the lab's `film` shader already twinkles specks) | strong | Seen in `/lab/paper-shaders` |
| Done state | **Motion**: blur-in of the check badge and labels; Lucide icons | guess | Plain fades |
| Semantics and focus | Real `button`s (shadcn `Button`) for Skip and Done; the front card in a polite live region | | |
| Where state lives | Local state: the queue, the index and each card's result | | |

**Sent to the Libraries thread:** nothing needed. Every part is Motion, Paper shaders or custom technique already in the catalogue.

## What a remix keeps and changes

- **Keeps (structure):** a queue of cards in a depth stack with blank sheets behind; only the front one live; two exits with different weights (a fall for Skip, a celebration then a quiet fade for Done); a ring born at the Done button that grows like √t, sweeps the card and reveals its result behind its wavefront, bending what it passes; the result held, then the next card swings level.
- **Changes (feel):** the palette and type, the card content, the ring's colours and thickness, the specks and orb beats, the gooey squeeze and its pull, the hover fan, the depth spacing, the timings and the tilt.

## What we made from it
### Handover (Making, 2026-12-03)

> **Superseded 2026-12-03 (Main, rollout step 0).** The state is: round 3 is published and waits for the user's verdict. Its thread is gone; Main puts up a card for a new thread that only shows the user round 3 (NOTES step 18). The timings below are "at 54 fps"; the clip is really 60 fps, which only matters on a round 4 (step 3 re-measures anyway). This line and the new brief (`docs/briefs/piece.md`, once rewritten) beat everything below it in this Handover.

**Where the code lives:**
- `app/task-toast-stack/page.tsx`.
- `components/task-toast-stack/`:
  - `toast-motion.ts`: every size and timing, and the stack model (`sheet`, `tiltOf`, `depth`, `fanIn`, `fanOut`, the advance timings);
  - `task-toast-stack.tsx`: the stack, the hover fan, the exits and the arrivals;
  - `task-card.tsx`: the Done sequence (squeeze, grey, orb, ring, done state);
  - `film-ring.tsx` and `film-ring-shader.ts`: our own GLSL on Paper's `ShaderMount`;
  - `lens-filter.tsx` and `pull-filter.tsx`: SVG displacement;
  - `card-face.tsx`, `cards.ts` (the content, copied exactly) and `toast-fonts.css` (Geist and Geist Mono);
  - `piece.json`: the sheet.
- Colours: `--toast-*` in `app/globals.css`.

**State:**
- **Round 3** (https://claude.ai/artifact/PSsdj6epS8p8APQfmsBLaY, code at 47e983d) is **In review** with the user. It passed review gate 3, which judged rest, hover-in and hover-out as well as Done and Skip.
- Rounds 1 and 2 were rejected; their artifacts are kept as reviewed.

**Still different from the clip (all frame-only, gate 3):**
- after Done, the next card comes forward ~2 frames quick and starts ~5 px high;
- after Skip, the new card settles 3–5 frames early and misses the clip's ~1.7 px overshoot;
- the orb shows a frame late, and the done content sharpens 1–2 frames early;
- the Done-state border is a uniform grey, where the clip's keeps an uneven soap-film glint (cool top-left, purple bottom-right);
- on leave, the residual tilt is gone by frame 9 (the clip's by ~18).

**How the gate sheets were made** (the scripts lived in a scratch folder; rebuild them from this):
- **Clip stretches, at 54 fps with `frames:ref`:**
  - Done: 4.55–6.03 s;
  - Skip: 12.70–13.30 s;
  - hover: 7.0–10.4 s, where rest is frames 26–32, the pointer enters at 33 and leaves at 59. A second hover stretch is 21.0–25.1 s.
- **The piece:** `frames:piece` with `--viewport 720x552 --scale 1.6667 --fps 54`.
  - Done: move to the Done button, wait 200 ms, click. Shift the capture +1 frame against the clip.
  - Skip: the same on Skip.
  - Hover-in: `at` [20,20], wait 600, capture 7, `at` [360,300], capture 29.
  - Hover-out: `at` [360,300], wait 800, capture 3, `at` [360,520], capture 21.
- **Pairing:** Done and Skip with `--crop 700:640:250:100 --width 250`; hover with `--crop 700:420:250:80`.
- **Boosting:** contrast-boosted hover copies with ffmpeg `lutrgb=r='clip((val-10)*5,0,255)'` (same for g and b).
- **Edge fits:** `npm run measure:stack -- <frames dir> <first> <last>` (scripts/stack-edges.mjs, from the round 3 blind look) fits each sheet's top edge per frame: spread and tilt, clip and piece alike.

**Next step:** wait for the user's verdict on round 3. If it's "not good enough":
1. Follow the brief's "After a not good enough".
2. Start with the frame-only items above, which were the nearest to visible: the Done arrival, and the done-state border's glint.
3. Then everything no gate has judged yet, such as a long rest with the pointer off the card, and a Done with the pointer off the card.


### 2026-12-02: replica, https://claude.ai/artifact/NPqbgAyfHBweqrC2emHwuz

Built in the project at `app/task-toast-stack/` and `components/task-toast-stack/`. Checked frame by frame against the clip at its own 54 fps and pixel scale (1200×920). A Playwright script steps the piece on a frozen clock and puts each frame under the clip's matching frame. Three sequences were checked: a Done (4.62 s), a Skip (12.70 s), and a Done exit and the next card's arrival (5.20 s). The resting card was checked against state 1.

- **Matched:**
  - **At rest:** layout, colours and type to within a pixel or two. The title, body and code chip run within 1 video px of the clip's widths.
  - **The ring:**
    - **Radius:** within one frame of the clip on every frame. The clip's radius follows r = corner × √(t / 185 ms) almost exactly, so the piece uses that law rather than an easing curve.
    - **Colour:** the band's colour across its width, from radial samples in three directions: a lavender peak adding only ~0.4, a magenta tail outside, a teal or violet glow inside. My peak samples #746c80 against the clip's #767585.
    - **Reveal:** the Done state sharpens from a blur behind the ring, while the model name stays sharp. The card's edge stays lit.
  - **Skip:** the press sink (36 video px in the clip, 34 in mine). The old card dropping and blurring on top of the new one. The new card arriving soft, with the old card's ghost showing through for a few frames. The Done pill greying, then lighting last.
  - **Done exit:** the card darkens in place, then tips away as it fades. The next card appears dark and tilted, then brightens and straightens.
- **Changed from the recipe, and why:**
  - **Fonts:** the clip is set in Geist and Geist Mono (the slanted cut on the 't', the flat-topped 'g'), not Inter. I added Fontsource's packages (5.3.0, pinned) so the export carries them.
  - **The ring:** rewritten rather than reused. The lab's film shader is a thin cosine-palette stroke over 0.95 s; the clip's band is wide and soft and crosses in ~185 ms. The architecture is the lab's: one Motion value drives the shader, the masks and the lens.
  - **Pill timings:** the oval and the orb are one frame each (~20 ms and ~45 ms), not 40 ms each. Side by side, 40 ms ran a frame late.
  - **The press sink:** 21 px, easing in and out, not 10 px ease-out.
  - **Dimming:** cards dim by darkening (`brightness`), not by fading. With opacity, the card behind showed through, which the clip never does.
  - **The Done hold:** 0.62 s from the ring's start to the exit, counted from the clip.
- **Fell short, still different:**
  - **Text bending** is the weakest match, and was marked as a guess. Mine pushes the text radially outward just ahead of the band (an SVG displacement filter, up to 3.5 px). The clip's looks more like a lift and slant along the band, and stronger. Pushed harder, mine broke glyphs apart.
  - **The orb:** it arrives about a frame later after the release than in the clip, and its shading is simpler (a blurred dark oval).
  - **Specks:** count, size and twinkle are by eye.
  - **The cards behind:** their top edges are slightly less distinct than in the clip.
  - **The lit edge:** a plain light border; the clip's has a faint tint from the film.
  - **Not checked:** Safari and Firefox (the lens uses an SVG `feImage`, which Safari handles poorly), phones, and the artifact viewer itself (the browser pane isn't signed in to claude.ai).
- **Fixed by:** everything under "Matched" was a difference first, closed by measuring the clip: the edge tracker for the sink, radial colour samples for the band, frame counts for the steps.
- **Learned about libraries:**
  - **Paper shaders:** a screen-blended `ShaderMount` layer should output opaque colour (alpha 1). With alpha set to the brightest channel, the browser un-premultiplies it to full saturation.
  - **Motion:** a second `animate()` on the same value cancels the first, even one with a delay; use one keyframed animation. Filter keyframes need the same functions in every step (`brightness() blur()` throughout).
  - Both sent to the Libraries thread for the catalogue.
- **Built on Motion, not SmoothUI.** The analysis tags SmoothUI for the depth look; as the recipe said, the stack is Motion with real state. The tag is the Lab Inbox's to keep or change.

### 2026-12-02: review of the first replica (the user, verbatim)
"Toaststack is not acceptable in its current state." "Honestly, it's not a bad first pass, but I just feel as if the making agent hasn't reviewed the reference in enough depth. If they had, I don't think they would have made the mistakes that they have."

### 2026-12-03: second study (Making's own table, before any code)

Made from full-frame-rate contact sheets of a Done (4.55–6.03 s) and a Skip (12.70–13.30 s), 2× crops of the stack's top edges and of the text, and measurements with `npm run frames:ref`, `frames:piece` and `frames:pair` (committed d235669). Sizes in video px (× 0.6 for CSS). The clip renders every frame twice, so motion steps at ~27 fps.

**Moments, measured on the 4.645 s Done and the 12.70 s Skip:** rest; hover; Done press (frames 1–3); grey pill (4–5); dark orb with specks (6); haze (7–9); ring sweep (10–28); band fading at the corner (28–35); Done state sharpening (26–40); hold; dim; vanish; next card arriving; Skip press (1–22); Skip release (23–30); new card sharpening (25–36); its Done pill lighting (~36–48).

| Element | Rest | Press | Done: pill → orb → haze | Done: ring sweep | Done: state, hold | Done: exit, arrival | Skip: press | Skip: release, swap |
|---|---|---|---|---|---|---|---|---|
| Stage | #0f0f0f, flat. Measured | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged |
| Card 3 (back) | Top edge ~43 px above the front card's, soft (blurred), fill #131316, ~36 px narrower each side. Measured | unchanged | unchanged | unchanged | unchanged | unchanged | stays while the front sinks, so more of it shows | it and card 2 move up one place as the new card takes the front. Estimated |
| Card 2 (behind) | Top edge ~21 px above the front's, with a faint light rim (#18181a), fill #141316, ~18 px narrower each side. Measured | unchanged | unchanged | unchanged | unchanged | unchanged | as card 3 | as card 3 |
| Front card | 598 × 415 at (300, 258), radius ~26, fill #161518, a 1 px top rim (#1f1e21), soft shadow below. Measured | unchanged | unchanged | edge lit all round, ~#4a4a4f, as the ring passes. Measured | edge stays lit, fading over ~0.4 s. Measured | darkens in place over ~6 frames (no movement), then vanishes, ~3 frames. Measured | sinks 36 px down over ~20 frames, easing in and out, and shrinks ~1% (415 → 411 tall, 598 → 592 wide). No tilt while held. Measured | heavy blur, a slight clockwise tilt (~1°, estimated), drops ~60 px and fades over ~6 frames, staying on top of the new card. Measured (drop), estimated (tilt) |
| Badge | 38 × 38 at 1×, tinted fill and 1 px tinted border, 8 px dot. Dot e.g. #df4d68. Measured | unchanged | unchanged | hidden inside the ring | first a blurred green glow, then sharpens to a green check disc on #1e2a22 (~6 frames). Measured | dims with the card | moves with the card | blurs with the card |
| Model name | ~12.5 px, #555457, top right. Measured | unchanged | unchanged | hidden inside the ring | **stays sharp**, with no blur, while the rest sharpens. Measured | dims with the card | moves | blurs |
| Title | 15 px medium, #f4f4f4 (brighter than the body). Measured | unchanged | unchanged | old title cut off by the ring | Done title blurred, then sharp at the same place, #c2c1c4 (dimmer than the open title). Measured | dims | moves | blurs |
| Body | ~13.5 px, #929194; two lines; line 2 ends ~8 px narrower than mine. Measured | unchanged | unchanged | cut off by the ring; the text near the band smears slightly outward. Estimated | replaced by green "Done" (#3bbc51) and grey "Just now" | dims | moves | blurs |
| Code chips | Mono, text #dad9dc (much brighter than the body text), bg #222126, radius ~4. Measured | unchanged | unchanged | cut off | gone | — | moves | blurs |
| Skip pill | Bg #201f22 on a 1 px darker border, label #858487; on hover the label brightens to ~#e0e0e0. Measured | under the finger it sinks with the card | unchanged | hidden by the ring | gone | — | sinks with the card | blurs |
| Done pill | 85 × 33 at 1×, **pure white (#fbfafd)**, label and circle-check dark; on hover the check turns green. Measured | stays white, the check green, for ~3 frames | grey, semi-transparent pill with its dark label still legible (2 frames) → dark grey blurred ellipse with white specks spraying round it (1 frame) → a dark speckled haze around the pill, growing (3 frames) | — | gone | the next card's pill arrives grey (#9a9a9c-ish), lights to white over ~12 frames, after the card has sharpened | unchanged | the new card's pill starts grey and lights to white over ~12 frames, ~10 frames after the swap |
| Ring band | — | — | not yet visible, only the haze | first clearly visible at r ≈ 248 px; grows as r² = 248² + 17,939·frame, i.e. r ≈ 984·√(t) px from a burst at ~4.75 s; reaches the far top-left corner (r ≈ 620) at ~0.42 s. Wide and soft: magenta outer edge, lavender peak, a cool teal-white glow inside, brightest and whitest at lower left. Measured | holds at the corner and fades over ~7 frames | — | — | — |
| Ring interior | — | — | — | dark, slightly blue (#191b1f), with sparse white specks; it hides the open face entirely. Measured | specks linger, a few for ~0.5 s. Measured | — | — | — |
| Done state | — | — | — | revealed under the ring, still blurred | sharpens fully only ~4 frames after the ring has passed the far corner, not right behind the band. Measured | — | — | — |
| Next card | — | — | — | — | — | appears dark and blurred at the front position as the old one vanishes, then brightens and sharpens over ~6 frames with no slide. Measured | — | appears dim and blurred at the front position at once (no slide up); sharpens over ~10 frames. The old card falls away on top of it. Measured |
| Pointer | arrow; hand over buttons | — | — | — | — | — | — | — |

**Differences from my first build that this table shows (before any fix):**
1. **The ring is ~2.3× too fast.** Mine reaches the corner in 0.185 s; the clip takes ~0.42 s. My first radius measurement was wrong.
2. **The haze before the ring is missing.** The clip's orb grows into a dark speckled haze for ~3 frames before the band appears; mine jumps from the orb straight to the ring.
3. **The pill steps.** The clip's grey pill keeps its dark label legible; mine fades it. The clip's orb is a grey blurred ellipse with specks spraying; mine is a plain dark oval.
4. **The Done state sharpens too early.** Mine sharpens right behind the band; the clip's stays blurred until the ring has passed the corner.
5. **The press shrinks, it doesn't grow.** Mine scales the card up 1.5% under the finger; the clip's shrinks ~1%.
6. **Skip release.** The clip's old card tilts slightly, blurs heavily and falls ~60 px. Mine drops 36 px with less blur and no tilt.
7. **The cards behind are deeper.** The clip's are ~21 and ~43 video px above the front card (≈ 12.6 and 26 CSS px); mine are 8.5 and 17 CSS px.
8. **The Done pill is pure white** (#fbfafd), not #ebeaed.
9. **The chip text is much brighter** (#dad9dc), and the title slightly brighter (#f4f4f4).
10. **The body line wraps slightly narrower** in the clip (line 2 ends ~8 px sooner).
11. **The Skip label brightens on hover**, nearly to white.

### 2026-12-03: the blind tables, and the merged list

Two fresh subagents watched only the clip, told that the user had rejected the first build and that every earlier list was incomplete. One watched at normal speed for overall impression; the other went element by element on zoomed full-frame-rate crops. Their tables are at the end of this entry, as written.

**What they found that my own table missed** (each checked against the frames before it was accepted):

| # | The frames show | The analysis said | My first table | Checked |
|---|---|---|---|---|
| 1 | **The stack fans on hover.** With the pointer on the card, the front card lifts ~4 px, cards 2 and 3 rise (~6 and ~17 video px) and tilt ±1–3° in alternating directions, and a 4th blurred sheet appears. It settles flat when the pointer leaves, with no bounce | "Nothing at rest; no hover tilt on the card" | missing | yes, 7.2–10.2 s at 5 fps |
| 2 | **Each card owns its tilt.** The incoming card swings from its fan tilt (+2.2°) to level over ~190 ms | not mentioned | missing | yes |
| 3 | **The cards behind are blank.** Surfaces #141316 and #131215, with card 3 blurred. Content fades in as a card comes forward | "two card edges peek" | missing | yes |
| 4 | **The squeeze pulls the whole card's content toward the Done button**, up to ~15 video px, bending the text lines; the card shell stays put | not mentioned | missing | yes, warp frames 2.50–2.73 |
| 5 | **The pill is gooey.** It narrows 141 → 107 px over ~190 ms with a wobbling blob outline, squashing its label | "squeezes from the sides into an oval, ~40 ms" | "squeezes" | yes |
| 6 | **The orb is two beats:** a grey pill inside a tiny dotted ring, then a dark "black hole" pill inside ~30 specks with a faint pink halo | "a small grey-to-dark blurred orb" | partly | yes |
| 7 | **Lensing at the ring front.** Content just outside the ring is pushed outward and sheared along it; the badge rotates ~−8° | "a few px, radial" | "smears slightly" | yes, 4.81–4.95 |
| 8 | **The border charges.** Each edge flashes as the ring crosses it, then stays lit (#5a595c–#727174) through the hold, with an iridescent tint: gold at the top right, violet-pink at the bottom right | "~1 px, ~#5a5a5e" | "lit, fading" | yes |
| 9 | **Leftover specks drift away from the button**, slowing and twinkling, for ~0.4 s | "a few linger" | "linger" | yes |
| 10 | **The Done exit is a fade in place** (scale ~0.993, ~0.15 s) after a ~330–450 ms hold. No tip | "dims, then tips back with a tilt" | "darkens, then vanishes" | yes, 5.29–5.66 |
| 11 | **Skip has no press state.** From the click the card falls with an accelerating ease-in (~115 video px), turns ~−1.5° anticlockwise, blurs and fades over ~330 ms; the next card is already in front, under it; a blurred ghost of its pills lingers below the new card | "press sinks ~10 px, release drops" | "sinks while held" | yes: the "sink" is the start of the fall |
| 12 | Skip hover: the bg goes #201f22 → #272629 and the label to near-white | "label brightens slightly" | label only | yes |
| 13 | Text hierarchy: body #858488, model name and "Just now" #515054, chip text #cdcdcf on #212023 with a 1 px #2b2a2d border; a violet-tinted shadow #09080b ~38 px below | partly | partly | sampled |

**Where they disagreed with my measurements, and what I kept:**
- **Ring speed.** Both eyeballed ~0.2 s. My frame-by-frame radius gives ~0.39 s from first visible to the far corner, identical on four Dones (2.70, 4.65, 15.33, 19.10 s). The clip duplicates most frames, which halves a naive frame count. Kept 0.39 s.
- **Done pill colour.** It rests at #ebeaed and goes white on hover (sampled at eight moments). Both readings were half right.

**The merged list of what to change** (the first build against all three tables):
1. The ring: about 2.3× slower (radius ≈ 590·√t CSS px from the burst, reaching the corner ~0.4 s later), a wider, softer and dimmer band (~120 CSS px across, peak lum ~120), and a fade at the corner over ~7 frames.
2. The haze and orb beats before the ring (grey pill in dotted specks, then a black-hole pill with ~30 specks and a pink halo).
3. A gooey pill squeeze (141 → 107) and a gravity pull of the whole card's content toward it.
4. Stronger lensing at the ring front: outward push plus shear.
5. The Done state blurred just behind the ring and sharp further in; fully sharp only after the ring clears.
6. A charged, iridescent border through the hold; specks drifting outward.
7. The Done exit as a fade in place; the next card swinging level from its own tilt.
8. Skip rebuilt as a fall on click: ease-in, ~69 CSS px, −1.5°, blur and fade over ~330 ms, with no press state.
9. The stack: deeper offsets (−12.6 and −26 CSS px), narrower (scale 0.94 and 0.88), blank and darker back cards; it fans out on hover, and the card keeps its tilt as it comes forward.
10. Hover states: Done white with a dark-green check; Skip bg #272629 with a near-white label.
11. Colours and sizes: body #858488, model and "Just now" #515054, chips #cdcdcf on #212023 with a #2b2a2d border; card 362 × 250, radius 17; body text a hair smaller.

### 2026-12-03: replica, round 2, https://claude.ai/artifact/GrXQ4v45DdZvJcmhZz1ruw

A new artifact beside the first (which stays as the user reviewed it). Built from the merged list above, then put through nine review gates. Each gate was a fresh subagent that saw only side-by-side sheets: the clip's frame, the piece's frame and their difference, 6 frames a sheet, a Done (frames 1–72) and a Skip (1–30). It had to say "good enough" with nothing visible at normal speed. Between gates I checked every claim against the frames myself, by measuring the card's brightness, the pill's width and pixel columns, before changing anything.

**Libraries:** Motion for the stack, the exits, the squeeze and the one radius value that drives the ring; Paper shaders' `ShaderMount` for our own ring GLSL; SVG displacement filters for the lens, the pull toward the pill and the pill's wobble; lucide for the check; Geist and Geist Mono from Fontsource. Same as round 1: nothing in the catalogue does a soap-film sweep, and the stack needs real state.

**How it differs from round 1, all measured on the clip at a true 54 fps:**
- **Timing:** the clip is variable frame rate. Extracting it without resampling padded it to ~2.2× the frames, so round 1's ring and several beats were timed wrong. `npm run frames:ref` now always resamples. The ring is back to ~0.19 s from burst to corner (r = 800·√t CSS px), matching the clip's brightness within 0.4 levels on every frame from 11 to 28.
- **Squeeze:** the pill narrows 142 → 107 video px over ~10 frames and rounds out into a full ellipse (border radius 16.5 → 42.5 px across), its outline wobbling, while the card's content is pulled toward it. Then one frame of a blurred grey blob in a dotted ring of specks, a dark orb, and the ring.
- **Ring:** wider teal haze just inside the band, a dimmer white line, a dark interior; the Done state comes up to full brightness over ~0.2 s after the ring clears, the check sharpening last.
- **Done exit:** the whole card goes see-through, fast at first (~0.78 of its opacity a frame), the sheet behind showing through. The next sheet stays put and opaque under it, then comes forward, its content fading in as the old card goes.
- **Skip:** a fall from the click (ease-in, then faster), tipping, shrinking a little and blurring, a ghost in front of the next card for ~15 frames. The next card arrives faint and firms up; its Done pill lights as it arrives.
- **Pile, with the pointer on the card:** three sheets, 24, 50 and 79 video px above the front, nearly as light as the card (0.91, 0.87, 0.82), each tipped right side up (−1.1°, −1.7°, −2.6°).

**Still different (gate 9, all frame-only):** the orb and ring are about a frame late at frames 12–13, then a frame ahead at 14 (the clip repeats frames 12/13 and 15/16); the Done text sharpens a frame late and the check a frame early; the Done fade runs about a frame early; the next card's text comes in 1–2 frames early; the Skip fall is smooth where the clip has a 10 px capture hitch. The Next app matches the export within 0.5 brightness levels on every frame. Not checked: Safari and Firefox, phones.

**Verdict log (review gates on round 2):**

| Gate | Verdict | What it found that mattered |
|---|---|---|
| 1 | not good enough | 12 items: ring timing, pill beats, exits, pile |
| 2 | not good enough | 12 items |
| 3 | not good enough | 13 items |
| 4 | not good enough | 9 smaller items: the next card early after Done, the ring starting too big, squeeze shape and icon colour, Skip tilt and blur, specks not moving |
| 5 | not good enough | squeeze too slight and crisp; milky bubble and long afterglow; dark blink in the Done swap; Skip card leaving too soon |
| 6 | not good enough | the Done card's fade late and slow, its text showing through the next card |
| 7 | not good enough | the squeezed pill stayed a capsule; the clip's is an ellipse |
| 8 | not good enough | the pile too dark and flat; no teal haze in the ring; the Done card should fade as a whole (gate 6's fix had faded only its content) |
| 9 | **good enough** | only frame-level offsets of 1–2 frames, the size of the clip's own repeated frames |
| User, round 2 (2026-12-03) | **not good enough** (reviewer yes, user no) | the hover fan, and the messy, tilted stack behind the front card; see below |

**Lessons:**
- Always resample a VFR clip to a steady rate before counting frames.
- Reviewers contradict each other and themselves (crisp or soft ring, content or whole-card fade). Settle each claim on the clip's frames, not on the latest review.
- A reviewer sees what the sheets show: the pile was only caught at gate 8, once it looked at rest frames with the pointer on the card.
- A node edit script that throws on a missing anchor half-applies across files. Check every anchor first, then write.
- Paper's `ShaderMount` mounts asynchronously; keep it mounted from the press, or the first uniforms are lost.

### 2026-12-03: review of round 2 (the user, verbatim)
"the hovering of the cards is not as fluid as it is in the reference, when you hover a card, the cards behind expand slightly more... and they are in a messy stack behind the first card not a tight mathematically correct stack like we have, they are all tilted a bit... you can see if you analyse the reference properly."

Reviewer yes, user no. All nine gates judged sheets of a Done and a Skip only. None showed the stack at rest or under the pointer (7.3–10.1 s and 21.2–25.1 s), which is where the user looked.
### 2026-12-03: round 3 study, fresh blind looks at rest, hover and arrival

Two new subagents, told "The user rejected this. The previous checks missed something. Assume every earlier list is incomplete." Each had only the clip, resampled to 54 fps. Look A watched at normal speed for feel; look B measured edge fits on zoomed full-frame-rate crops of the rest stretches, both hover stretches (7.0–10.4 s, 21.0–25.1 s) and every arrival. They agree on everything below. Numbers are at the clip's 1200 × 920; M = measured, E = estimated.

**What every earlier list missed:**

| # | The frames show | Round 2 did |
|---|---|---|
| 1 | **At rest the sheets lie flat** (0°, edges parallel within 1 px over 520 px). **On each hover every sheet takes a random tilt**, 1.2–3.4° either way (never near 0), different on every hover of the same card (three hovers of the same four cards: +2.86/+1.86/+2.18, +3.25/−1.41/−3.08, −1.24/+2.11/+2.46). M (~35 samples) | one fixed tilt per card, the same every hover |
| 2 | **A card keeps its tilt as it moves forward** (S3 → S2 → S1, ±0.2°) and straightens only as it becomes the front. The new back sheet comes with its own new tilt. Nothing follows the pointer's position. M (14 advances) | partly (tilt per card), but re-used, not re-rolled |
| 3 | **The fan is uneven**: the front lifts 4 px, S1 rises 5.5 px, S2 15 px, S3 34 px. Gaps between top edges go from 21 / 15.5 / 7 at rest to ~22.5 / 25 / 26 on hover. M | S1 rose most, S3 least |
| 4 | **Three sheets**, S3 only a 7–8 px blurred strip at rest. Widths 0.94 / 0.91 / 0.88 of the card, centred; corner radius scales with them. M | a fourth sheet appeared on hover; widths 0.94 / 0.88 / 0.83 |
| 5 | **Depth**: faces 22 (front), 19–20, 19, 17 grey; light borders 33, 24, 20–22, none; blur ≈1 / 2 / 3 px. The sheets are darker than the front. M (greys), E (blur) | close |
| 6 | **Timing, no overshoot, no stagger.** Hover in: ~0.24 s on a CSS-`ease`-like curve (progress 10, 20, 30, 44, 55, 62, 73, 80, 86, 89, 92, 96, 98% per frame). Out: ~0.18 s, closer to ease-in-out. Arrivals: all slots together over ~0.23 s, a steeper ease-out (37% at 2 frames, 85% at 6). M | one 0.18 s tween for everything |
| 7 | **Arrival**: Skip advances all slots ~0.13 s after the press; Done ~0.13 s after the old card starts fading. The new back sheet fades in where it sits (grey 15 → 16 over 7–9 frames), already tilted. The new front straightens as it travels. M | the sheets behind moved at once, before the front |

**Merged list of what to change:**
1. Tilts: random per card, ±(1.2–3.4)°, re-rolled on every hover-enter, kept as the card advances, 0 at rest and at the front. Rotation about the top line's centre.
2. Fan offsets (CSS px, from the front's resting top): rest S1 −12.6, S2 −21.9, S3 −26.1; hover front −2.4, S1 −15.9, S2 −30.9, S3 −46.5. Three sheets only.
3. Widths 0.94 / 0.91 / 0.88; faces dimmed to 0.89 / 0.86 / 0.77; blur 1 / 2 / 3 px (CSS 0.6 / 1.2 / 1.8).
4. Hover in 0.24 s `ease`; out 0.19 s ease-in-out; arrivals 0.23 s steep ease-out, all slots together, no stagger.
5. Arrivals: the sheets behind wait for the front's move (Skip ~0.13 s, Done after the fade); the new back sheet fades in in place.
6. The review gate gets rest, hover-in, hover-out and arrival-under-the-pointer sheets, and the reviewer judges them as hard as the clicks.

### 2026-12-03: replica, round 3, https://claude.ai/artifact/PSsdj6epS8p8APQfmsBLaY

A new artifact beside rounds 1 and 2, which stay as the user reviewed them. Only the stack changed: the Done ring, the Skip fall and the exits are round 2's.

**What changed, from the round 3 study:**
- **Tilts:** flat at rest. On every hover each card behind takes a new random tilt, 1.2–3.4° either way, seeded per page load. It keeps that tilt as it moves forward and straightens only at the front.
- **The fan:** three sheets; uneven spread (the back sheet rises most); front lift 2.4 CSS px. Edge fits put every sheet within ~1–2 video px of the clip at rest and held, in the export and in the Next app alike.
- **Motion:** in over 0.26 s (CSS `ease`); out over 0.28 s, snapping a third shut in the first frame with a soft tail; arrivals 0.23 s, every slot together, once the front starts to move.
- **Look:** softer sheets with no shadow line; top-edge lines as bright as the clip's (nearest sheet +5 over its face, the back one none); the stack 2.7 px lower, where the clip's card sits.

**Still different (gate 3, all frame-only):**
- After Done, the next card comes forward about 2 frames quicker and starts ~5 px higher.
- After Skip, the new card settles 3–5 frames sooner and misses the clip's ~1.7 px overshoot.
- The orb shows a frame late; the content sharpens 1–2 frames early.
- The Done-state border is a uniform ~50 grey; the clip's keeps an uneven soap-film glint.
- The residual tilt on leave settles by frame 9, against the clip's frame 18.

**Verdict log (review gates on round 3):** each gate now also had rest, hover-in and hover-out sheets, plus contrast-boosted copies so the dark sheets show.

| Gate | Verdict | What it found that mattered |
|---|---|---|
| 1 | not good enough | the fan eased shut slowly on leave, then dropped; the clip's snaps shut with a soft tail |
| 2 | good enough | nearest to visible: the sheets' top-edge lines fainter than the clip's (+2–3 against +5) |
| 3 | **good enough**, after brightening those lines | nothing at normal speed; nearest: the Done arrival ~2 frames quick, the Done-state border's glint |

**Lessons:**
- **The reviewer only judges what it's shown.** The nine round-2 gates saw only Done and Skip sheets, and the user looked at the resting and hovered stack. The gate now includes rest, hover-in, hover-out and arrivals (brief, step 6; Lessons #4).
- **Dark details need boosted copies.** The sheets sit 1–7 grey levels above the background, so a plain side-by-side hides them from the reviewer and from me.
- **A random effect needs its range measured, not one sample.** Round 2 copied one hover's tilts. The clip re-rolls them on every hover, which took ~35 measured samples to see.



<details><summary>Blind table A: at normal speed, overall impression (as written)</summary>

# Task card stack: what a viewer notices (blind observer A)

Source: media-1.mp4, 1200×920, 25.1 s. Method: whole clip at 4 fps and 10 fps, every action at 15–20 fps, chosen moments at 27 fps and at full resolution. Times are seconds into the clip. "Counted" means read off frames; "estimated" means judged by eye.

## 0. The scene at rest (what's on screen)

- Near-black page (about #0f0f10). One card, centred: about 600×412 px, corner radius about 28 px, surface about #19191b, a hairline border just lighter than the surface with a slightly brighter top edge, and a soft dark drop shadow under it.
- **The stack behind:** three more cards peek out above the top card. Each is offset upward about 12–15 px, a little narrower, darker, and **soft (blurred), not crisp**. They are not perfectly square: each sits at a very slight rotation (about 0.5–1°), so the edges make a loose, papery pile rather than a neat ladder.
- Card layout: top-left, an accent icon tile (about 62 px rounded square in a dark tint of the accent, with a hairline border in that accent and a small solid accent dot in the centre). Top-right, a small grey model label ("Haiku 5.5", "Opus 5.5" or "Sonnet 5.5"). Then a white medium-weight title (about 24 px, Inter-like grotesk). Then 2–3 lines of mid-grey body text (about 20 px, generous line height around 35 px) with inline code chips: monospace, dark-grey fill, faint border, small radius. Bottom row: **Skip** on the left (dark pill, faint border, grey text) and **Done** on the right (light pill about #ececec, near-black text, outlined check-circle icon).
- Accent colours rotate per card: red, purple, teal, amber, green, indigo/blue, and so on. Model labels rotate Haiku, Opus, Sonnet.

## 1. Timeline of every action

| # | Card (model, accent) | Action | Key times (s), counted at 10–27 fps |
|---|---|---|---|
| 1 | Fix a failing test (Haiku, red) | **Skip** | cursor on Skip 0.5; card starts falling 1.08; gone about 1.30 |
| 2 | Review a pull request (Opus, purple) | **Skip** | falls about 1.55–1.65; next card sharp about 1.75 |
| 3 | Update dependencies (Sonnet, teal) | **Done** | hover 2.12; squeeze 2.57–2.73; burst 2.75; ring finished about 2.95; done state 3.0–3.4; fades 3.40–3.55 |
| 4 | Write a migration (Haiku, amber) | **Done** | arrives 3.55–3.70; hover about 4.1; burst about 4.69; done state about 4.95; exit about 5.4 |
| 5 | Profile a slow query (Opus, green) | **Done** | arrives about 5.5; burst about 6.19; done state about 6.5; exit about 6.95 |
| 6 | Add rate limiting (Sonnet, indigo) | idle, then **Skip** | arrives about 7.0; cursor wanders on and off the card 7.3–10.1 (the stack fans and closes); Skip hover 10.1; falls 10.55; gone about 10.75 |
| 7 | Clean up feature flags (Haiku, red) | **Skip** | falls about 11.4–11.5 |
| 8 | Document the webhooks (Opus, purple) | **Skip** | falls about 12.0–12.15 |
| 9 | Fix a memory leak (Sonnet, teal) | **Skip** | falls about 12.9–13.05 |
| 10 | Add dark mode tokens (Haiku, amber) | **Skip** | falls about 13.8–13.9 |
| 11 | Split a large file (Opus, green) | **Done** | cursor rests on Skip, then moves to Done 14.4–14.8; squeeze about 15.1–15.35; burst about 15.38; done state about 15.7; exit about 16.1–16.2 |
| 12 | Add an audit log (Sonnet, indigo) | **Done** | arrives about 16.3; squeeze about 16.95–17.15; burst about 17.18; done state about 17.5; exit about 17.8–17.9 |
| 13 | Retry failed emails (Haiku, red) | **Done** (longest hover) | arrives 18.0–18.15 already under the cursor; hover held 18.15–18.9; squeeze 18.95–19.1; burst 19.15; done state about 19.4; exit about 19.8–19.9 |
| 14 | Tighten types (Opus, purple) | **Skip** | arrives about 20.0; Skip hover 20.6; falls about 20.9–21.0 |
| 15 | Speed up CI (Sonnet, teal) | nothing | arrives about 21.2; Skip hovered briefly but not pressed; cursor wanders and leaves; rests to the end (25.1) |

That's 8 Skips, 6 Dones and 15 cards, all shown in the same top slot. The stack never runs out.

## 2. Each kind of moment, as a viewer sees it

### Rest
Calm and matte. Nothing moves when the cursor is away from the card. The pile behind reads as real, slightly imperfect paper: soft, offset and a little rotated.

### Hover on the card: the stack fans (easy to miss, but you feel it)
- When the cursor enters the card, **the cards behind fan out**: they rise (the back-most top edge moves up about 20–30 px) and **each tilts a different way** (about 1–2°, alternating), like a deck spread by a thumb. When the cursor leaves, they settle back into a tidy pile. Counted at 7.5–9.0 s: open by about 0.1–0.2 s after entry, closed about 0.2 s after exit, a soft ease with no visible bounce.
- The fan pattern isn't identical each time (7.7 s and 8.7 s differ). It may follow the cursor position (estimated).
- The top card itself barely moves (perhaps a 1–2 px lift, estimated). There's no 3D tilt-to-cursor on the top card.

### Hover on Skip
The Skip label brightens from grey (about #8a8a8a) to white, and the pill gets slightly lighter, over about 0.1 s (10.1→10.2). Nothing else happens. The cursor becomes a pointer hand.

### Hover on Done
The pill goes from soft light grey to **pure white**, and the **check icon turns green** (green outline circle and check). It's instant-ish (1–2 frames, about 2.12 s). That's the only change.

### Skip press, release and swap (quick, casual, gravity)
- The button itself shows no press dip. The **whole card drops**: it falls downward with an **accelerating, ease-in** motion (about 25 px after 0.11 s, about 60 px after 0.15 s, counted at 10.55–10.70) and **rotates slightly** as it falls (about 1–2°, edges going off level, the contents gaining a faint perspective skew). It doesn't scale noticeably. It reads like a card being tipped off the front of the pile.
- While it's still falling, the next card is already visible in the top slot behind it. The falling card then **dissolves with heavy blur** (opacity down, blur up) over about 0.1 s. For a moment you see its blurred text over the new card, then only **a ghost of its Skip/Done pills, blurred, below the new card's bottom edge**, lingering faintly for about 0.15–0.2 s.
- The new card comes in **slightly blurred and translucent**. Its Done pill looks grey because it's semi-transparent over the dark card. It sharpens to crisp in about 0.1–0.15 s. If the stack was fanned, the incoming card starts with a slight tilt and settles level.
- Total, from the card starting to move to the next card crisp: **about 0.25–0.3 s**. Rapid Skips (11.4, 12.0, 13.0, 13.85) come about every 0.6–0.9 s, and each still reads clearly.

### Done press: the squeeze (the gravity well)
- After the hover (about 0.45 s on the first Done, 0.75 s on the Retry card), the Done pill stops being a crisp pill: **it deforms like liquid**. It shrinks toward the cursor, its outline goes lumpy and egg-shaped, the check icon shrinks, and the "Done" letters squash and warp (the "e" shrinks). It ends as a narrower white oval (about 110 px wide against 140 px). That takes about 0.15–0.2 s (2.57–2.73, 18.95–19.1).
- **The whole card's contents bend toward the button at the same time.** The title and body baselines curve and slope down toward the bottom right, and text shifts a few px toward the Done corner, like a lens or gravitational pinch. The card outline itself stays put. This is subtle in a single still and obvious in motion: the card looks like it's being sucked into the button.

### Done burst and sweep (the hero moment, very fast)
- **About 2.75 s:** the white pill flips to a **dark, blurred void** the same size, ringed by **a halo of tiny white star specks**, with a faint lighter haze around it on the card. This lasts 1–2 frames.
- **2.77–2.95 s (about 0.2 s):** **a ring of light expands from the Done button** across the whole card, reaching past the top-left corner. Its make-up:
  - Outer edge: a soft **magenta/pink** glow. Then a pale lavender-white band. Then a **teal/blue-grey haze** inside it, fading to near-black.
  - The ring is wide (about 60–90 px) and very soft, with no hard line.
  - Inside the ring the card becomes **deep space**: near-black, sprinkled with **tiny white stars** of mixed size (1–2 px), denser near the origin at first.
  - **The text at the ring's edge is refracted, not just covered.** Letters just outside the ring lift and curve (as in "Update dependen-cies"), blur, and fade. Text beyond the ring stays sharp and untouched until the ring reaches it.
  - The card's **border lights up where the ring touches it** (the top-right edge glows as the ring hits).
  - The colour is the same for all six Dones, regardless of the card's accent.
- **The done content is revealed inside the ring as it passes.** Behind the ring edge, the new content is already there but blurred. It sharpens with distance from the edge, so the title reads "…dencies" first, then "…pdate dependencies".

### Done result
- About 2.96 s: the icon tile is first a **soft green bloom** (an out-of-focus green glow), and resolves in about 0.05 s into a solid green circle with a dark check, inside a dark-green-tinted rounded square with a green hairline.
- The title stays but turns **dimmer** (light grey rather than white). Under it is **"Done" in green**. The body text and both buttons are gone. **"Just now"** sits bottom-left in muted grey. The card keeps its full height and is mostly empty.
- **The card border is now a clearly visible bright rim** (about 1.5 px, much brighter than at rest), slightly iridescent: warm or golden at the top-right corner, pink-violet along the bottom-right. That glossy rim is the main sign that the card is "complete".
- A handful of star specks linger and fade over about 0.4 s.
- It holds for about 0.4–0.5 s (3.0→3.4).

### Done exit
- **It fades in place** (no fly-off, unlike Skip). Over about 0.15 s (3.40→3.55, counted) the whole card, rim included, goes to zero opacity, perhaps with a tiny shrink (estimated). It's quiet and anticlimactic on purpose, after the burst.

### Next card arrival (after Done)
- The next card is revealed from the pile. It appears **tilted** (about 1–2°, inheriting the fanned stack's rotation, because the cursor is over the card), **translucent and blurred**. It **rotates level, sharpens and brightens** over about 0.12–0.15 s (3.55→3.70). There's no bounce or overshoot. A fresh card has a grey Done pill that turns white as it reaches full opacity. If the cursor is already on Done (18.0 s), the check turns green during the arrival.

## 3. Things a copy must get right or it will look wrong (most important first)

1. **The Done ring is refractive light, not a coloured wipe.** It's a soft, wide, expanding ring (magenta outside, pale band, teal haze inside) centred on the Done button, with deep space and tiny stars inside it. A flat gradient circle or a clip-path wipe will look cheap.
2. **The text at the ring's edge bends, blurs and fades.** It isn't simply hidden. Letters just outside the ring lift and curve, like light through a lens. Without this, the sweep looks like a mask.
3. **The done content is revealed behind the ring and goes from blurred to sharp with distance from the edge.** A copy that swaps content after the ring finishes, or shows it sharp straight away, loses the "through the portal" feel.
4. **The Done sweep is fast: about 0.2 s from the button to past the top-left corner**, and about 0.3 s from the void to a settled result. A 0.6–1 s ring will feel slow and heavy.
5. **The squeeze before the burst:** the Done pill melts into a lumpy, shrinking white oval toward the cursor over about 0.15–0.2 s, and **the whole card's text bends toward the button** in a gravitational pinch. Skip this and the burst comes from nowhere.
6. **The pill becomes a dark void ringed with star specks for 1–2 frames before the ring.** It's the "black hole" beat that motivates the space inside the ring.
7. **Skip is gravity, not a slide:** the card drops down, accelerating (ease-in), tilts slightly, then **dissolves with heavy blur**, leaving a blurred ghost of its buttons below the new card. A sideways swipe, a fade-only, or a spring with overshoot would all be wrong. It should feel light and quick (about 0.25–0.3 s).
8. **The two actions must feel opposite:** Skip is quick, physical and dismissive (a fall). Done is slow-building and cosmic (a squeeze, a void, a ring, a glowing result), then a quiet fade. Don't give them similar exits: Done fades in place, Skip falls.
9. **The stack behind is soft, offset and slightly rotated**: three blurred, darker, narrower cards peeking above, not crisp rectangles in a perfect ladder.
10. **Hovering the card fans the stack:** the back cards rise and tilt in alternating directions, and settle when the cursor leaves, with an ease and no bounce. A static stack makes the whole thing feel dead between actions.
11. **Incoming cards arrive blurred, translucent and slightly tilted, then sharpen and level in about 0.12–0.15 s.** Popping in crisp looks like a re-render, and a long slide-up looks late.
12. **The done card's rim:** a bright, slightly iridescent 1.5 px border (gold at the top-right, pink-violet at the bottom-right) that appears with the done state. At rest the border is almost invisible.
13. **The green check blooms first** (an out-of-focus green glow), then resolves into a solid green circle with a dark check in a green-tinted tile.
14. **Done-state typography:** the title dims to light grey, "Done" in green below it, "Just now" in muted grey at the bottom, body and buttons removed, and the card keeps its height.
15. **The Done hover is two things at once:** the pill goes from light grey to pure white, and the check icon turns green, instantly. No scale or lift.
16. **The Skip hover is the label going grey to white**, with the pill lightening slightly. It's subtle, and there's no movement.
17. **Leftover stars twinkle and fade over about 0.4 s in the done state.** Without them the result feels stamped on rather than left behind by the burst.
18. **The burst colour is the same magenta/teal every time.** It's not the card's accent colour.
19. **The card border catches light where the ring touches it** (the top-right edge glows briefly).
20. **The ghost after Skip:** blurred pill shapes linger under the new card for about 0.15–0.2 s. Cutting the old card instantly looks cheap.
21. **Typography:** an Inter-like grotesk, medium-weight white title, grey body with generous line height, monospace code chips in dark rounded boxes, and a small grey model label at the top right. The Done pill is light grey, not stark white, until hovered.
22. **No overshoot anywhere.** Every settle (fan, arrival, level-out) is a smooth ease-out. Bouncy springs would read as toy-like.

## 4. Surprising or easy to miss

- **The card's contents warp during the Done press**, not just the button. Compare the frames at 2.50 and 2.70: the body text baselines curve toward the Done corner. It's the easiest thing to miss when looking only at the button.
- **The incoming card's tilt comes from the fanned stack.** Because the cursor is over the card, the back cards are fanned and rotated, so the promoted card starts tilted and levels out. With the cursor away, it would arrive straight (estimated).
- **On Skip, the next card is visible in the top slot while the old card is still falling in front of it.** The old card is drawn on top and blurs out over the new one. It isn't "old leaves, then new arrives".
- **On Done, the stack doesn't move during the burst.** All the drama stays inside the top card's bounds. The ring is clipped to the card's rounded rectangle and doesn't spill onto the page.
- **The hover before Done varies a lot (about 0.45–0.75 s) but the squeeze always lasts about 0.15–0.2 s**, so the squeeze is probably tied to the press itself, possibly press-and-hold with the burst on release (estimated).
- **The Skip button shows no pressed state.** The feedback is entirely the card falling.
- **"Just now" and "Done"** replace the body. The done card is mostly empty space, and that emptiness, plus the glowing rim, is what makes it read as complete.
- The clip ends with 3.5 s of nothing: the cursor wanders and the stack opens and closes as it crosses the card (21.5–25.1).

</details>

<details><summary>Blind table B: element by element, zoomed, full frame rate (as written)</summary>

# Task-card stack reference: element-by-element, moment-by-moment

Source: `reference/x-a1x45h-2125954480701329717/source/media-1.mp4`, 1200×920. The file is variable frame rate: it sits on a 60 fps (16.7 ms) tick grid with dropped ticks, averaging 54.4 fps across 1362 frames. Frame numbers `fN` are decode order (0-based). Times are the frame's pts in seconds.

Marks: **M** = measured with ffmpeg pixel sampling or tracking scripts. **E** = estimated by eye from zoomed full-rate frames. Pixel values are video pixels. If the capture was 2× DPR, halve them for CSS px.

---

## 0. Event map (all M)

| # | Card (title / model / badge colour) | What happens | Key frames (time) |
|---|---|---|---|
| – | Fix a failing test / Haiku 5.5 / red | Pointer enters the card from below | f21 (0.400) lift starts |
| 1 | Fix a failing test | **Skip** | card starts to move f58 (1.050) |
| 2 | Review a pull request / Opus 5.5 / violet | **Skip** (rapid, ~0.45 s after the last) | f84 (1.500) |
| 3 | Update dependencies / Sonnet 5.5 / cyan | Done hover f117 (2.067). **Done** squeeze f144 (2.550), orb f156 (2.758), ring f157–167 (2.775–2.950), Done state settled f172 (3.042), hold until f191 (3.367), exit f192–201 (3.383–3.542), next card arrives f202–213 (3.558–3.750) | |
| 4 | Write a migration / Haiku 5.5 / amber | **Done**: squeeze f256 (4.492), orb f267/268, ring f269–280, exit f304–314, next arrives f315–326 | |
| 5 | Profile a slow query / Opus 5.5 / green | **Done**: squeeze f342 (6.050), exit f389–400, next arrives f401–413 | |
| – | Add rate limiting / Sonnet 5.5 / blue | Pointer leaves (un-hover) f411–416, enters f431 (7.600), leaves f458 (8.067), enters f485, leaves f512, enters f546 | |
| 6–10 | Add rate limiting → Clean up feature flags (Haiku, red) → Document the webhooks (Opus, violet) → Fix a memory leak (Sonnet, cyan) → Add dark mode tokens (Haiku, amber) | Five **Skips** in a row: f594 (10.542), f629 (11.342), f665 (11.975), f701 (12.892), f737 (13.700) | |
| 11 | Split a large file / Opus 5.5 / green | **Done**: squeeze f822 (15.233), exit f870–879, arrive f880–891 | |
| 12 | Add an audit log / Sonnet 5.5 / blue | **Done**: squeeze f920 (16.967), exit f968–979, arrive f979–991 | |
| 13 | Retry failed emails / Haiku 5.5 / red | **Done**: squeeze f1034 (18.942), exit f1080–1092, arrive f1092–1104 | |
| 14 | Tighten types / Opus 5.5 / violet | **Skip** f1144 (20.875) | |
| 15 | Speed up CI / Sonnet 5.5 / cyan | Hover-out f1189 (21.675), in f1225, out f1258, in f1293, out f1330 (24.283). The video ends at rest | |

Content rotates on two independent cycles (M). Badge colour runs red → violet → cyan → amber → green → blue. Model runs Haiku → Opus → Sonnet.

Card copy, read from the frames (M):
1. Fix a failing test: `checkout.spec.ts` breaks on a rounding error. Paste the trace and get a one-line patch.
2. Review a pull request: `#482` touches auth and billing. A short summary first, then the risky lines to check.
3. Update dependencies: 12 packages have patch releases. Bump them, run `pnpm test` and flag anything that breaks.
4. Write a migration: Add a nullable `archived_at` column to `projects`, backfill it in batches and keep it reversible.
5. Profile a slow query: The dashboard takes 4s to load. Find the query behind it and suggest the right index.
6. Add rate limiting: Cap the public API at 60 requests a minute per key, with `X-RateLimit` headers that show what is left.
7. Clean up feature flags: Nine flags have been on for every user since March. Remove them and the dead branches.
8. Document the webhooks: Write a page for each event with its payload, retries and how to verify the signature.
9. Fix a memory leak: The `queue-worker` grows 40 MB an hour. Find what holds on to job results and release it.
10. Add dark mode tokens: Map every surface and text colour to a semantic token so the theme switch is one line.
11. Split a large file: `utils.ts` has grown to 1,900 lines. Break it into modules without changing behaviour.
12. Add an audit log: Record who changed a billing setting, when, and the before and after values.
13. Retry failed emails: Queue sends that hit `ETIMEDOUT` and retry them with backoff, then alert after the third miss.
14. Tighten types: Replace the `any` types in the payments client with real interfaces from the API schema.
15. Speed up CI: The pipeline takes 18 minutes. Cache dependencies and run the test shards in parallel.

Body copy runs to 2 or 3 lines, so card height does not change with content. Every card is the same size (M).

---

## 1. Resting frame: every element (f10, pointer outside the card)

| Element | Geometry | Colour / style | Mark |
|---|---|---|---|
| Stage | full frame | flat `#0f0f0f`. Sampled at the corners, centre-top and centre-bottom: no gradient and no vignette | M |
| Front card | x 297–900 (604 wide), y 258–673 (416 tall). Radius ≈28 px. Centre ≈(598, 465), slightly above frame centre | fill `#161518` (cool, slightly violet near-black) | M |
| Front card edge light | 1–2 px inner line all round. Top edge `#1f1e21`–`#222124` (brightest). Left `#1a191c`/`#1b1a1d`, right `#19181b`–`#1a191c`, bottom `#18171a`–`#19181b` | a gradient border, lit from the top: top brighter than bottom | M |
| Front card shadow | darker than the stage: `#09080b` right under the bottom edge, ramping to `#0d0c0f` and back to `#0f0f0f`. About 38 px below the card, about 12 px at the sides (x 285–296 and 901–911). None visible above | violet-tinted, very soft, offset downward (≈0 12px 40px, E) | M |
| Back card 2 (directly behind) | top highlight y 236–239, flat. Span ≈x 320–880 (≈560 wide, scale ≈0.93). Visible band 238→258 = 20 px above the front card | surface `#141316` (darker than the front). Highlight peak `#181818` (lum 24). No content visible. Edges slightly soft | M |
| Back card 3 | top edge is a soft ramp y 215→222 (≈7 px blur), highlight peak at 222 (lum 20). Span ≈x 331–869 (≈538 wide, scale ≈0.89). Band 222→238 ≈16–19 px | surface `#131215`/`#131313`, **blurred** (edges smeared ≈6–8 px), no content | M |
| Card 4+ | not visible at rest | – | M |
| Stack spacing | tops at ≈258 / 238 / 219: each step ≈20 px up and ≈4–5 % narrower | | M |
| Padding | 34 px on every side (badge top 292−258, text left 331−297, right text edge 866 vs 900, buttons end 640 vs 673) | | M |
| Badge | 64×64 at (331, 292). Radius ≈16 | fill is a dark tint of the badge colour (red card: `#2d1c1f`). 2 px border, lighter tint (`#4f2631`/`#52242f`) | M |
| Badge dot | 14 px circle centred (363, 324) | red `#df4860`. Other cards: violet, cyan `#5cc7df`, amber, green, blue (E for exact hues) | M |
| Model name | right-aligned, ink right edge x 865, ink y 316–331 (cap H 15 px ≈ 21 px font) | `#515054`–`#565559`, regular weight. Very dim | M |
| Title | ink x 333–523, y 396–423. Cap F 19 px tall (≈26–27 px font, E) | `#ededee`–`#f4f4f4`, semibold (E), crisp | M |
| Body line 1 | ink y 443–466, line pitch 35 px | `#858488`, regular. 2–3 lines | M |
| Body line 2 | ink y 478–501. Cap P 17 px (≈24 px font, E) | `#858488` | M |
| Inline code chip | `checkout.spec.ts` box x 331–557, y 436–468 (227×33). Radius ≈6 (E) | fill `#212023`/`#222126`, 1 px border `#2b2a2d`/`#2c2b2e`. Monospace text `#cdcdcf`, brighter than the body text. Glyph c 18 px. Text inset ≈8 px | M |
| Skip button | x 331–427 (97 wide), y 585–639 (55 tall), full pill | fill `#201f22`, 1–2 px border `#242326`/`#28272a`. Label "Skip" `#868588` medium (E), cap S 18 px | M |
| Done button | x 726–867 (142 wide), y 584–640 (57 tall), full pill | fill `#ebeaed` (off-white, not pure white). Label "Done" near-black `#0b0a0d`–`#121114`, medium/semibold (E). Icon: outline circle-check, ≈22 px, stroke ≈2 px, same near-black, at x≈748–770 | M |
| Cursor | macOS arrow. Becomes a pointing hand over buttons only (not over the card body) | | M |

---

## 2. Moments × elements

Columns are moments. Durations are counted in frames on the 16.7 ms grid.

### 2a. Pointer moments (no press)

| Element | **Card hover-in** (f21→31, 0.400→0.575, ≈170 ms, ease-out) | **Card hover-out** (f458→469, ≈190 ms) | **Skip hover** (hand at f25, fill f26→36, ≈170 ms) | **Done hover** (hand at f117, f119→127, ≈130 ms) |
|---|---|---|---|---|
| Front card | translateY −4 px (top 258→254, bottom 673→669). No scale, no tilt (edges 297/900 stay) M | back to 258 M | unchanged (already lifted) M | unchanged M |
| Card 2 | **fans**: rises and tilts (first card: **CCW ≈−2.4°**; the sign varies by card, see "Fan tilts"). Highlight at x 340/470/600/730/860 = 244/238/232/226/222 (centre 238→232) M | flattens back to y 238 M | – | – |
| Card 3 | rises ≈17 px and tilts CCW ≈−1.8°. Highlight 217/212/205/202/201 at the same x M | back to 222 flat M | – | – |
| Card 4 (new) | **a fourth sheet appears** above card 3, blurred, tilted the other way (**CW ≈+1.6°**). Top ≈176/172/178/184/190 at the same x, lum 17–18 on the `#0f0f0f` stage M | slides back under card 3 M | – | – |
| Fan tilts | **the centre heights are fixed and the tilt varies per card.** At x=600, card 2's highlight is always at y 232–233, card 3's at 204–206 and card 4's top at 176–179 (8 hovered frames checked). The sign and size of the tilt change with the card in that slot. Card 2 tilt by frame, from its highlight y at x 340 vs 860: f50 244/223 (CCW ≈−2.3°), f135 222/244 (CW ≈+2.4°), f240 238/228 (CCW ≈−1.1°), f330 241/222 (CCW ≈−2.1°), f620 223/239 (CW ≈+1.8°), f1000 246/222 (CCW ≈−2.6°), f1120 ≈218/248 (CW ≈+3.3°). Each card keeps its tilt as it moves up the stack. The incoming card for Done #1 (the f135 card 2) arrived at +2.2°. The tilt belongs to the card, not to the slot M | | | |
| Skip | – | – | fill `#201f22`→`#272629`, border →`#302f32`, label `#868588`→`#eeedf0` (near-white). No scale M | – |
| Done | – | – | – | fill `#ebeaed`→`#ffffff`. **Icon turns green** (`≈#1c773d`, a dark/forest green) over f119→123. Label stays near-black. No scale M |
| Stage, text | unchanged | unchanged | unchanged | unchanged |

### 2b. Skip

| Element | **Skip press** (f58, 1.050) | **Card leaving** (f58→f78, ≈330 ms) | **Next card arriving** (f68→f84, ≈280 ms) |
|---|---|---|---|
| Skip button | no visible press state (no shrink, no colour change). The swap starts on the first frame after the click M | goes with the card | the new card's Skip is under the pointer, so it fades in already in hover colours (`#272629` by f83) M |
| Outgoing card position | – | **drops down**: Done pill top 580→581→582→584→587→590→594→599→604→607→610→622→637→644→651→659→667→676→684→695. Accelerating, about +115 px by f76. Bottom edge 669→≈750 M | – |
| Outgoing tilt | – | rotates **CCW**: −0.1° (f59) → −0.4° (f64) → −0.8° (f67) → −1.3° (f69) → ≈−1.5° (f72) M | – |
| Outgoing scale | – | narrows slightly: left edge 297→302/308, right 900→892 ≈ scale 0.98 M | – |
| Outgoing opacity / blur | – | fully opaque to f68, then fades. Its white Done pill's brightest pixel goes 248 → 225 → 201 → 176 → 151 → 124 → 104 → 88 → 75 → 64 → gone (f69→f78, ≈170 ms). **Blurs** from about f68: text unreadable by f70, pill edge spreads 57→61 px (≈3–5 px blur) M/E | – |
| Layering | – | from f69 the incoming card is seen over the top of the outgoing one, and the outgoing card's blurred text shows through the new card's body. They cross-fade, and the outgoing card ends up lower and behind the new one E | |
| Incoming card (was #2) | – | – | moves **down** into the front slot and grows: its Done pill top 564 (f71) → 580 (f84), pill height 53→57 (scale ≈0.93→1.0). Top edge 238→254. Slight leftover CCW tilt at f74 (left edge 299/300/301), flat by f80 M |
| Incoming content | – | – | content fades in from dark: its Done pill brightness 67 (f71) → 111 → 154 → 192 → 225 → 250 (f82). Text arrives soft and blurred and is sharp by ≈f75 M/E |
| Back cards | each shifts forward one slot. A new card fades in at the back. The fan stays open because the pointer never leaves the card M/E | | |
| Total | from click to the next card settled ≈26 frames ≈450 ms. Skip #2 fired at f84, the moment #1 had settled. Later Skips run 0.6–0.9 s apart, each a full cycle | | |

### 2c. Done (cycle 1: f143–f213. The other five Done cycles match it frame-for-frame, M)

| Element | **Press / pill squeeze** (f144→155, 2.550→2.742, 192 ms) | **Orb** (f156, 2.758. In cycle 2: f267 grey, f268 dark) | **Burst + ring sweep** (f157→167, 2.775→2.950, ≈175 ms) | **Done state appears** (f164→172, 2.900→3.042) | **Done hold** (f172→191, ≈330 ms) | **Done card exit** (f192→201, 3.383→3.542, ≈160 ms) | **Next card arrival** (f202→213, 3.558→3.750, ≈190 ms) |
|---|---|---|---|---|---|---|---|
| Done pill | **squeezes horizontally**, symmetric about its centre: width 141→140→139→135→129→125→121→117→113→111→109→109→107 (−17 px each side, scaleX ≈0.76, ease-out). Height unchanged. Outline goes **wobbly/gooey**: the left end bulges, the top-right lifts, the lower-left flattens, so the shape is a blob, not a pill. "Done" label and icon are **squashed** with it (letters condensed, the final "e" narrowed). Fill stays `#ffffff`, icon stays green M/E | 1 frame: pill **turns grey** (white → mid-grey gradient). A **ring of tiny white dots** (≈30–35 px radius, dashed-circle look) appears centred on it. Next frame: pill is **dark grey `≈#2a2a2c`**, wider again (≈122 px), a ghost "Done" just visible, with ≈30 specks around it in a loose ellipse ≈60 px out M/E | pill gone. A **black hole** sits at its centre (darker than the card) M/E | – | – | – | new card's Done pill brightness 0x28 → `#ebeaed` (f203→214). It then hovers to `#ffffff` (f234→242) because the pointer is still over it M |
| Specks | – | ring of specks (≈1–2 px each, white) M/E | a starfield of ≈40–60 specks, 1–3 px, white with a few blue-tinted, **inside the ring only**. They drift outward with the sweep E | most fade out | **3–6 survive**, scattered. They **drift slowly up-left (away from the button) and decelerate** (one went 540,326 → 510,299 over f176→193: 3 px/frame → 1 px/frame). They **twinkle**: peak lum flickers 75–206 frame to frame M | fade with the card | none |
| Ring | – | pink/violet soft halo, radius ≈100–200 px, around the hole M/E | **expanding circle centred on the Done button (≈796, 612)**. Radius of the magenta peak: 170 (f157) → 260 (f158) → 310 → 355 → 405–420 → 445 → 485 → 513 → 559 → 585 → 592 (f167). Fast then decelerating (≈3.6 px/ms at the start, ≈1.5 px/ms at the end). Clipped to the card's rounded rect: no pixels leak outside. It disappears as it reaches the far top-left corner (612 px away) M | gone | – | – | – |
| Ring cross-section (f161, inside → outside) | | | ≈200 px wide and very soft. Dark interior `#18171a` → **dark teal** `#191d21`→`#1d2931` (r ≈250–300) → **blue-violet** `#252e3b`→`#423e54` → **lavender / pale mauve peak** `#83648a` (r ≈380, the brightest) → **magenta** `#7d4c7d`→`#633464` → fades to `#1d171e` → untouched card (r ≈455). Toward horizontal (left ray) the peak is **whiter/greyer** (`#777387`, `#727482`) and the magenta is weaker. Toward the bottom edge there is an **olive/yellow-gold** tint (E). Peak brightness is only lum ≈120, a glow, not a hard white line M | | | | |
| Old content outside the ring | **gravitational pull toward the Done button during the squeeze**: Skip left edge +11 px right, title/badge +9 px right, title top +5 px down on the left and +12 px down nearer the middle, body line 2 +3 px down on its left end and **+15 px down near the button**. Lines tilt and bend: "Bump them," sits lower than "12 packages". Warp grows with nearness to the button M | content starts to relax back (Skip left 342→340) M | **lensing at the ring front**: just outside the ring, content is pushed outward/up and **sheared and smeared along the ring tangent**. The title's end lifts ("dependencies" curves up). The badge is **rotated ≈−8° and displaced up-left** (f163), then smeared away. Text right at the ring is blurred and dimmed; text inside the ring is gone M/E | – | – | – | – |
| New (Done-state) content | – | – | revealed **inside** the ring. Near the ring it is heavily blurred and sharpens with depth into the interior, so the title appears right-end first ("…dencies") and sharpens leftward M/E | **badge**: blurred green glow, no box (f167–168) → box appears with a soft check (f169) → check crisp (f170–172). **"Done"** green text: blurred at f166, sharp by f169. **"Just now"** sharpens last (f170–172) M/E | static layout (section 3) | fades out with the card | – |
| Card border | unchanged | right/bottom edges start to tint (`#232024`) M | **each edge flashes the ring colour as the ring crosses it**: right edge `#796770` (f158), top `#8d4e72`→`#96879b` (f160–161), bottom `#7c6e8a`/`#8a8391`, left `#7c4682`→`#898a8f` (f164–165). **Afterwards the edges stay lit**: a brighter grey border (`#5a595c`–`#727174`) with a **violet tint on the lower right side** (`#4b2f59`, f172–190) M | – | lit border **slowly decays** (top `#5a595c`→`#4b4a4d`, top right `#727174`→`#5f5f5f`) but stays far brighter than the normal `#1f1e21` M | border fades with the card M | – |
| Card shell | position and size unchanged: no shake, no scale. Bottom stays 669 M | unchanged M | unchanged M | unchanged | unchanged | **fades in place**. Barely moves (bottom 669→667) and shrinks very slightly (left 297→299, right 900→898, scale ≈0.993). No drop, no tilt. Opacity 1→0 over ≈10 frames M | – |
| Incoming card (was #2) | – | – | – | – | stays fanned behind (the pointer is still on the card) M | visible behind the fading card E | **swings in from its fanned pose**: starts tilted **+2.2° (CW)** and ≈32 px higher (bottom 627–647 → 669), with left edge 307→297 (scale ≈0.97→1). Rotation decays +2.2 → 1.9 → 1.5 → 1.2 → 1.1 → 0.7 → 0.55 → 0.44 → 0.22 → 0 (f202→213, ease-out). Content and brightness fade in from dim, and the text is blurred for the first 1–2 frames M |
| Back stack | fanned (hovered) throughout M | | | | | | |
| Cursor | hand over Done | hand | hand, then switches to arrow at ≈f162 once the button is gone M | arrow | arrow | arrow | hand again once the new Done is under it |

---

## 3. Done-state layout (f186)

| Element | Geometry (card lifted −4 px) | Colour | Mark |
|---|---|---|---|
| Badge box | 64×64 at (331, 288), same place as the normal badge | fill `#1e2a21` (green-tinted dark), 2 px border `#294d33`/`#264c2f` | M |
| Badge icon | **filled** green circle Ø≈30 px centred (362, 320), with a **dark check** cut in (stroke ≈3 px, `#061e13`) | `#3cbd52` (bright green, not the dark green of the hover icon) | M |
| Model name | unchanged, right-aligned (e.g. "Sonnet 5.5") | `#515054` | M |
| Title | same position and size as before (ink y 392–419) | **dimmed to `#c4c3c7`** (from `#ededee`) | M |
| "Done" | where body line 1 was. Ink x 333–388, y 440–456. Body size | green `≈#53a863` (top-3 % mean) | M |
| Body text, chips | **removed**. The lines below are empty | – | M |
| Buttons | **removed** | – | M |
| "Just now" | left-aligned at x 332 in the button row, vertically centred on where the buttons were (ink y 600–615) | `#504f53` (same dim grey as the model name) | M |
| Border | lit: `#5x5x5x`–`#727174`, violet tint low on the right | see 2c | M |
| Specks | 3–6 drifting, twinkling dots | white | M |
| Card size | identical to the active card (604×416) | | M |

---

## 4. Timing summary (frames on the 16.7 ms grid)

| Step | Frames | ms | Mark |
|---|---|---|---|
| Card hover lift + fan | 10 | ≈170 | M |
| Card un-hover | 11 | ≈190 | M |
| Skip hover colour | 9–10 | ≈160 | M |
| Done hover (white + green icon) | 8 | ≈130 | M |
| Skip: click → outgoing gone | 20 | ≈330 | M |
| Skip: incoming card settle | 16 | ≈280 | M |
| Done: squeeze | 11–12 | ≈190 | M |
| Done: orb (grey pill → dark pill + speck ring) | 1–2 | ≈17–35 | M |
| Done: ring sweep | 10 | ≈175 | M |
| Done: new content sharpening | ≈8 (overlaps the ring) | ≈140 | M |
| Done: hold | ≈19 | ≈330 | M |
| Done: exit fade | 10 | ≈160 | M |
| Done: next card swing-in | 11–12 | ≈190 | M |
| Done: click → next card settled | ≈70 | ≈1.2 s | M |

---

## Details a copy is most likely to miss

1. **The back stack reacts to hover, not just to swaps.** When the pointer enters the card, the front card lifts 4 px and the stack **fans out**: card 2's centre goes 238→232, card 3's 222→205, and **a fourth, blurred sheet appears** with its top at about 177. Each sheet tilts by roughly ±1–3°, with neighbouring sheets often tilted opposite ways (first card: −2.4°, −1.8°, +1.6°). When the pointer leaves, it collapses back to three flat, evenly stepped sheets. The video does this on purpose (7.3–9.6 s and 21.7–24.3 s).
2. **Tilt belongs to each card, not to its slot.** Cards keep their own tilt as they move forward. The incoming card swings in from that tilt (+2.2° → 0 for Done #1).
3. **Back cards are blank.** Darker surfaces (`#141316`, `#131215`) with no content, and card 3 is blurred. Content fades in only while a card travels forward.
4. **Skip and Done exits are different motions.** Skip: the card **drops (~115 px), turns CCW to ~−1.5°, blurs and fades** while the next card comes forward over it. Done: after a ~330 ms hold the card **just fades in place** (scale 0.993), and the next card **swings down from its tilted fan pose**.
5. **Done hover turns the icon green**, a dark forest green outline, and the pill goes from off-white `#ebeaed` to pure `#ffffff`. The resting Done pill is not pure white.
6. **The squeeze is gooey and squashes the label.** The pill narrows 141→107 px with a wobbling blob outline, and the text and icon are compressed horizontally with it.
7. **Gravity before the burst.** During the squeeze the **whole card content is pulled toward the Done button**: up to ~15 px near it, ~9–11 px at the far left. Text lines bend and slope. The card shell does not move.
8. **The orb is a two-frame beat.** The pill goes grey with a tiny dotted ring of specks, then becomes a **dark grey pill (black hole) inside a ring of ~30 specks**, with a faint pink halo.
9. **The ring is a soft ~200 px gradient band, not a stroke.** From inside out: dark teal → blue-violet → **lavender/pale-mauve peak** → magenta → nothing. It is whiter toward the sides and has an olive/gold hint near the bottom. Peak brightness is only about lum 120. It is centred on the Done button and clipped to the card. Its radius goes 170→592 px in ~175 ms, fast then slowing.
10. **Lensing at the ring front.** Content just outside the ring is pushed outward, sheared and smeared along the ring: the title's end curves up, the badge rotates about −8° and slides. Content inside is replaced by the Done state, which comes in blurred near the ring and sharpens behind it.
11. **The card border "charges".** Each edge flashes as the ring crosses it, then **stays lit grey with a violet tint at the lower right** for the whole hold, decaying slowly. It never returns to the dim border before the exit.
12. **Specks outlive the ring.** A few white dots remain during the hold, **drifting away from the button, slowing down and twinkling**.
13. **The Done state is a reduced layout, not an overlay.** The badge becomes a green box with a filled green check circle (Ø≈30), the title dims to `#c4c3c7`, green "Done" takes body line 1, the body and buttons disappear, and "Just now" sits where the buttons were.
14. **The badge rebuilds in steps.** Green glow blob → box with a soft check → crisp check, over about 5 frames, after the ring has passed.
15. **Text colours are a tight hierarchy.** Title `#ededee`. Body `#858488`. Code chip text `#cdcdcf` (brighter than the body) on `#212023` with a 1 px `#2b2a2d` border. Model name and "Just now" `#515054`. Skip label `#868588`, near-white on hover.
16. **The card surface and shadow are cool-violet**, not neutral: `#161518` fill and `#09080b` shadow on a neutral `#0f0f0f` stage. The top edge is lit (`#1f1e21`), brighter than the bottom.
17. **No press state on Skip**, and the cursor becomes a hand only over buttons. After the Done press it turns back into an arrow once the button is gone. The new card's buttons arrive already in their hover colours when the pointer is over them.
18. **Rapid Skips chain cleanly.** The second Skip fires the moment the first incoming card settles (0.45 s), so the stack has to accept a new swap right after the previous one ends.

</details>
