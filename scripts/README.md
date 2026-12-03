# scripts/

The lab's tools: getting a reference, measuring it, checking a piece against it, and exporting and recording pieces. Each script's header has its full usage; this page is the map. Written by Making as it retired (2026-12-03).

## The tools

| Script | npm command | What it does | Used by |
|---|---|---|---|
| `reference.mjs` | `npm run reference -- <post url or file> [--light]` · `npm run reference -- --complete --name <folder>` | Fetches an X post's media into `reference/x-<author>-<id>/`: `source/`, `states/`, `transitions/`, `overview.png`, `post.json`, `MOTION.md`. `--light` (documenting) skips `states/` and `transitions/` (about 5× smaller); `--complete` adds them to a light folder later without downloading again. It refuses a finished folder (one with `MOTION.md`) and carries on into a half-made one. Never delete one | analysing, documenting |
| `analyse.mjs` (+ `analyse-presets.mjs`, `analyse-calibration.html`) | `npm run analyse -- <video> --row <y>` | Tracks an element along one pixel row and fits each move as a spring and as eases, against known library presets. Validated on the calibration page | Lab Inbox, pieces |
| `edge-track.mjs` | `node scripts/edge-track.mjs <video> --row <y>` (or `--col <x>`) | An element's two edges along one line, frame by frame | analysing, pieces |
| `sample-colours.mjs` | `node scripts/sample-colours.mjs <video> <time> name:x:y …` | Average colour of small patches in one frame, as hex | analysing, pieces |
| `coverage.mjs` | `node scripts/coverage.mjs <video> [--fps 60] [--crop w:h:x:y] [--min 170] [--event 1.0]` | How much of each frame is lit (white-ish by default), frame by frame on resampled frames, plus a list of events with start, end and peak. For timing flashes, sweeps and bursts | analysing |
| `media-gif.mjs` | `npm run media:gif -- <video-or-gif> <out.gif> [--max-mb 10] [--secs 20]` | Not used for now (2026-12-03): documenting links the media folder in Notion instead of uploading. Turns a video (or a too-big GIF) into an animated GIF under the cap, from the first 20 s. Copied from the Video Grabber project (palette encode, then gifsicle lossy scaling, then lower fps). Browsing only: never measure from it | none for now |
| `ref-frames.mjs` | `npm run frames:ref -- <video> <dir> --from s --to s [--fps 54] [--crop w:h:x:y]` | The clip's frames, **always resampled to a steady rate** (X clips are often variable frame rate) | pieces |
| `piece-frames.mjs` | `npm run frames:piece -- <url or file> <dir> --frames n --fps 54 --viewport WxH --scale k --steps '<json>'` | The piece's frames in headless Edge on a frozen clock, stepped at the clip's rate. Steps: `at`, `move`, `click`, `down`, `up`, `wait`, `capture` | pieces, review gates |
| `pair-frames.mjs` | `npm run frames:pair -- <ref dir> <piece dir> <out.png> --start n --count 6 --crop w:h:x:y --width 250 [--no-diff]` | A sheet: the clip's frames over the piece's over their difference | pieces, review gates |
| `ring-radius.mjs` | `npm run measure:ring -- <dir> ox oy tx ty` | A ring's radius per frame, from its magenta peak (the toast stack's Done ring) | toast stack |
| `stack-edges.mjs` | `npm run measure:stack -- <dir> <first> <last> [step]` | Fits the top edge of every card in the toast stack per frame: the pile's spread and each sheet's tilt. Thresholds suit the toast stack's greys | toast stack |
| `canvas-frames.mjs` | `npm run frames:canvas -- <url or file> <dir> --frames n [--fps 60] [--t0 s] [--loop 6] [--viewport 540x901] [--scale 2] [--selector canvas]` | One element (a canvas by default) on a frozen clock, stepped to exact frame times from a chosen loop time, so a dot or pixel piece lines up with the clip cell for cell. Warns when the element sits on fractional CSS px (its frames would be shifted): pick a viewport that puts it on whole pixels. `--t0` one frame in (0.0167 at 60 fps) matches the clip, since captures show the last rAF | green dot terrain; any canvas piece |
| `cell-timeline.mjs` | `npm run measure:cells -- <frames dir> [--out t.bin] [--grid 80x100] [--pitch 13.5] [--first 6.25,6.25] [--origin x,y] [--event 60]` | Every grid cell's state (base, white or yellow) in every frame, then: permanent white and yellow cells, lit-cell events with their peaks, twinkle run lengths and tick frames, and with `--origin` a fit of onset against distance per event (a ring's speed and start) with the hold by radius. Run it on the clip and on the piece's frames to compare | green dot terrain; dot-grid pieces |
| `cell-map.mjs` | `npm run measure:cellmap -- <frames dir> --frames a-b,c-d [--step 2] [--out map.json] [--grid 80x100] [--pitch 13.5] [--first 6.25,6.25] [--tones D:95,M:150,L:215,W]` | A dot grid's still layout, sampled from quiet frames (each cell's median, so twinkles drop out): empty, or a large or small dot with a tone letter from its luma (yellow from red minus blue). Prints the count of each kind. The green dot terrain's `clip-map.ts` came from this | green dot terrain; dot-grid pieces |
| `butterfly-mask.mjs` | `npm run butterfly:mask -- <frame.png> [--y0 406.4] [--dy 9.45]` | The butterfly's wing mask, sampled from the clip's rest frame onto its cell grid; writes `components/tracked-butterfly/wing-mask.ts` | butterfly |
| `export-piece.mjs` | `node scripts/export-piece.mjs <piece>` | The export step: one self-contained page per piece in `showcase/export/<piece>/index.html`, from the project's own code, with the sheet underneath (from `components/<piece>/piece.json`). Runs the probe and deletes the page on a fail | every piece |
| `serve-export.mjs` | `node scripts/serve-export.mjs` | Serves `showcase/export/` on http://localhost:3021/<piece>/ | checking exports |
| `probe-gl.cjs` | `npm run probe:gl -- <url or file> [--angle d3d11\|vulkan\|gl] [--secs 45]` | The WebGL safety probe (below) | export step, review gates, anyone opening new WebGL |
| `record.mjs` | `npm run record -- <piece> [--url …]` | An MP4 of the piece for X (H.264, yuv420p), from a frozen-clock capture at 60 fps | the lab's output |

