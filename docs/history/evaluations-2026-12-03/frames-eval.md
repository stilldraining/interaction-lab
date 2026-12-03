# Evaluation: "capture every single frame" as item 1 of a piece thread

Independent, read-only check (2026-12-03). Nothing in the project was edited or committed. Probes ran in a scratch folder that has since been deleted.

## Verdict

**Yes, with three corrections.** Every frame, full size, lossless, on a steady clock is the right foundation for replicas, and it does no harm for remixes. It's cheap in time and costs a moderate amount of disk. But as worded, the proposal has a contradiction and two gaps:

1. **"Every frame" and "a steady rate" can't both be exact on X's uneven clips.** The rule has to be "steady at the clip's *real* rate", worked out from the frame timings. Today's tool defaults to 54 fps, and on the toast clip that throws away 11% of the real frames.
2. **The frames are for the measuring scripts, not for the thread to look through.** A thread can look at a few hundred images at most. It looks at sheets and crops made *from* the frames.
3. **Do item 2 (which pieces?) before item 1.** Otherwise a multi-video post gets every video extracted, even the ones the user doesn't want.

`--complete`'s `states/` and `transitions/` should be **dropped** and replaced by the frames. `overview.png` and MOTION.md's rough timeline stay as the map.

## What I measured (real clips in `reference/`)

### Frame timing: is the clip really steady?
I hashed every decoded frame and read its timestamp.

| Clip | Size | Length | Decoded frames | Gaps between frames | Real rate |
|---|---|---|---|---|---|
| Toast stack (a1x45h) | 1200×920 | 25.1 s | 1363 | 16.7 ms ×1137, 25 ms ×153, 8.3 ms ×52, a few 33–50 ms | **60 fps with the recorder dropping and jittering frames.** "54 fps" is only the average |
| Butterfly (navedux) | 1080×1080 | 12.0 s | 720 | all 16.7 ms | 60, steady |
| Deployment deck (stoicdesignn) | 3272×2160 | 31.9 s | 1917 | all 16.7 ms | 60, steady |
| Ayushsoni | 2200×2200 | 10.8 s | 647 | all 16.7 ms | 60, steady |
| Orange lattice (dakshpixelup media-2) | 1080×1350 | 6.0 s | 180 | all 33.3 ms | **30**, steady |

None of these clips has a single byte-identical repeated frame in the source. The "toast clip duplicated most frames" in piece.md was a side effect of extracting without resampling: ffmpeg fills the 120 Hz timebase and wrote **3008** files for 1363 real frames.

### How many real frames survive each way of extracting (toast clip)
| Extraction | Files | Real frames kept (of 1363) | Repeated files |
|---|---|---|---|
| Today's default, `fps=54` | 1354 | **1215 (11% lost)** | 139 |
| `fps=60` (its real rate) | 1505 | **1331 (2.3% lost)** | 174 (where the recorder dropped a frame) |
| `fps=120` (its timebase) | 3009 | 1363 (none lost) | 1646 |
| No resampling (passthrough) | 1363 | 1363 | 0, but no steady clock: timing must come from timestamps |

On the 30 fps clip, the 54 default would write 324 files for 180 real frames (144 padding repeats). **The 54 is the toast stack's number, hard-coded as everyone's default.**

"Count duplicate frames to find the real rate" (piece.md step 2) is a weak test. Near-duplicate detection (mpdecimate) flags 484 toast frames and 977 deck frames, but almost all of those are just still stretches. Read the timestamps instead: the most common gap is the real rate. Check for repeats only in stretches where something is moving.

### Cost: native size, every frame, PNG
Extraction is fast: the whole toast clip in **1.7 s**, the whole 4K deck in **10.6 s**. Disk is the cost.

| Clip | Frames at real rate | PNG, whole clip, native | How I got it |
|---|---|---|---|
| Toast stack (dark UI) | 1505 | **103 MB** | measured, whole clip |
| Butterfly (pixel art) | 720 | ~380–415 MB | existing `f60/` is 380 MB; 2 s sample is 0.58 MB a frame |
| Green terrain (dot field, 1080×1350) | 360 | ~590 MB | existing `frames60/` is 592 MB (1.6 MB a frame) |
| Deployment deck (3272×2160) | 1917 | **896 MB** | measured, whole clip |
| Ayushsoni (2200×2200) | 647 | ~1.5 GB | 2 s sample, 2.3 MB a frame |
| Gruffwashere (57 s, 1080×1350) | ~3450 | **~3.7 GB** | 2 s sample, 1.1 MB a frame; the worst case on disk |

