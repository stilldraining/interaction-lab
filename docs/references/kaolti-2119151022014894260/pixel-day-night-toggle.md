---
concept: Pixel day/night toggle
post: kaolti-2119151022014894260
author: "@kaolti"
what_it_is: A light/dark switch whose glass thumb carries a pixel moon or sun that bursts and re-forms as it slides, lit by a rim of light that swings round it.
kind: Interface
drawn_with: [Pixels, Particles]
material: [Glass, Glow]
motion_feel: [Smooth, Springy]
libraries: [Motion]
status: Replicated
made: [https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR, https://claude.ai/artifact/Unc7822CWgFuA9zZhNtP3H]
video: file:///C:/Users/Jack/Documents/Code/ui-interaction-replicator/showcase/videos/particle-toggle-round-1.mp4
analysed: 2026-12-02
---

# Pixel day/night toggle

> A light/dark switch whose glass thumb carries a pixel moon or sun that bursts and re-forms as it slides, lit by a rim of light that swings round it.

**What it's like to watch:** every click is a tiny sunrise or sunset. The thumb squeezes, stretches across, and the whole page, the track and the thumb's own glow flip from night blue to warm amber as it passes the middle. The moon's pixels scatter like dust and settle into a sun. A thin line of light hugging the thumb drifts round it after it lands, as if the light source is still catching up. Dragging the thumb scrubs through dusk by hand.

**Frames:** `reference/x-kaolti-2119151022014894260/` (`states/`, `transitions/`, `overview.png`) (local only)

**Scale:** 2878×2160 at 2× (the video's display aspect is 1439:1080), so 1439×1080 at 1×. Every size below is the video's pixels halved. The cursor is enlarged and motion-smoothed, which suggests a recording tool (Screen Studio or similar); if the recording was also zoomed, the real control is smaller in proportion. Keep the proportions; the absolute sizes are estimated.

## What makes it good

**One position drives everything.** The thumb's place along the track is the single value that sets the page theme, the track and thumb colours, which icon the pixels form, and (with a lag) where the light sits. That's why dragging feels like scrubbing time of day, and why a click reads as one physical event rather than four animations.

## What happens

Timings from the click at 13.28 s (dark → light), measured from 60 fps frames and a per-frame edge tracker on one row of pixels. The other clicks look the same by eye.

| # | State or move | What you see | Time | How known |
|---|---|---|---|---|
| 1 | Dark, at rest | Thumb on the left, pixel moon with stars, rim light along the thumb's bottom edge, page near-black with a blue haze round the toggle | holds | measured (frames) |
| 2 | → press | Thumb shrinks slightly towards its centre | ~50 ms, ~3% narrower | measured |
| 3 | → release: leading edge goes | Right edge sets off first; left edge follows a frame later, so the thumb stretches. The moon's pixels start breaking apart | starts at release | measured |
| 4 | → travel | Thumb slides right, up to 12% wider mid-travel. Pixels are a loose cloud inside the thumb | right edge arrives in ~230 ms; left edge in ~280 ms | measured |
| 5 | → theme flips as it passes the middle | Page, track and thumb cross-fade from night to day through a neutral grey; the rim light passes through white-pink | ~120 ms, centred on the thumb crossing the middle | measured (row brightness 24 → 231) |
| 6 | → lands | Right edge overshoots by ~3 px (1%) and settles; left edge catches up, width returns to normal | settles ~320 ms after release | measured |
| 7 | → icon re-forms | Pixel cloud converges into the sun | recognisable ~200 ms after release, crisp by ~320 ms | measured (frames) |
| 8 | → light swings round | Rim light travels round the thumb from the bottom to the top edge, well after the thumb has landed | ~600 ms, finishing ~650 ms after release | measured (frames) |
| 9 | → warmth settles | The amber tint keeps spreading slightly after the flip (page row brightness drifts 231 → 215) | ~400 ms | measured |
| 10 | Light, at rest | Thumb on the right, dark-grey pixel sun, rim light along the top edge with amber glow flooding the thumb from above, page pale grey with a warm haze | holds | measured (frames) |

Light → dark is the same in mirror: the rim light goes from top back to bottom, the sun bursts and re-forms as the moon.

**Dragging** (seen four times, 2.5–4.0 s, 4.8–5.6 s, 6.0–6.5 s, 8.6–10.2 s): the thumb follows the pointer, and everything follows the thumb.
- **Theme:** fully night until about a third of the way across, neutral grey in the middle, fully day from about two thirds. Holding the thumb in the middle holds the grey (seen for ~0.4 s at 2.5 s). *estimated*
- **Pixels:** the icon holds its shape near either end and is a loose cloud through the middle; drag back and the same icon re-forms. *estimated*
- **Rim light:** swings with the drag, and unwinds the same way when the drag reverses. *estimated*
- **Release:** the thumb springs to an end. Whether it picks the nearest end or the flick direction can't be told from the clip. *invented, see below*

**Always moving or following the pointer.**

| What moves | How it moves | Speed, period or range | How known |
|---|---|---|---|
| Rim light | After every move it keeps travelling round the thumb to its rest edge, lagging the thumb like a slow follower | ~600 ms to settle, 180° of travel | measured (frames) |
| Rim light direction | Usually anticlockwise round the thumb (night → day via the right side, day → night via the left). Once (13.3 s) it went the other way, starting from a position it hadn't settled into yet. Rule not pinned down; best guess is "shortest way from where it is now, ties go anticlockwise" | — | estimated |
| Icons at rest | Still. No twinkle on the stars, no ray pulse on the sun (checked across 0.4 s at rest in each mode) | — | measured (frames) |
| Pointer | No hover effect seen on the thumb or track | — | measured (frames) |

**Not shown in the clip.**

| Situation | What we'll make it do | Why that choice |
|---|---|---|
| Release mid-drag | Spring to the nearest end; a quick flick goes the way it was flicked | Every drag in the clip ends at the end it was nearest |
| Click during a move | Reverse from where it is, with the rim light reversing too | Clicks in the clip come before the rim light settles, and it just carries on |
| Keyboard | Focusable as a switch (`role="switch"`, `aria-checked`); Space or Enter toggles, with the same animation | A real control needs it |
| Focus ring | A thin ring in the rim light's colour round the track | Keeps to the piece's own palette |
| Reduced motion | No burst: the icons cross-fade, the thumb slides without stretching, the rim light jumps | Standard practice |
| First load | Starts in dark, everything settled, no animation | The clip starts in dark at rest |
| What it controls | The page theme behind it (the stage), not the system setting | The page background changes with it in the clip |

## Properties

### Content
No text. The only content is the two pixel icons (under Source assets).

| Where | Exact content | Stand-in (brands only) |
|---|---|---|
| Thumb, night | Pixel crescent moon with a plus-shaped star and two single-pixel stars | |
| Thumb, day | Pixel sun with eight rays | |

### Source assets

The icons are pixel bitmaps on one grid. Cell pitch ~8.3 px, cell ~6.5 px square (gap ~1.8 px), sharp corners. Read cell by cell from zoomed frames (14.3 s and 0.05 s).

**Sun:** 17×17 grid, 65 cells, all one colour.
```
........#........
........#........
........#........
...#.........#...
....#.......#....
......#####......
.....#######.....
.....#######.....
###..#######..###
.....#######.....
.....#######.....
......#####......
....#.......#....
...#.........#...
........#........
........#........
........#........
```

**Moon:** a 13×13 disc (columns 0–12) with stars above and to the right, on a 15×15 grid. `#` lit, `:` dim, `+` star centre (brightest), `s` star arm or single star.
```
.........s...s.
............s+s
....##:.:....s.
..###:.:.:.....
.####.:.:.:....
.###.:.:.:.:..s
####:.:.:.:.:..
#####:.:.:.:...
#####.:.:.:.:..
######.:.:.:...
#######.:.:.:..
.###########...
.###########...
..#########....
....#####......
```
- 75 lit cells, 31 dim cells (the dark side of the disc, dithered as a checkerboard), 7 star cells. So the moon has ~113 cells and the sun 65: about 48 cells have to appear or vanish in each morph.
- A few lit moon cells carry a faint pink or lavender tint, so the white isn't flat.

| Asset | What it is | How it maps to what you see | How known |
|---|---|---|---|
| Sun bitmap | 17×17 cell map above | Each `#` is one square cell | measured (counted from frames) |
| Moon bitmap | 13×13 disc + 3 stars above | `#` full brightness, `:` ~40% brightness, star centre brightest | measured (counted from frames) |
| Icon size | Sun ~140 px across (rays included), moon ~110 px | Centred in the thumb, the moon slightly left of centre to leave room for its stars | measured, halved |

### Behaviour

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Two states | S | Night (thumb left) and day (thumb right) | — | measured |
| Click anywhere toggles | S | Clicking the thumb or the track flips it | clicks on the thumb and on the track's lower edge both flip it | measured (frames) |
| Drag | S | The thumb can be dragged, and the whole piece scrubs with it | follows the pointer along the track | measured (frames) |
| One driver | S | Thumb position is the one value behind theme, icon and light | — | estimated (consistent across clicks and drags) |
| Press squeeze | F | The thumb gives a little under the finger | ~3% narrower on press | measured |
| Snap on release | S | Springs to an end | nearest end or flick | invented |

### Layout

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Track | S | A wide rounded slot, about twice as wide as tall | ~590×305 px, corner radius ~85 px | measured, halved |
| Thumb | S | A near-square rounded tile filling the slot's height | ~273×272 px, corner radius ~55 px, soft squircle-like corners | measured, halved |
| Inset | F | Small even gap between thumb and slot | ~15 px all round | measured, halved |
| Travel | S | Thumb goes end to end | ~297 px | measured, halved |
| Icon | S | Centred in the thumb | sun ~140 px wide, moon ~110 px | measured, halved |
| Rim light position | S | A line of light just outside the thumb's edge, following its curve, covering about a third of its perimeter, with tapered ends | offset ~8 px outside the thumb edge, ~35% of the perimeter | estimated |
| Rest edge of the light | F | Bottom edge at night, top edge in the day (the sun lights from above) | — | measured (frames) |
| Stage | F | Toggle alone, centred on a full-page background that changes with it | — | measured |

### Motion

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Thumb travel | F | Quick and smooth, a hint of overshoot at the end | leading edge ~230 ms; ~1% overshoot; close to a critically damped spring (try Motion `visualDuration: 0.25, bounce: 0.1`) | measured (timing), estimated (spring) |
| Lead and trail | S | The leading edge goes first and the trailing edge catches up, so the thumb stretches in flight | trailing edge ~17 ms late to start, ~50 ms late to land; peak width +12% | measured |
| Press | F | Small squeeze before it goes | −3% width, ~50 ms | measured |
| Theme flip | S | Happens while the thumb crosses the middle, through neutral grey | ~120 ms of a ~280 ms move; mapped from thumb position, flat until ~⅓ and after ~⅔ | measured (click), estimated (mapping) |
| Pixel burst | F | Cells fly apart into a loose swarm that stays inside the thumb and travels with it | swarm ~60% of the thumb's width at its loosest | estimated |
| Pixel re-form | F | Cells converge into the new icon, settling slightly after the thumb | crisp ~320 ms after release | measured (frames) |
| Light lag | F | The rim light swings round slowly after the thumb lands | ~600 ms for 180°, smooth, no visible overshoot | measured (frames) |
| Warm settle | F | Colour keeps warming a little after the flip | ~400 ms | measured |

### Material

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Page, night | F | Near-black with a blue haze round the toggle | corners #111111, near the toggle #1b1d2b | measured (sampled) |
| Page, day | F | Pale grey with a warm haze | corners #d8d8d8, near the toggle #d1cfcd | measured (sampled) |
| Track, night | F | A recessed black slot, darker at the top inner edge | #09080b | measured (sampled) |
| Track, day | F | A recessed pale slot with a soft inner shadow along the top | #e7e2df | measured (sampled) |
| Thumb, night | F | Frosted dark glass, grey at the top, flooded blue-violet from the lit bottom edge | top #28272a, near the light #6064b1 | measured (sampled) |
| Thumb, day | F | Frosted pale glass, amber near the lit top edge, near-white below | near the light #f4cc7f, bottom #f2f0ee | measured (sampled) |
| Thumb edge | F | A faint bright bevel along its top edge, and a soft shadow on the track below | — | estimated |
| Rim light, night | F | A white-hot core with a blue-violet halo that blooms onto the page and into the thumb | core #ffffff, halo ~#6064b1, blur ~20 px | measured (colours), estimated (blur) |
| Rim light, day | F | An amber line with a golden halo | core ~#f0b24e, glow ~#eccb99 | measured (sampled) |
| Rim light, mid-flip | F | Passes through white with a pink tinge | — | measured (frames) |
| Light inside the thumb | S | The glass takes the light's colour on the side the light is on, so the thumb's gradient turns as the light swings | — | measured (frames) |

### Drawn with

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Cells | S | Square pixels on a grid, crisp edges | ~6.5 px cells, ~8.3 px pitch | measured, halved |
| Night cells | F | White, glowing, with a slight bloom; the dark side of the moon is dim grey cells | lit ~#f0ecf2, dim ~40% | estimated (sampled through blur) |
| Day cells | F | Dark warm grey, no glow | ~#4a4844 | estimated (sampled through blur) |
| Cells in flight | S | The same squares, moving freely, off the grid; some look larger or softer mid-flight (motion blur or scale) | — | estimated |
| Cell count change | S | Moon has ~113 cells, sun 65; the extra cells appear or fade during the burst | — | measured (counted) |

### Sound
No audio track.

## How it's built

| Part | Library or technique | How sure | What gave it away |
|---|---|---|---|
| Thumb position, drag, press squeeze, springs | **Motion** (`drag="x"` with constraints, springs, one `useMotionValue` for position) | confirmed | Catalogue: Motion did the lead-and-trail stretch in Jelly Control and Particle Toggle |
| Lead-and-trail stretch | **Motion**: two springs (leading edge stiffer than trailing edge), or the width scaled by velocity (`useVelocity`) | confirmed | Edges measured landing ~50 ms apart; catalogue lists the technique under Motion |
| Theme, track and thumb colours | **Motion** `useTransform` from position to colours (CSS variables), flat at the ends and changing through the middle third | guess | The flip is tied to position during drags |
| Pixel icons and burst | **Custom: Canvas 2D drawn each frame.** Each cell is a particle with a home in the sun bitmap and/or the moon bitmap. The morph value (from position, peaking mid-track) pushes cells outward with noise, then springs them to their new homes. Unmatched cells fade in or out. Draw squares, plus a blurred copy for bloom in night mode | confirmed | Catalogue: "Pixel or particle field on a canvas, Canvas 2D drawn each frame: Particle Toggle (particle shape morph)" |
| Frosted glass thumb | **Custom: layered CSS** (gradients, inner highlight, shadow) | confirmed | Catalogue: "Glass and neon rim, layered CSS: Particle Toggle" |
| Rim light | **Custom: SVG** rounded-rect path just outside the thumb, stroked with a dash about a third of the perimeter long; the dash offset is the light's angle, followed by a slow spring. Blurred copies of the same stroke for the halo; a radial gradient inside the thumb on the same side for the flood | guess | Light hugs the thumb's corners exactly and keeps a fixed length as it travels, which a dash on the outline gives for free |

**Sent to the Libraries thread:** nothing needed. Every part is Motion or custom technique already in the catalogue.

## What a remix keeps and changes

- **Keeps (structure):** a two-state switch whose thumb position drives everything; lead-and-trail stretch; theme flip through the middle third; pixel icons on one grid that burst and re-form as the thumb moves; a light that hugs the thumb and lags behind it; the light tinting the glass from its side; drag to scrub.
- **Changes (feel):** the two icons and their colours, the night and day palettes, the light's colours and rest edges, the glass treatment, sizes and insets, the spring timings, the press squeeze, the burst's spread.

## What we made from it

### Before this analysis: replica, https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR
- Made before the reference library existed, from `reference/particle-toggle/SPEC.md`, and approved by you as the quality bar. Code in `components/particle-toggle/`. Its exported copy is https://claude.ai/artifact/Unc7822CWgFuA9zZhNtP3H (In review as the first proof of the export step).
- **Matched, by the spec's own account:** layout and proportions, both palettes, the pixel icons cell by cell, the lead-and-trail knob, the swinging rim, the burst and re-form, reduced motion.
- **Fell short (found by this analysis, not yet checked against the piece by eye):** the piece has no thumb drag, so the scrub-through-dusk behaviour is missing; see the known-answer test below.

## Known-answer test (2026-12-02)

Everything above was written blind, from the frames, before reading `reference/particle-toggle/SPEC.md`. Then the two were compared.

**The spec had, and this analysis missed or got wrong:**
1. **A usable size.** The spec treats the clip as zoomed and scales it to a practical toggle (video px × 0.2: track 236×122). This analysis assumed a 2× screen capture and gave a 590×305 toggle. The proportions agree closely (track 1.93:1, knob 0.89 of the track's height, inset, travel, cell pitch); only the absolute size is unusable.
2. **How the cells move, as physics.** The spec gives a burst speed (6–22 cells/s with drag), a staggered release (0.05–0.13 s), the spring onto the new picture (k 260, damping ratio 0.72), a jitter that lasts to 0.6 s, and the colour hand-off within 0.1 s. This analysis only has "cloud, then crisp by 320 ms".
3. **Gradients as stops.** The spec gives the night knob three stops (#52525a → #3c3b48 → #7774d8) and the moon's dim cells a range (16–40%, fading to the top right). This analysis gave one or two samples per surface and a flat "~40%" for the dim cells.
4. **Depth.** The spec has the day track raised with a drop shadow; this analysis called it recessed. One of them is wrong.
5. **The knob thinning.** The spec has the knob stretching ~1.25× and thinning. This analysis measured +12% width on one row near the top corner and never measured height.
6. **The rim in angles.** The spec gives a 2 px ring, 4 px out, a 108° arc plus 10° fades. This analysis said "about a third of the perimeter" (which is the same length, less precisely put).
7. **The control and state underneath.** The spec's build has a shadcn `Switch` as an invisible layer (role, keyboard, focus) and nuqs `?theme=day`. The recipe here named neither.
8. **Spring settings per edge.** The spec gives each knob edge a duration and bounce (0.22 s, 0.2 / 0.34 s, 0.1). This analysis measured the timings but only guessed one spring.

**This analysis had, and the spec doesn't:**
1. **Drag.** The thumb is dragged four times in the clip (2.5–4.0 s, 4.8–5.6 s, 6.0–6.5 s, 8.6–10.2 s), and the theme, the icon and the rim all scrub with it, holding grey in the middle. The spec and the piece have click only (`components/particle-toggle/` has no thumb drag).
2. **One driver.** Thumb position drives everything; the spec treats theme, knob, rim and icon as four animations started together.
3. **A rim exception.** The spec says the rim always turns anticlockwise. At 13.3 s it turns the other way (bottom → left → top going to day), starting from a position it hadn't yet settled into, and on drags it unwinds when the drag reverses.
4. **Small things.** The warm tint keeps settling for ~400 ms after the flip; nothing moves at rest; clicking the track also toggles; the sun bitmap (17×17, 65 cells) and the cell-count difference (113 → 65).

**Agreed:** the press dip (0.97), theme flip (~0.12–0.16 s through grey), rim lag (~0.6–0.65 s), re-form time (~0.3 s), the moon's lit cell count (75 here, 74 in the spec), reduced-motion behaviour, and the build (Motion knob plus a Canvas 2D cell layer).

**Caveat:** the recipe's "confirmed" marks lean on catalogue lines that name this very piece, so the recipe wasn't a blind test.
