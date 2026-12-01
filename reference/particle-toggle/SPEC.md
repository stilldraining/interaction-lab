# Particle toggle

Reference: https://x.com/kaolti/status/2119151022014894260 by @kaolti. Frames are in
`reference/x-kaolti-2119151022014894260/` (not committed). The video is zoomed in, so sizes here are rescaled to a
practical toggle (video px × 0.2). Its proportions are kept.

## Layout
- One theme switch in the middle of a full stage. Switching it also switches the stage between night and day.
- Track: 236 × 122, radius 32.
- Knob: 108 × 108, radius 26, inset 7 from the track's edges. Its travel is 114.
- Icon: a pixel picture about 60px across in the middle of the knob. Cells are 3.4px on a 4px pitch.

## Night (off)
- Stage: deep blue-black (`#1a1b23` → `#0e0f14`).
- Track: near-black `#08080b`, set into the surface with a deep inner shadow.
- Knob: frosted glass, grey `#5b5b63` at the top fading to `#3b3a55` at the bottom, with a lavender glow rising from its base.
- A neon lavender rim line (`#c9c6ff` core, `#7a76ff` glow) wraps the knob's lower edge, 4px outside it, with a soft blue halo on the stage.
- Moon: a crescent of bright warm-white cells. The rest of the disc is dim cells in a checkerboard, and two small stars sit top right.

## Day (on)
- Stage: warm off-white (`#ecebe8` → `#dcdad5`) with an amber haze behind the knob.
- Track: `#ecebe8`, raised, with a soft drop shadow and a faint inner edge.
- Knob: cream white, with amber light washing down from its top edge.
- A neon amber rim line (`#ffd560` core, `#ffab1a` glow) wraps the knob's upper edge.
- Sun: a solid disc of dark-grey cells with eight short rays.

## Motion (from frames, 15fps steps; the numbers are guesses to tune)
- **Knob:** slides with its leading edge ahead of the trailing one, so it stretches about 1.25× across the track and contracts as it lands. Settles in about 0.4s.
- **Icon:**
  1. On the switch, every cell bursts outward into a loose cloud (about 0.15s).
  2. Each cell then springs to a cell of the new icon (about 0.35s).
  3. Extra cells fade out, and missing ones fade in from the cloud.
  - Colours blend from the old icon's to the new one's along the way.
- **Theme:** stage, track, knob, rim and haze crossfade over about 0.45s.
- **Press:** the knob dips slightly (scale 0.97).
- **Reduced motion:** the knob moves without stretching, and the icon swaps without the burst.

## Build
- shadcn `Switch` as an invisible layer over the whole track: role, keyboard, focus and checked state.
- Visuals are drawn underneath: a Motion knob with lead and trail edges (the jelly-control technique), and a canvas for the cells.
- The theme lives in nuqs `?theme=day`.
