# Filming the deployment deck

- Run from the main folder, under the lock: `PIECE_FROM_MOUNT=1 npm run queue -- --here node scripts/piece-frames.mjs <page> <out> --frames N --fps 60 --viewport 1091x720 --scale S --steps '<json>'`.
- Viewport 1091 × 720 is the clip's 3272 × 2160 ÷ 3. Scale 3 gives clip-size frames (cells comparable with the clip's full-resolution stills); scale 1 gives working size.
- With `PIECE_FROM_MOUNT=1` the piece's time t equals the clip's time t: the clip's frame at t is `r2/s60/f<round(60t)+1>.jpg` (third size) or the full-size stills in `r2/full/`.
- Steps used in round 3:
  - stills: `[{"wait":1500},{"capture":1},{"wait":2383},{"capture":1},{"wait":3083},{"capture":1},{"wait":2983},{"capture":1},{"wait":4783},{"capture":1}]` (1.5, 3.9, 7.0, 10.0, 14.8 s);
  - failure: `[{"wait":16000},{"click":"label:has-text(\"Fail the build\")"},{"wait":2350},{"click":"button:has-text(\"Redeploy\")"},{"wait":11650},{"capture":1}]` (30.0 s; the piece's run 2 starts ~0.12 s before the clip's);
  - run: `[{"wait":4500},{"capture":714}]` at scale 1 (4.5–16.4 s).
- `cells.mjs`, `cellmap.mjs` and `compare.mjs` read and compare the cells; `views.mjs` makes the review views.