So that's **0.1 to 4 GB per clip**. The C: drive has 106 GB free, and `reference/` is 3.9 GB today. Several pieces at once is fine. Dozens left in place is not, so the user's "delete the frames after approval" matters. It's safe, because the frames can be remade exactly from `source/` in seconds.

**PNG vs JPG:** JPG (quality 2) is 3–4× smaller, but it compresses the picture a second time. Against the PNGs, it shifted channel values by up to 34–58 levels at edges. On the butterfly, 6.5% of values were off by more than 3 levels. Lesson 6 says details sit only 1–7 levels above the background, and lesson 9 warns about colour smearing, so **PNG is the right format for the master copy**. Small savings if wanted: PNG's `-pred mixed` cut 17% on the butterfly. A lossless video (FFV1) cut 43%, but then the frames aren't separate files to browse, so it isn't worth it.

## Answers

### 1. Right foundation? Rate, size, format
- **Yes for replicas.** Every timing, edge, ring radius, cell timeline and side-by-side in the past builds came from full-rate frames. Every wrong number came from low-rate sheets, unresampled frames or scaled frames (analyse.md's corrections list). **For remixes** the same frames are needed to measure structure (sequence, timing, what drives what). One rule for both is simpler, and the remix thread just measures less.
- **Rate rule:** take the real rate from the timestamps (the most common gap between frames), round it to a normal rate (30, 50, 60), and resample to exactly that. That's 60 for the toast clip, not 54. Where the recorder dropped a frame, a repeat appears, and that's honest. Write how many real frames were kept and how many repeats were added. Cap the rate at 60 unless a clip really runs faster. Use 120 only if a piece's timing has to be finer than one frame.
- **Size: native, never scaled.** Zoomed 2–3× screen recordings are a gift: more pixels for each CSS pixel. "Count grids at full resolution" exists because scaled frames gave the wrong grids. Scaled copies (the deck thread's 1/3-size `s60/`, where 1 px = 1 CSS px) are made from the master when a step needs them. One trap: Screen Studio-style recordings can zoom and pan mid-clip, so work out the scale for each stretch, not once.
- **Format: PNG** (above).
- **How much a thread can look at:** an image costs roughly 1–1.6k tokens, and big frames are shrunk before the model sees them (a 3272 px or 2200 px frame loses detail). So nobody "looks at every frame". Scripts read all of them, and eyes see contact sheets of each moment plus 2–3× crops. That's already piece.md's method, and the frames make it reliable.

### 2. The whole clip, or ranges? Every video?
- **The whole clip.** It takes seconds, and lesson 2 says the misses were in the idle stretches (hover fan, drifting butterfly) that nobody would have picked as a range. Whole-clip numbering also gives every frame a fixed time (frame n = (n−1)/rate s), so notes like "f373–f391" mean the same thing in every later step. With today's per-window extraction, frame 1 is a different moment in every folder.
- **Every video belonging to the chosen pieces, not every video in the post.** A post can hold three different pieces (dakshpixelup), and the user may pick one. So the thread should **list the pieces and ask first (item 2), then extract**. Swap items 1 and 2. Images need nothing (they're already the material). X "GIFs" are MP4s and get the same treatment.

### 3. Does `npm run frames:ref` already do it?
**Partly.** It resamples correctly (the `fps=` filter, seeking before the input) and keeps native size and PNG. Changes needed:
- **Detect the real rate** instead of defaulting to 54. Also keep `--fps` to force a rate (add flags rather than change them, per scripts/README.md).
- **Allow the whole clip.** Today `--from` is required. With no `--from`/`--to`, do the whole clip.
- **Write a small record next to the frames:** source file, rate used, how it was found, native size, real frames kept and repeats added, and "frame n = (n−1)/rate s".
- **Fix sorting past 999 frames.** Files are `f%03d`, so `f1000.png` sorts between `f100` and `f101`. `cell-timeline`, `cell-map` and `ring-radius` sort file names as text and would read long clips out of order (the deck's `piece2/` already lists f999 last). The smallest safe fix is to sort by number in those three. `f%03d` itself is fine, since ffmpeg reads it as "at least 3 digits", so `pair-frames`' pattern keeps working.
- **`--complete`:** replace `states/` and `transitions/` with the frame extraction. No script reads either folder (only docs mention them). `transitions/` are 360 px sheets of at most 48 sampled frames, which is exactly the low-rate material the lessons warn about. `states/` can be absurd: gruffwashere's has 238 "states", and with `transitions/` that's 403 MB. `overview.png` and MOTION.md's timeline (already in the light download) are the rough map. This also clears up the stale "light / complete" wording in analyse.md and piece.md.
- `piece-frames` should take the same detected rate, so frame n on both sides is the same moment. Its default is 54 too.

### 4. Where they live and what they're called
- Inside the media folder, which is already out of git (`reference/x-*/` and `reference/local-*/` are ignored):
  `reference/<folder>/frames/media-1/f001.png …` plus `reference/<folder>/frames/media-1/frames.json` (the record above). Use `media-N` even for a one-video post, so every step can rely on one shape.
- Keep the clip's frames apart from the piece's captures and gate sheets. Today they're mixed together (`frames60/`, `f60/`, `r2/p60`, `r2/s60`, `gate-r2b…e`, `piece1/`). Suggest `reference/<folder>/work/round-N/` (or similar) for piece captures and gate sheets, so "delete after approval" is one folder, and so later steps (measuring, self-check, review-gate side-by-sides) always find the clip's frames at a fixed path.

### 5. What the user or the main thread may be getting wrong (ranked)
1. **"Every frame" and "steady rate" conflict on uneven clips.** Define the rule as "steady at the clip's real rate". Otherwise "every frame" will be read as either "no resampling" (timings come out 2.2× wrong, the toast bug) or "the default 54" (11% of frames silently lost).
2. **Expecting the thread to look at every frame.** It can't. The frames feed scripts. Eyes get sheets and crops. Consider a small `frames:sheet` command (a range of frames, crop, columns) so every thread makes the same full-rate sheets.
3. **The order of items 1 and 2.** Ask which pieces first, then extract only their videos.
4. **Deleting frames vs "never delete a reference folder".** The briefs' rule needs to become "never delete `source/`, `post.json` or `MOTION.md`". Frames and work folders can go, because they can be remade exactly.
5. **Sound is missing from "every frame".** 12 clips have an audio track. Gruffwashere's post says "sound on" and its track is loud (average −19 dB), while others are silent (−91 dB). Item 1 should at least note whether a clip has real sound, since a replica of an "interactive + sound" piece isn't 1:1 without it.
6. **Stale lines to fix when the documents are rewritten:** piece.md "the toast clip duplicated most frames" (it was the padding); analyse.md "only clips whose fps differs from tbr are affected" (true, but the fix it implies, resampling at the average rate, still loses frames); the 54 default described as "its own frame rate" in `ref-frames.mjs`'s header.

## Recommendations, ranked
1. **Adopt it:** item 1 = every frame of the chosen pieces' videos, whole clip, native size, PNG, resampled to the clip's real rate found from its timestamps, with a `frames.json` record.
2. **Swap items 1 and 2** (which pieces, then frames).
3. **Change `frames:ref`:** detect the rate, whole clip by default, write the record. Fix numeric sorting in the three measuring scripts. Give `piece-frames` the same rate.
4. **Change `--complete`:** drop `states/` and `transitions/`, extract frames instead. Keep `overview.png` and MOTION.md as the map.
5. **One fixed layout:** `frames/media-N/` for the clip, a separate work folder for piece captures and gates. After approval, delete both and keep `source/`.
6. **Note sound** in item 1 when a clip has a real audio track.
7. Optional: a `frames:sheet` helper for full-rate contact sheets, and `-pred mixed` for about 17% less disk.