## How the export step works
- **Bundle:** esbuild bundles `app/<piece>/page.tsx` (or `entry` in `piece.json`), mounted with nuqs' testing adapter so URL state works without Next. It lists only the packages the piece's own files import, with their installed versions, for the sheet.
- **CSS:** Tailwind v4 compiles `app/globals.css` with `source(none)` plus an `@source` on exactly the bundled files, so each page carries only its own classes. CSS imported from JS is collected too.
- **Fonts:** fonts are inlined (Latin subset, only the families the piece uses); the layout's Inter comes along when the piece uses it.
- **Probe:** it runs `probe-gl.cjs` on the page and refuses the export (deleting the page) if it fails.
- **Can't handle yet:** files a piece fetches at runtime from `public/` (models, textures, video, audio, JSON) aren't copied. Heavy 3D is untried, and pages are capped at 16 MiB. The list is kept in `showcase/export/README.md`.

## The WebGL probe
Some shaders take minutes to compile on Windows' Direct3D 11, and that froze the whole Claude app three times on 2026-12-03 (Liquid Charts' glass). The probe opens a page in headless Chrome under a hard time limit and times every shader compile and link.
- **Pass:** every compile and link under 1 s, and the page never blocked for more than 2 s. A page with no WebGL passes.
- **Exit codes:** 0 pass, 3 fail, 2 time limit hit, 1 couldn't run.
- **Defaults:** Direct3D 11, the slow case. Set `PROBE_BROWSER=msedge` to use Edge.
- **When to run it:** before the browser pane or an artifact shows any WebGL it hasn't shown before. The export step and the review gate run it every time.

## Capture traps these scripts already handle
- **Whole-millisecond steps:** `piece-frames` steps its frozen clock in whole ms against a running total, because Playwright rounds `runFor(16.667)` up to 17 ms (every 60 fps capture ran ~2% fast until 2026-12-03). `PIECE_FROM_MOUNT=1` pauses the clock before the page loads, so frame n is a fixed time from mount.
- **Frozen clock:** `piece-frames` and `record` delete `Element.prototype.animate`. Otherwise Motion runs opacity and filter on the browser's own clock, and captures show swaps stuck mid-way.
- **Steady rate:** `frames:ref` always resamples (`fps=`). Counting the raw frames of a variable-rate clip padded the toast stack's timings to ~2.2×.
- **GPU:** `piece-frames` and `record` render on Direct3D 11 in headless Edge. For a heavy shader, set `RECORD_ANGLE=vulkan`, which adds `--use-angle=vulkan --enable-gpu --ignore-gpu-blocklist`.

## Changing a script safely
- **Keep flags and outputs stable.** Briefs, concept files and review-gate scripts cite them. Add a flag rather than changing one.
- **Test on an existing piece before committing:**
  - the export: `node scripts/export-piece.mjs task-toast-stack`, which has WebGL, fonts and an SVG filter;
  - the captures: `frames:piece` on it, then `frames:pair` against the clip's frames.
- **Paths:** resolve packages through the project (`createRequire` on `package.json`, or a plain `require` from `scripts/`), never by absolute path.
- **Lint:** `.cjs` scripts need the `no-require-imports` lint rule switched off in their first line (see `probe-gl.cjs`).
- **New tools:** a measuring script you'll reuse belongs here with an npm command, not in a scratch folder.
