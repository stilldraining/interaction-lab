# Independent re-check: frame and sheet tools after the fixes (commit 9a355c8)

Read-only re-check, 2026-12-03. Nothing in the project was edited or committed. Notion was not touched, nothing was downloaded, and no sessions were messaged.

I ran the tools on:
- the toast clip (a1x45h);
- the three dakshpixelup clips;
- the fixer's test clips, copied into `scratchpad/tools-recheck/`: the rotated clip, the dark clip, the 60 fps MKV, the images-only post, and the piece frames (720×552);
- clips I made myself: a −90° rotated clip, a VP9 WebM, a true 59.94 fps MKV, and a 30 fps MKV.

Every frames/ and sheets/ folder I made under reference/ has been deleted. `source/` was never touched (its timestamps are still 2026-12-01). `git status` is clean. All other outputs are in `scratchpad/tools-recheck/`.

## Verdict

**Ready to use.** Every ranked finding from the first check is fixed, and I confirmed each fix by running the tools (details below). Nothing I checked has regressed. One small new bug turned up, along with two leftovers that don't block anything:

1. **(New, small)** When a long move continues into the next batch, the one-page overlap is the earlier stretch's *boosted* page, not its last full-rate page. For example, batch 5 starts with `s06-boost-p01` instead of `s06-p04`. The cause is that boosted pages also have `kind: "stretch"` in sheets.json, and `lastPage()` in `batchSheets` picks the last sheet of that kind. The helper still gets some context: the whole earlier move, brightened, at about 15 fps. But it isn't the full-rate tail the rule asks for. The fix is one line: exclude `view` ending in `-boost` in `lastPage`.
2. **(Design note)** On the toast, the every-frame sheets for quiet hover stretches show the overview's whole 896×686 area at **0.29×**, 6 tiles across, even on a 16-frame page with plenty of empty height (s17-p01 is 1578×712). They show *that* something changes, but a faint change a few pixels wide isn't readable at that size. The brightened change map (about 0.66×) is what actually finds faint changes. The thread still needs a close-up to read them. Bigger tiles when a page has spare room would help, but this is optional.
3. **(Old item 13, not in scope of this fix)** The window-form record is still one frame off. It says frame n is at "6.2 + (n−1)/60 s", but window f001 is byte-identical to clip f0374 (6.217 s), not f0373.

## Original findings, re-verified

