# Independent check: frame tool, grab change, sheets tool (commit d231c56)

Read-only check, 2026-12-03. Nothing in the project was edited or committed. Notion was not touched. I ran the tools on the toast clip (a1x45h), the three dakshpixelup clips, and synthetic clips I made in the scratchpad: a local .MOV with sound, a 3-frame clip, a 6-minute clip with 10,800 frames, a rotated clip, a 60 fps MKV, and an images-only folder. Every frames/ and sheets/ folder I made has been deleted. `source/` was never touched.

One disclosure: to run the old `pair-frames.mjs` for comparison, I copied it into `scripts/` for a few seconds and then deleted it. `git status` is clean.

## Verdict

**Mostly right. Usable now for the normal case (an X screen recording, one video, a piece frame size that matches the clip). Fix items 1–6 before threads depend on it.** Every agreed decision is in the tools, and the core numbers check out exactly. The weak points are edge cases and one design gap: faint changes during "quiet" stretches, which is exactly where past pieces went wrong.

## What works (verified)

- **Real rate:** the toast clip comes out at **60** (most common gap 16.67 ms, 83% of gaps; average 54.35), with 1505 frames, 103.6 MB, in 2.3 s. The dakshpixelup clips come out at 60/30/30. frames.json's 174 computed repeats match the 174 frames whose PNG is byte-identical to the one before, exactly. So the emulation of ffmpeg's fps filter is right.
- **Whole clip, full size, PNG, 3-channel:** confirmed with 1200×920 frames.
- **Names sort past 999:** `f0001…f1505`. A 10,800-frame clip gets `f00001…f10800`. The measuring scripts sort by number. On a burnt-in timestamp test clip, frame f00124 shows 4.100 s and frame 123, so frame n = (n−1)/rate holds.
- **--from/--to** keep whole-clip numbering. `--from 6.2 --to 6.5` gives f0373–f0390, byte-identical to the same frames of a whole-clip run.
- **frames.json:** has the rate and how it was found, the gaps, repeats, skipped frames, numbering, size, and **sound**. The local .MOV was recorded as "audible, mean −21 dB". The silent track was recorded as "silent (track present…) −91 dB". A clip with no track was recorded as `track: false`.
- **Multi-video post:** refuses without `--media` and gives a clear message. `--media 2` and `--media all` both work. `--complete --media 2` works.
- **Images-only post:** clear message ("images need no frames").
- **Short clip (3 frames) and long clip (10,800 frames):** both work. The sheets for the long clip took 32 s (858 sheets, 118 batches).
- **Standard sheet set on the toast clip:** 85 sheets in 19.5 s: timeline, 4 overview pages (101 frames at 4 fps, 30 a page), 26 change maps, and 54 full-rate pages. 26 stretches were suggested (19 moving, 7 quiet). The largest image was 1600×1602. Labels were correct when I checked by eye: f0312 is 5.183 s, f0322 shows "rep" in red and is on the repeat list, and the timeline has shaded, numbered stretches, red repeat ticks, and second and frame ticks. Sheets are readable at 0.40×.
- **Close-ups:** whole-step zoom with no smoothing. The automatic boosted copy fired for a dark area (range < 30) and made the sheets behind the card visible. `--boost auto` is fixed for the whole view and saved in views.json.
- **Piece mode:** piece frame k maps to clip frame (piece-first + k − 1) correctly (f0312 ↔ piece f012). It uses the same crop and boost on both sides. Piece frames of a different size are scaled and a warning is printed.
- **No cap; batches keep a stretch's change map and sheets together** in the standard set. Close-ups are kept and re-listed when the standard set is re-run. `--resuggest` resets `confirmed` to false.
- **Old commands:**
  - The window form of `frames:ref` writes `f001…` numbered from --from, same as before.
  - `frames:pair` works with and without --crop, --width and --no-diff, on 3- and 4-digit folders.
  - `frames:piece --ref` picks up 60. A bad --ref warns and falls back to 54.
  - `measure:cells` and `measure:cellmap` give **identical output** on the new `frames/media-1` and on the old `frames60` folder (the timeline .bin file and the map JSON are byte-identical).
  - `measure:ring` and `measure:stack` read f0998–f1002 in order.

