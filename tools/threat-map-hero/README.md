# tools/threat-map-hero

The threat map hero's field is the clip's own cell video. These tools read it from the frames and pack it for the piece.

Run from the main folder (the frames live there). `<T>` is this folder; `<S>` is any scratch folder.

1. **Frames:** `npm run reference -- --complete --name x-dakshpixelup-2127364588459200705 --media all` (30 fps, 240 frames a clip).
2. **Glyph templates:** `npm run frames:piece -- <T>/templates.html <S>/tpl11 --frames 1 --fps 30 --viewport 1500x120 --scale 1` (Geist Mono 400, 11 px, each glyph centred in a 30 px slot).
3. **Transcribe** each clip: `node <T>/transcribe.mjs reference/x-dakshpixelup-2127364588459200705/frames/media-<N> <S>/tpl11/f001.png <S>/tx-m<N>.json` (about a minute a clip). For every cell (83 × 62, centres at 2 + 13i, 2 + 13j) of every frame:
   - the background: the middle of 16 samples from the cell's four corners;
   - a bead: a ring at r 3.5–4.8 px is bright all round (20th percentile 30+ levels over the background); its colour is the ring samples between the 30th and 80th percentile of brightness (the dark centre mark and the rim's compression ringing are skipped);
   - otherwise a glyph: the top six template matches (normalised correlation over 11 × 11 px) and the brightest pixel's colour.
4. **Encode** each clip: `node <T>/encode.mjs <S>/tx-m<N>.json <violet|orange|grey>`, run from the worktree or the main folder's piece copy. It keeps only the glyphs the field uses, fills the code from its known text where the code character is a good match, blanks the cells under the wordmark and status boxes and under each tag while it shows, builds three palettes (cells, glyphs, beads) and writes `components/threat-map-hero/data/<colourway>.ts` (deflated, base64; about 1.8–2.2 MB each).
5. `cell-features.mjs` is the first-pass feature reader used to settle the bead and background tests.

## Filming the piece
The poster is `#poster`, 540 × 675 CSS px at device pixel ratio 2, so the clip's pixels map 1:1. Its clock is the page's own time, so `frames:canvas` lines it up with the clip frame for frame:

```
npm run queue -- --here node scripts/canvas-frames.mjs "file:///<page>?colourway=<violet|orange|grey>" <dir> --frames 240 --fps 30 --t0 0.0333 --loop 8 --viewport 700x800 --scale 2 --selector "#poster"
```

`?colourway=` is read from the page's own address once on mount, so it works on the exported page too. Then `npm run frames:sheets -- x-dakshpixelup-2127364588459200705 --media <N> --piece <dir>`.

## Measured while building
- Grid: 13.00 px both ways (comb fit over all three clips). The field is drawn with cell centres at 13j (2 px above where it's read) because cross-correlation with the clip is best there.
- Glyphs: Geist Mono 11 px (template correlation 0.843; 10.5 px 0.804, 12 px 0.819). The clip's dots are 3 px crosses, 1.5 px above the cell centre.
- Panel paper: mean 18.1, pixel sd 4.0; block-mean sd 3.4 / 2.7 / 2.25 / 2.0 / 1.66 / 0.92 at 2 / 4 / 8 / 16 / 32 / 64 px.
- Boxes: inside ≈ 0.25 × field + 17. Rules: +27 levels over the panel, pale over orange, so white at ~11.5%.
- Tags: width ≈ 26.8 + 6.83 × characters; top-left at the event centre + (24, 25); fills and inks sampled per tag.
