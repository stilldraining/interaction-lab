---
concept: Task toast stack
post: a1x45h-2125954480701329717
author: "@a1x45h"
what_it_is: A deck of dark task cards in depth; Skip sends the front card back into the blur, Done bursts into a soap-film ring that sweeps the card into a "Done" state.
kind: Interface
drawn_with: [Plain UI, Shader]
material: [Matte, Glow]
motion_feel: [Smooth, Snappy]
libraries: [Motion, Paper shaders]
status: Making
made: [https://claude.ai/artifact/NPqbgAyfHBweqrC2emHwuz]
analysed: 2026-12-02
---

# Task toast stack

> A deck of dark task cards in depth; Skip sends the front card back into the blur, Done bursts into a soap-film ring that sweeps the card into a "Done" state.

**What it's like to watch:** a calm, quiet stack of to-do cards from an AI agent, with the next two peeking over the top. Skip is a shrug: the card sinks and slides away out of focus, and the next one sharpens up. Done is a small celebration: the white button squeezes into a dark orb, pops, and a rainbow ring like the rim of a soap bubble rushes across the card, bending the text as it passes and leaving a quiet "Done · Just now" behind. Then that card steps back too.

**Frames:** `reference/x-a1x45h-2125954480701329717/` (`states/`, `transitions/`, `overview.png`) (local only)

**Scale:** 1200×920, zoomed in on the card. Working size is video px × 0.6, so the card is 361×248 (close to a standard toast width). Every size below is at that scale, in CSS px.

## What makes it good

**Two exits with two different weights.** Skip is cheap and soft (a blur back into the pile); Done is earned and bright (a ring that sweeps the whole card). Because the stack is so dark and still, the one burst of colour lands hard, and you want to press Done again.

## What happens

Timings from the Skip at 12.8 s and the Done at 15.36 s, counted from 40–54 fps frames. The other actions look the same by eye.

| # | State or move | What you see | Time | How known |
|---|---|---|---|---|
| 1 | Resting | Front card sharp, two thinner card edges peeking above it | holds | measured (frames) |
| 2 | → hover Done | The tick icon in the Done pill turns from black to green | instant | measured (frames) |
| 3 | → press Skip | The front card sinks a little: ~10 px down and ~1.5% larger, as if pushed under the finger | ~75 ms | estimated (from frames) |
| 4 | → Skip released | Front card drops further down, blurs and fades out; the card behind rises into its place, starting blurred and dim | outgoing ~150 ms, incoming ~200 ms | measured (frames) |
| 5 | → new card settles | Incoming card sharpens and brightens; its Done pill starts grey and turns white | done ~250 ms after release | measured (frames) |
| 6 | → press Done | The Done pill squeezes in from the sides into an oval | ~40 ms | measured (frames) |
| 7 | → orb | The pill collapses into a small grey-to-dark blurred orb | ~40 ms | measured (frames) |
| 8 | → burst | The orb vanishes in a spray of white specks and a ring is born at its centre | ~20 ms | measured (frames) |
| 9 | → sweep | The ring expands across the card, slightly decelerating. Inside it the card is dark with white specks; outside it the old content stays. Text near the ring's edge bends outward | ~200 ms to clear the far (top-left) corner | measured (frames) |
| 10 | → Done state resolves | A blurred green glow in the badge sharpens into a green check; "Done" (green) and "Just now" (grey) fade in; the card's edge stays lit | ~100 ms | measured (frames) |
| 11 | Done, holding | Card shows the Done state | ~450 ms | measured |
| 12 | → Done card leaves | It dims to ~40%, then tips back with a slight tilt and fades | ~200 ms | measured (frames), tilt estimated |
| 13 | → next card arrives | Comes forward dim and slightly tilted, straightens and brightens | ~250 ms | measured (frames), tilt estimated |

**Always moving or following the pointer.**

| What moves | How it moves | Speed, period or range | How known |
|---|---|---|---|
| Specks inside the ring | Tiny white dots scattered over the dark interior, twinkling | 1–2 px, fade within ~150 ms of the Done state forming; a few linger | estimated |
| Nothing at rest | No idle motion and no hover tilt on the card (checked through the 4 s hover at 6.6–10.8 s) | — | measured (frames) |

**Not shown in the clip.**

| Situation | What we'll make it do | Why that choice |
|---|---|---|
| After the last card | The stack empties to a quiet "All caught up" line in the body colour, centred where the card was | The clip never runs out |
| Keyboard | Tab to Skip and Done; Enter or Space activates; focus ring in the body text colour | A real control needs it |
| Screen readers | The front card is announced when it arrives (polite live region) | Cards change without a page change |
| Press and drag off | Releasing off the button cancels; the card springs back up | Standard button behaviour |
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
| A queue worked one card at a time | S | Only the front card is live; the rest wait behind | 2 cards visible behind | measured (frames) |
| Two actions | S | Skip (send back, no fanfare) and Done (celebrate, then send back) | — | measured |
| Done shows a result before leaving | S | The card turns into its Done state and holds before going | ~450 ms hold | measured |
| Press feedback | F | The card gives under a press | ~10 px down, ~1.5% up in size | estimated |
| Hover feedback | F | Done's tick turns green | black → #3bbc51 | measured (frames, sampled) |

### Layout

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Card | S | A dark, roomy rounded card with buttons pinned to the bottom; height fixed whatever the body length | 361×248, radius ~16 | measured × 0.6 |
| Padding | F | Even, generous | 20 left, right and bottom; 20 top | measured × 0.6 |
| Header row | S | Badge top-left, model name top-right, centred on the badge | badge 38×38, radius ~9; dot 8 px | measured × 0.6 |
| Title and body | S | Title under the badge, body directly below | title top at y 83; body lines at ~117 and ~137 (20 px line height) | measured × 0.6 |
| Buttons | S | Skip bottom-left, Done bottom-right, both pills | Skip 56×33, Done 85×33 | measured × 0.6 |
| Stack behind | S | Two card edges above the front card, each a little narrower and higher | card 2: 95% width, 8 px higher; card 3: 91% width, 17 px higher | measured × 0.6 |
| Ring origin | S | The ring is born where the Done button was | centre of the Done pill | measured (frames) |
| Ring band | F | A thick, soft band | peak ~60 px wide, fading both sides | estimated |
| Stage | F | Card alone, centred, on near-black | — | measured |

### Motion

- **What drives what:** each action is its own sequence. Skip: press sink → release → swap. Done: squeeze → orb → ring radius (one value that drives both the ring and the reveal behind it) → Done state → hold → swap.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Stack swap | S | The front card goes back and down out of focus while the next card rises and sharpens; the cards behind each move up one place | ~200 ms; try a Motion spring with `visualDuration: 0.25, bounce: 0` on y, scale, blur and opacity per depth | measured (timing), estimated (spring) |
| Depth per place | F | Each place back is smaller, higher, blurrier and dimmer | per place: scale −4.5%, y −8.5 px; leaving card: blur to ~8 px, opacity to 0 | measured (scale, y), estimated (blur) |
| Press sink | F | Soft, quick | ~75 ms ease-out | estimated |
| Done pill squeeze | F | Squeezes from the sides, then collapses | 40 ms to an oval, 40 ms to an orb ~30 px across | measured (frames) |
| Ring sweep | S | Fast and slightly decelerating, so the end feels like it lands | ~200 ms to cover ~420 px; try ease-out `[0.2, 0.6, 0.35, 1]` | measured (timing), estimated (curve) |
| Done state reveal | F | Content inside the ring is the Done state; it sharpens from a blur just after the ring passes | ~100 ms blur 6 → 0 | estimated |
| Done exit | F | Slower than Skip: dims first, then tips back | dim 100 ms, tip and fade 100 ms, slight tilt (~2°) | measured (timing), estimated (tilt) |
| Incoming after Done | F | Arrives tilted, dim, then straightens | ~250 ms | estimated |

### Material

- **Depth:** the front card is raised (soft dark shadow below, cards behind it); the badge and code chips are flat insets; the Done pill is raised (bright, solid).

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Stage | F | Flat near-black | #0f0f0f | measured (sampled) |
| Card | F | Dark charcoal with a faint violet cast, no visible border at rest | #161518; behind cards #141316 and #171617 | measured (sampled) |
| Card edge, Done | F | After the sweep, a thin light border with a faint violet tint on the right | ~1 px, ~#5a5a5e | estimated |
| Badge | F | A rounded square tinted by the status colour, with a soft border in the same tint and a bright dot | red: bg #2d1b1c, dot #e0495e; Done: bg #1d2b1e, check #3bbc51 | measured (sampled) |
| Title | F | Off-white, medium weight | ~14 px, weight 500, ~#ececf0 | estimated |
| Body | F | Muted grey | ~13 px, ~#8b8a90 | estimated |
| Code chips | F | Small mono text on a slightly lighter inset | bg #222126, radius ~4, ~12 px | measured (bg), estimated (size) |
| Model name | F | Dim grey, small | ~12 px, ~#5d5c62 | estimated |
| Skip pill | F | Dark, barely-there | bg #201f22, text ~#8a8a8e | measured (bg) |
| Done pill | F | Bright, near-white, dark text | bg #ebeaed, text ~#111 | measured (bg) |
| "Done" label | F | Green | ~#3bbc51 (sampled #267232 through anti-aliasing) | estimated |
| Ring colour | S | Thin-film iridescence: hue changes round the ring and across it, magenta and violet at the top, pale lavender-white at the lower left, teal-green on the inner edge | gradient across the band (inside → out): teal #2a4a4a → lavender-white #c8c0e0 → magenta #c04a9a → transparent; at the top the band peaks around #614c67 to #563359 | measured (top ray), estimated (the rest) |
| Ring interior | F | Dark with a slight blue cast | #191b1f | measured (sampled) |
| Lensing | S | Text near the ring's inner edge is pushed outward and slanted, like seeing it through the edge of a bubble | displacement a few px, radial | measured (frames), size estimated |

### Drawn with

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Card UI | S | Plain DOM: text, pills, badge | — | estimated |
| Ring | S | A shader band: soft, blurred, colour shifting with angle and radius | — | estimated |
| Specks | F | White dots inside the ring | 1–2 px, ~30–50 on the card | estimated |

**How the marks move.**

| Phase | What the marks do | Values | How known |
|---|---|---|---|
| Burst | Specks spray out of the orb as it vanishes | within ~20 ms | measured (frames) |
| Travel | Specks sit inside the expanding ring, mostly still, scattered over the dark interior | — | measured (frames) |
| Settle | Specks fade; a few linger in the Done state | most gone within ~150 ms | estimated |

### Sound
No audio track.

## How it's built

| Part | Library or technique | How sure | What gave it away |
|---|---|---|---|
| Depth stack and swaps | **Motion**: per-depth y, scale, blur and opacity on springs; `AnimatePresence` for the leaving card | strong | The look matches SmoothUI's Time Machine stack in our frames (`/lab/smoothui`: panels pushed back and down, blurred behind). Build it on Motion rather than install Time Machine: that one is scroll-driven, and Aceternity's entry says to build a real-state stack ourselves |
| Ring sweep and reveal | **Paper shaders**: our own `film` GLSL on `ShaderMount`, with one Motion value driving both the shader's radius and a `radial-gradient` mask on the Done layer | strong | Already built from this very post in `/lab/paper-shaders` ("Iridescent wipe"); seen running there, not yet compared frame by frame with the reference |
| Lensing of the text | **Custom: SVG `feDisplacementMap`** on the card's content layer, with a radial displacement map whose ring follows the same Motion value. Or canvas-ui's Live HTML (real refraction of the page) where HTML-in-canvas exists | guess | The lab ring doesn't bend text. canvas-ui bends live text (seen in `/lab/canvas-ui`), but only in current Chromium, not in our built-in browser |
| Done pill squeeze and orb | **Motion**: scaleX/scaleY keyframes, then a blurred dark circle | strong | The lab's done card has a collapsing orb (`/lab/paper-shaders`) |
| Specks | Inside the same shader (the lab's `film` shader already twinkles specks) | strong | Seen in `/lab/paper-shaders` |
| Done state | **Motion**: blur-in of the check badge and labels; Lucide icons | guess | Plain fades |
| Semantics and focus | Real `button`s (shadcn `Button`) for Skip and Done; the front card in a polite live region | | |
| Where state lives | Local state: the queue, the index and each card's result | | |

**Sent to the Libraries thread:** nothing needed. Every part is Motion, Paper shaders or custom technique already in the catalogue.

## What a remix keeps and changes

- **Keeps (structure):** a queue of cards in a depth stack; only the front one live; two exits with different weights (a soft swap for Skip, a celebration for Done); a ring born at the Done button that sweeps the card and reveals its result behind its wavefront, bending what it passes; the result held, then the swap.
- **Changes (feel):** the palette and type, the card content, the ring's colours and thickness, the specks, the press sink, the button squeeze, the depth spacing, the timings and the tilt on exit.

## What we made from it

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