## Findings, ranked

### 1. Faint changes in "quiet" stretches can be missed (design gap; matters most)
- A quiet stretch gets only its change map, with the first, middle and last frames. There are no full-rate sheets.
- The change map hides any pixel that changed by 8 levels or less.
- The stretch detector ignores changes of 10 levels or less.
- The standard set never makes boosted copies. Only close-ups get them.

Lesson 6 says dark details sit 1–7 levels above the background, and the toast's hover fan and the butterfly's drift were missed in exactly these rest and hover stretches. So a faint hover response of dark layers can be invisible on every image a helper gets. Helper rule 5 ("brightened copies of dark areas included") isn't automated.

This is a gap in the design, not a bug I reproduced: the parts of the toast that I measured all showed up.

**Fix:**
- Make a boosted change map (or a lower floor, e.g. 3 levels) for every stretch.
- Make a boosted copy of any stretch whose area is dark (the same range-under-30 test the close-ups use).
- Consider full-rate sheets for quiet stretches that have pointer activity inside the piece's area. Those are the rest and hover stretches that get two helpers.

This is also my answer on the builder's "pointer-only motion labelled quiet": the label itself is fine. It's the missing faint-change view behind it that matters.

### 2. Rotated videos break (local phone files)
I tested a clip with a 90° display matrix:
- The PNGs come out 240×320, but frames.json says 320×240.
- `contentSteps` reads the buffer misaligned (207 "moving" frames out of 120).
- `frames:sheets` crashes with `extract_area: bad extract area`.

Camera and phone .MOV files often carry rotation, and the user wants local files to work. **Fix:** take width and height from the first written PNG, and scale the content check to the decoded size.

### 3. Re-running loses or mismatches work, silently
- `frames:ref <folder> --from a --to b` **deletes the whole clip's frames** and leaves only the range ("the folder is remade each run"). The README presents --from/--to as a normal option.
- After the frames are remade (a different --fps or range), `frames:sheets` reuses the old `stretches.json` as it is, **even when it was never confirmed**, along with the old views.json. Nothing checks that the rate or the frame count still match.

**Fix:**
- Make range runs go to the window form, or refuse them on a folder that already has the whole clip.
- Store the rate and frame count in stretches.json and views.json. Warn, or re-suggest, when they differ.

### 4. Small areas make unreadable sheets, and the boost label gets cut off
- A stretch or close-up with a narrow area gives tiles at 1:1. A 40 px area gave 40 px tiles with overlapping frame labels, both on the stretch pages and on the change map's first/middle/last strip.
- Header text is clipped when a page is narrow. A single-frame close-up was 252 px wide, and its detail line cut off **"boosted: (v − 17) × 16"**. That breaks the "fixed, labelled boost" requirement.
- This can happen automatically: a moving stretch is cropped to its change box, which can be as small as about 40 px.

**Fix:** a minimum tile width (about 130 px, enlarged in whole steps) and a minimum page width (about 700 px).

### 5. Edited stretch lists aren't checked
I removed one stretch, moved another's start, and stretched a third into its neighbour. The tool ran with no warning. Frames f0043–f0049 were then on no sheet at all, and two stretches overlapped. A `first` that isn't a real frame number gives NaN activity. Because "every sheet is looked at" is the rule, gaps should at least warn. **Fix:** check for gaps, overlaps, first ≤ last, existing frame numbers and unique ids.

### 6. Batch rules only partly met
- **Rule 1 overlap:** a stretch too big for one batch is split evenly with **no one-page overlap**. Also, the automatic 2 s split cuts one long movement into adjacent stretches, and greedy packing can put those in different batches. So a movement can be divided between helpers unless the thread merges the stretches.
- **Rule 2 (each helper gets the whole-clip view):** only batch 1 contains the timeline and overview. The thread has to add them to each brief. It would be better if sheets.json listed a "context" set for every batch.
- **Piece mode** groups by view, not by stretch, so `s08-change` and the `s08` pages landed in different batches.

