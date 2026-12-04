# Green dot terrain: tools

- **`browser-colours.mjs`**: the clip's colours as a browser shows them (BT.709), per map code, at the times given. Run: `node tools/green-dot-terrain/browser-colours.mjs 0.3 5.5`. Use this for colours rather than ffmpeg frames: the clip has no colour tag, and ffmpeg's default (BT.601) gives the ground as #022512 where the browser shows #002213.
- **Filming the piece:** `frames:piece` on the round's page with a **540 × 901 viewport at scale 2**, so the 1080 × 1350 canvas sits on whole pixels (at 900 tall it's shifted 2 px). 360 frames at 60 fps from mount. Compare against `reference/x-dakshpixelup-2122713964056637514/frames60/`, the clip's own frames. Those are BT.601-decoded, so use them for timing and shape, not for colour.
- **Measuring:** `npm run measure:cells` (the per-cell timeline: ring fit, twinkles, accents) and `npm run measure:cellmap` (the still map), both in `scripts/`.
