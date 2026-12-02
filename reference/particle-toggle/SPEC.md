# Particle toggle

Reference: https://x.com/kaolti/status/2119151022014894260 by @kaolti. Frames are in
`reference/x-kaolti-2119151022014894260/` (not committed). The video is zoomed in, so sizes here are rescaled to a
practical toggle (video px × 0.2). Its proportions are kept.

## Layout
- One theme switch in the middle of a full stage. Switching it also switches the stage between night and day.
- Track: 236 × 122, radius 32.
- Knob: 108 × 108, radius 26, inset 7 from the track's edges. Its travel is 114.
- Icon: pixel pictures centred on the knob, read off the frames cell by cell (components/particle-toggle/particle-icons.ts). Cells are 2.65px on a 3.3px pitch (measured).
- Rim: a 2px ring 4px outside the knob. It shows a 108° arc plus 10° fades, which reaches about 13% up the knob's sides.

## Night (off)
- Stage: deep blue-black (`#1d1e27` → `#0c0d11`).
- Track: near-black `#08080b`, set into the surface with a deep inner shadow.
- Knob: frosted glass, grey `#52525a` at the top through `#3c3b48`, warming to violet `#7774d8` at the base, with a lavender glow rising from it.
- A neon lavender rim line (`#ecebff` core, violet glow) wraps the knob's lower edge, 4px outside it, with a soft blue halo on the stage.
- Moon: a 13-cell disc. 74 lit warm-white cells form the crescent; the rest is a dim checkerboard (16–40%, fading to the top right). Three stars sit just off the grid, top right; the biggest has four dim arms.

## Day (on)
- Stage: warm off-white (`#f1f0ec` → `#d8d5cf`) with an amber haze behind the knob.
- Track: `#ecebe8`, raised, with a soft drop shadow and a faint inner edge.
- Knob: cream white (`#f8f6f2` at the bottom, `#f6ebd6` in the middle), with amber light (`#f7c978`) washing down from its top edge.
- A neon amber rim line (`#ffd43b`) wraps the knob's upper edge, with a warm haze behind it.
- Sun: a solid disc of dark-grey cells with eight short rays.

## Motion (measured from the source video at 15fps from the tap, then matched frame by frame)
- **Theme:** stage, track, knob, rim and haze crossfade in about 0.16s. The original shows a single mid-grey frame.
- **Knob:** the leading edge springs faster than the trailing one (0.22s, bounce 0.2 against 0.34s, bounce 0.1), so the knob stretches about 1.25× and thins. It reaches the far end at about 0.2s and settles by about 0.35s. A press dips it to 0.97.
- **Rim:** it doesn't just crossfade. It swings round the knob's leading side (bottom → right → top going to day, top → left → bottom going back). That is always counter-clockwise on screen, half a turn per toggle, on a spring of 0.7s with bounce 0.1. It lands at about 0.65s, well after the knob.
- **Icon:**
  1. On the tap every cell bursts outward into a cloud about the icon's size (6–22 cells/s, with drag).
  2. Each cell is released 0.05–0.13s later and springs to a cell of the new picture (k 260, damping ratio 0.72). The new picture forms by about 0.3s and the cells jitter until about 0.6s.
  3. Colours follow the new picture within about 0.1s. Spare cells fade out in the cloud, and missing ones fade in.
- **Reduced motion:** the knob slides without stretching, the rim jumps, and the icon swaps without the burst.
- **Not measured:** the analyser can't isolate the knob on a pixel row (it's lighter than the night track in both themes), so the knob springs are matched by eye against the frame sheets.

## Build
- shadcn `Switch` as an invisible layer over the whole track: role, keyboard, focus and checked state.
- Visuals are drawn underneath: a Motion knob with lead and trail edges (the jelly-control technique), and a canvas for the cells.
- The theme lives in nuqs `?theme=day`.