| # | Finding | Status | What I saw |
|---|---|---|---|
| 2 | Rotated videos | **Fixed** | A 90° clip gives 240×320 PNGs, and frames.json says 240×320 with a note on the rotation. A −90° clip also works: it comes out turned the other way, the same as ffmpeg/players turn it, and is pixel-identical to the coded frame rotated by sharp. The content check is sane (114 moving frames of 120). The sheets run without errors (12 sheets). An old frames.json with the sizes swapped gets a note, and the frames' real size is used. |
| 3 | Re-running loses work | **Fixed** | `frames:ref <folder> --from 6.2 --to 6.5` on a whole-clip folder exits 1 and changes nothing (f0001 md5 unchanged, 1505 frames kept). It names the window form and `--replace` as the alternatives. `--replace` works and gives f0373–f0390 with clip numbering. Every replacement says what the folder held before. After the frames are remade at `--fps 30`: `--closeup` and `--piece` refuse with a clear "rate 60 → 30" message; a confirmed stretches.json stops the run (exit 1); `--resuggest` keeps the old list in `stretches.previous.json`; the 7 old close-ups are dropped, listed in `views.previous.json`, and their sheets deleted. No stale PNGs are left (81 on disk, all 81 listed). An unconfirmed list after a range or whole-clip swap is re-suggested, with a message. |
| 4 | Small areas and cut-off headers | **Fixed** | A 40×40 close-up becomes ×4 ("raised from ×3 so tiles are at least 130 px wide"), with separate labels. A stretch given a 40×40 area in stretches.json gives ×4 tiles on a 1002 px page. A single-frame close-up page is 700 px wide, and its header "boosted: (v − 13) × 16 · 60 fps" is shown whole. All 116 toast sheets are between 700 and 1600 px wide and at most 1602 px tall. Exception: a tall, narrow area (72×320 on the rotated clip) stays ×1 so that 4 rows fit. Its labels are still clear. |
| 7 | Piece pages over 2000 px | **Fixed** | Tall close-ups (300×700 at ×2, and a 1200×920 full-frame close-up at ×3) in pair mode give pages of at most 1960 px. The tall one says "shrunk to 0.88× to fit", and the full-frame one goes to one frame per page. The largest piece-mode page is 1578×1870. |
| 8 | frames:pair without --crop | **Fixed** | 1200×920 clip frames (4-digit names) against 720×552 piece frames (3-digit names): it works without `--crop` (piece scaled, difference correct), with `--crop`, and with `--no-diff`. It also works on the old 3-digit `ref3` folder. |
| 11 | stack-edges times | **Fixed** | f1000 prints 16.650 s (60 fps from frames.json). `--fps 30` gives 33.300. A folder without frames.json prints a note and uses 54. |
| 1 | Faint changes in quiet stretches | **Fixed (as designed)** | Every change map now has a brightened map beside it (2×2 blocks, from 2 levels). On the dark test clip, a dark layer shifting by a few levels shows as a clear red bar on the brightened side and nothing on the normal side. Dark stretches get boosted first/middle/last copies and boosted pages (24 of 26 toast stretches). Quiet stretches where the pointer or a faint change touches the piece's area get every-frame pages (5 of 7 on the toast). See design note 2 above on their scale. |
| 5 | Stretch-list validation | **Fixed** | These stop the run with a clear message and exit 1: first after last, `last 9999`, `first: "abc"`, a repeated id, an area outside the frame. Gaps (at the start, between stretches, at the end) and overlaps are printed and saved under `checks`. Edits made without setting confirmed are kept in `stretches.previous.json`, with a note. |
| 6 | Batches: overlap and context | **Fixed, one bug** | Every batch has `context` (the timeline plus all overview pages). A stretch too big for one batch is split with a one-page overlap (dark s03: batch 3 starts with s03-p07). Stretches the tool split from one long move carry `continues` and get an overlap, but see new bug 1 above. |
| 6 | Piece-mode batching | **Fixed** | s07-change, s07 and s07-boost are in one batch. s08 is split across two batches with s08-p04 as the overlap. Each batch has the overview as context. The run also says when a view is only partly covered ("only 12 of its 49 frames"). |
| 9 | frames:piece rate warning | **Fixed** | Without `--ref` or `--fps` it prints a note about the 54 fps default. With `--ref` it steps at 60. |
| 14 | `--complete` on an images-only post | **Fixed** | Prints "nothing to do" and exits 0. (Calling `frames:ref` directly on it still exits 1 with a clear message. That's reasonable.) |
| 10 | 59.94 → 60 | **Fixed** | MKV with 16/17 ms gaps → 60. VP9 WebM → 60. A real 60000/1001 MKV still comes out at 59.94, and a 30 fps MKV at 30. The toast MP4 is still 60, and the dakshpixelup clips are 60/30/30. |
| 12 | Content-steps note | **Addressed** | The note now says compression noise can hide a slower content rate. |
| 14 | Area outside the frame | **Fixed** | Plain message, exit 1. |

## No regressions

- **Toast standard set:** 1505 frames at 60 fps (1331 real, 174 repeats), 104 MB, 2.4 s. The sheets are 116 (timeline, 4 overview pages, 26 change maps, 60 full-rate pages, 25 boosted), with 26 stretches and 20 batches, in 33–42 s. The README says 27 s, which is slightly optimistic on this machine. I checked these by eye: the timeline (shaded, numbered stretches; red repeat ticks; second and frame ticks), s03-change, s17-change, s17-p01, s19-boost-p01 (with "rep" in red on f1103/f1128), tiny-p01, single-p01, and the piece pages tall-p01 and pair-nocrop. All are labelled and readable.
- **Measuring scripts:** on dakshpixelup, `measure:cells` gives a byte-identical timeline .bin on `frames/media-1` and on the old `frames60`, with identical text. `measure:cellmap` gives byte-identical map JSON (same counts) on both. `measure:ring` reads f0998–f1002 in number order.
- **Close-ups** are kept when the standard set is re-run with the same frames.
- **Old `frames:ref` window form:** writes f001…, numbered from `--from`, with `numbering: "window"` and `windowStart 6.2`. `--crop` and `--fps 54` still work (400×300 at 54 fps).
- **frames:pair legacy** works as described above.

## Bottom line

The tools can be relied on now. Fix the one-line overlap bug (boosted page chosen instead of the last full-rate page) when convenient. Bigger tiles for short quiet every-frame pages would be a nice extra. Item 13 (window-form record one frame off) is still open from before.
