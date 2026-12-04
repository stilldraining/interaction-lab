# Tracked pixel butterfly: tools

Run from the project folder. The clip's frames at its true 60 fps are in the main folder's
`reference/x-navedux-2119808000768741439/f60/` (`f001.png` = frame 1); captures of the piece go
anywhere outside git.

- **`cells.mjs <frames dir>`**: samples every cell's colour at rest and the cell's shape, on the
  clip's grid (columns 7k + 3.5, rows 351.41 + 9.3986 i), and writes
  `components/tracked-butterfly/wing-cells.ts`.
- **`capture.mjs <page> <out dir> [from] [to]`**: films the exported page frame by frame on a
  frozen clock that starts with the piece, replaying the clip's pointer path and three clicks, so
  piece frame n lines up with clip frame n. 1080 × 1080, scale 1. Heavy: run it through the lock,
  `npm run queue -- --here node tools/tracked-butterfly/capture.mjs …`.
- **`strip.mjs`** and **`pair.mjs`**: labelled strips of crops; `pair.mjs` puts clip over piece.

Measuring (each prints numbers for the clip and a capture alike):
- **`rows.mjs <png>`**: every row's centre and the fitted pitch.
- **`cell-shape.mjs <png> x0 y0 x1 y1`**: the average cell, by pixel.
- **`cell-track.mjs <dir> from to row k0 k1 [r|g|b]`**: cells' core colour frame by frame (set
  `Y0=351.41 DY=9.3986` for the round 3 grid); shows whether colours glide or jump.
- **`sparkles.mjs <dir> '[[from,to],…]' lag`**: where the scan's mint sparkles go next (negative
  columns = outward), how long cells stay lit, how many are lit a frame.
- **`wave-front.mjs <dir> from to clickX clickY bodyX`**: the wave's front on each side of the
  body and the body's brightness, frame by frame.
- **`band-right.mjs` / `band-left.mjs <dir> frame rest [bodyX]`**: how many cells a wave lights on
  each half, their mean and brightest colours, and their glow.