### 7. Piece-mode pages can exceed 2000 px
In pair mode, a close-up whose band (clip + piece + difference) is taller than the page is forced to one band, which made 912×2212 pages. The fix is to shrink the tiles, or drop to two rows, when one band won't fit.

### 8. frames:pair regression
Without `--crop`, piece frames of a different size than the clip now crash (`bad extract area`). The old ffmpeg version scaled each side to `--width` and worked; I confirmed this by running it. **Fix:** pass `frameSize` (the clip's size) in the wrapper, as piece mode does.

### 9. Mixed rate defaults on the old commands
The window form of `frames:ref` now uses the detected rate (60 on toast), while `frames:piece` still defaults to 54 without `--ref` or `--fps`. A thread that follows piece.md's current commands without `--fps` gets clocks that don't match, with no warning. **Fix:** have `frames:piece` warn (or refuse) when neither is given, or have the old briefs' commands include `--ref`.

### 10. Rate detection on millisecond timestamps
A 60 fps MKV (gaps of 16 and 17 ms, the same for WebM) was detected as **59.94**, because the most common bucket is 17.0 ms and 58.8 fps snaps to the nearer 59.94. Over a 25 s clip that's about 1.5 frames of drift: one slipped frame and repeat, plus labels 25 ms off. Real GIFs with alternating 3/4 cs delays would come out as 33 or 25 fps. X's MP4s aren't affected. **Fix:** average the gaps within about ±1.5 ms of the most common one before snapping, and prefer 60 over 59.94 when it's within the tolerance.

### 11. stack-edges' own 54 default (flagged by the builder)
Frame numbers are right, but the printed times use 54. Frame 1000 prints 18.500 s, while the true time at 60 fps is 16.65 s. That's 10% off for anyone who reads the time column on new frames. It's a one-line fix: read `readRecord(dir)?.rate` as the default.

### 12. The "content steps" note gives false all-clears under compression
A 15 fps animation inside a 30 fps file reported "changes on every recorded frame" (ratio 1.21). The duplicate frames differ by compression noise (up to 7–35 levels in a few hundred pixels), and the test only counts exactly-zero change. This is extra information, not an agreed requirement. Either use a relative threshold or say in the note that it may be a false negative.

### 13. The window-form record is one frame off on the toast clip
frames.json says "frame n is 6.2 + (n−1)/60 s", but window f001 equals clip f0374 (6.217 s). This is the old seek-then-resample behaviour, unchanged, but it's now written into a record as if exact. Low.

### 14. Smaller things
- `--complete` on an images-only post exits 1. "Nothing to do" with exit 0 would be kinder to any automation.
- An area outside the frame gives the raw sharp error.
- `analyse()` holds every frame in memory, in grey at 320 px. That was fine for 57 s (the builder measured it) but will grow for multi-minute clips.
- Piece mode doesn't say when a view is only partly covered by the piece's frames.
- Most of the change maps on the toast are very dark, because the first frame is dimmed to 30% under a dark UI. They're readable, but only just.
- The console prints `f1–f1505` without padding (cosmetic).

### 15. Builder's other flags
- **`--light` is now a no-op:** harmless. Old commands keep working.
- **Briefs are stale** (expected, since NOTES holds the rewrite until every step is agreed):
  - analyse.md and piece.md still describe `states/` and `transitions/`, and say `--complete` "adds" them.
  - analyse.md's "it's light if there's no states/" test is now always true. Its `--complete` on a multi-video post will exit asking for `--media`.
  - piece.md's "the toast clip duplicated most frames" and the `[--fps 54]` lines are out of date.

  Put these in the rewrite list.

## Recommended order
Before threads rely on it, fix 2, 3, 4, 7, 8 and 11. Each is small and local. Item 1 (faint-change view in the standard set) and 5–6 (validation, overlap, context per batch) need a decision more than code. 9, 10, 12 and 13 can wait.
