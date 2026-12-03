# Evaluation: one tool for sheets and close-ups of the reference

Independent, read-only check (2026-12-03). Nothing in the project was edited or committed. Probes ran on the toast clip (a1x45h, 1200×920, 25.1 s, extracted at its real 60 fps: 1505 frames, 103 MB, 1.7 s) in a scratch folder that has since been deleted.

## Verdict

**Right tool, wrong-sized rule. Build it, with five changes.**

1. **Sheets and close-ups from the captured frames are the right thing to look at,** and one tool for both is right. The labels and layout work: I made a 24-frame labelled sheet (1540×696) and every frame number, time and frame-to-frame change was readable.
2. **"A full-rate sheet of every movement and every quiet stretch" is too much as worded.** On a screen recording the pointer is almost always moving, so "every movement" is most of the clip. On the toast clip that's about 1,500 frames = **about 60 sheets** (about 90k tokens of images); the 57 s gruffwashere clip would be about 140. It needs a cheaper way to cover quiet stretches (a **change map**, below) and a cap.
3. **The tool should propose the stretches and the thread should confirm them,** not either alone. Automatic detection from frame differences is a good map but a bad judge (measured below).
4. **Merge it with `pair-frames`:** the same views (stretch, area, zoom, boost) must be re-run on the piece's frames in the checking step. Save each view so checking reuses it exactly.
5. **Size limits are real:** images over about 2000 px on the long edge are shrunk before the model sees them. 11 of the 40 existing `overview.png` files are taller than that; gruffwashere's is 1460×11852 and would be seen with tiles about 40 px wide.

## What I measured

### Frame differences: a map, not a judge
Per-frame change (frame against the one before, at 300 px wide, a pixel counts if it changed by more than 3 levels), in 0.1 s buckets:

```
  0.0s -=-=#==-:.#########===-..######=-=####=-===.-#####
  5.0s =--#=###=:######=-=####=-=#==-=#=-=#==.==#====#==-
 10.0s ==-..#####=..#####=#####=-..#####=-.-#####-====-==
 15.0s -.#####==-=####=-..######====###=----..######=-==#
 20.0s ##==--=-######--===-:-====.-=#=..==#=....==#==....
```
(`.` nothing changed, `#` over 1000 pixels changed.)

- **Almost nothing is quiet.** Only 400 of 1505 frames have zero change, in short runs. The grab tool's old segmenter (the same idea) split this clip into 53 "states" and 52 "transitions", which is why Main dropped it from the grab.
- **The pointer dominates.** Cropping to the card didn't make quiet stretches appear (378 zero frames); the pointer moves over it.
- **Slow moves hide from frame-to-frame differences.** Each frame changes little, so a threshold misses them. A comparison over the whole stretch (the change map) catches them.
- **Video compression looks like movement.** In the clip's stillest half-second (frames 1477–1505) the change map still showed 1289 pixels flickering along every edge. I tracked the card's bottom edge: it really moved 4.7 px from frame 1457 to 1477, then held within 0.07 px. So the flicker after 1477 is compression, not motion. A tool can't tell those apart reliably; the thread has to look.

### The change map: the cheap way to cover a "quiet" stretch
One image per stretch, showing for every pixel how much it changed anywhere in the stretch (brightest = changed most). On frames 1360–1505 it showed at a glance the card outline shifting, the sheets behind moving, the text edges, and the pointer's whole path as a trail of arrows. One image instead of six sheets, and it answers "did anything move here, and where?", which is exactly lesson 2 ("Watch with the pointer on": the hover fan and the drifting butterfly). It also gives the area to crop for the close-ups (the bounding box of what changed).

### What the model can see
- **Long edge about 2000 px.** A 1468×2064 sheet was shown to me at 1422×2000; a 1540×696 one was not shrunk. Keep every image under about 1600 px wide and 2000 px tall.
- **Tiles about 240–260 px wide** at 6 across: labels and changes readable, small text half-readable. 24 frames (6×4) is a comfortable sheet; 60 frames (6×10) was still readable but near the limit.
- **Full frames are mostly empty background** in a zoomed screen recording, so sheets should be cropped to the piece (or to what moved), or the detail is lost.
- **Labels go in a strip under each tile,** never over the picture. Frame number from the whole-clip numbering and time = (n−1)/rate, both from the frames' record.

### Boost for dark details
- The sheets behind the toast card, at 3× with nearest-neighbour enlargement: **plain, nothing visible at all; boosted (subtract the background level 14, multiply by 8), the sheet edges are clear.** Lesson 6 is real.
- Boosting also shows the video's 8×8 compression blocks and purple colour blocks. That's honest (nearest-neighbour keeps pixels as they are), but the sheet must say "boosted" and how, or a reader mistakes blocks for design.
- **The boost must be fixed for the whole view,** set once from the reference stretch (background level and a gain, e.g. from the 1st and 99th percentile of the area), and stated in the label. Never automatic per frame (that makes fades and flicker look different) and never different for the reference and the piece (or the comparison is meaningless). The toast thread's `lutrgb=(val-10)*5` was the same idea, by hand.

## Answers

### 1. Right tool and rule for 1:1? What's missing
Right tool. The rule needs reshaping. Missing:
- **A proposal of stretches, with an activity ruler.** The tool reads every frame and writes a ruler image (one strip across the clip: change per frame, second ticks, proposed stretches shaded and numbered) and a list of stretches (frames, times, how much moved, where). Threshold-based, so it errs towards splitting; the thread can merge or split by frame numbers.
- **Change maps** for every stretch, and especially for quiet ones (above).
- **Repeated frames marked.** Where the recorder dropped a frame, resampling repeats one (174 on the toast clip). Label them ("rep") from the frames' record, so a thread doesn't read a recorder hiccup as a hold.
- **Paging.** Any sheet over about 30 frames, or over the size limit, splits into numbered pages instead of one tall image.
- **The same scale as the piece's captures.** Piece captures are already made in the clip's pixels (viewport × scale), so crop coordinates in clip pixels work on both sides. Keep all coordinates in full-size clip pixels.
- **Saved views** (name, frames, crop, zoom, boost) so checking can re-run them on the piece.
- **Loops.** For generative pieces that move all the time (butterfly, terrain), a full-rate sheet of one loop is enough; the tool could find the loop length by comparing frames with the first. Nice to have.
- **Close-ups:** nearest-neighbour at whole-number zoom (2× or 3×), so pixel edges and grids stay countable (the "count grids at full resolution" lesson).

### 2. One tool or merged? Name, outputs, where
- **One tool with the pairing built in.** Make `frames:sheet` (new): a sheet, a close-up, a change map, the ruler; `--piece <dir>` adds the piece's frames and the difference under each view, which is what `frames:pair` does. Keep `npm run frames:pair` working with its current flags (scripts/README.md says keep flags stable), either untouched or calling the new tool. Keep it separate from the frame-capture tool: capture runs once, sheets are made many times.
- **Where:** next to the frames, in the media folder (already out of git): `reference/<folder>/frames/media-N/` for the frames and `frames.json`; `reference/<folder>/sheets/media-N/` for sheets, change maps, the ruler, `stretches.json` and `views.json`. The piece's own captures and the checking sheets go in the separate work folder the frames evaluation suggested. Sheets are deleted with the frames after approval (they can be remade), except `views.json` and `stretches.json`, which are tiny and record what was looked at. Reference sheets stay out of anything published, as now.

### 3. Thread decides, or a standard set?
**A standard set, made automatically, then the thread adds.** Leaving it to the thread is how the hover fan and the butterfly drift were missed. The standard set:
1. The ruler and the stretch list.
2. A paged overview of the whole clip (about 4–5 fps, cropped to the piece).
3. A change map for every stretch.
4. A full-rate sheet of every stretch where something besides the pointer moved, cropped to what moved, paged; for a quiet stretch, only its first, middle and last frames.

Then the thread adds close-ups and boosted copies where it needs them (text, edges, dark areas), and must look at every change map. A cap protects the cost: if the standard set would pass about 40 sheets, the tool says so and the thread picks the stretches, writing down which it skipped and why.

### 4. What's wrong in the proposal
1. **"Every movement and every quiet stretch at full rate" is most of the clip** on a screen recording (about 60 sheets for toast, about 140 for gruffwashere). Use change maps for quiet stretches and a cap.
2. **Nothing says how stretches are found.** Frame differences alone over-split (53 states on toast), miss slow settles, and count compression flicker. The tool proposes, the thread confirms.
3. **"A sheet of the whole clip" can't be one image.** Over about 2000 px it's shrunk; 11 of 40 existing overviews already are. Page it. (Documenting's `overview.png` has the same problem; worth paging there too.)
4. **The boost isn't defined.** It has to be fixed per view, stated in the label, and identical for reference and piece.
5. **No link to checking.** Without saved views, the checking step redoes the crops by hand and they won't match.
6. **"Optionally" boosted** should be "always for dark areas": make a boosted copy automatically whenever the area's brightness range is small (say under 30 levels).

## Ranked recommendations
1. **Build one `frames:sheet` tool** for sheets, close-ups, change maps and the ruler, with full-size clip coordinates, labels under each tile (frame, time, "rep"), pages under about 1600×2000 px and about 24–30 frames a page.
2. **Change the rule to a standard set made automatically** (ruler, paged overview, a change map per stretch, full-rate sheets of every stretch where something moved, cropped to it), then the thread adds close-ups. Cap with a warning about 40 sheets.
3. **Stretches proposed by the tool and confirmed by the thread,** from frame differences plus change against the stretch's start, with the list saved.
4. **Save every view** and give the tool a `--piece` mode, so checking reuses them; keep `frames:pair` working.
5. **Define the boost:** background level and gain fixed per view, stated on the sheet, the same for both sides; nearest-neighbour 2–3× for close-ups; automatic boosted copy for dark areas.
6. **Keep sheets beside the frames in the media folder, out of git,** deleted with them after approval except the two small JSON files.
7. Later: page documenting's `overview.png`; loop finding for generative pieces.

---

# Follow-up: no cap; helpers look at every sheet in batches (2026-12-03)

The user's change: no cap on sheets. The thread hands the sheets out in batches to helper subagents. Each helper looks at its batch and writes down what it sees (what changes, when, where). The thread reads all the notes and looks at sheets itself only where something matters.

## Verdict
**Sound, and better than my cap.** Nothing gets skipped, and the thread's own room stays free for deciding. But helpers see only their slice, with no wider picture, and short notes hide gaps. It needs the seven rules below, most of all: **cut batches at stretch boundaries, use one fixed note format with "nothing changed" written out, and the thread still looks at the ruler, overview and every change map itself.**

## Cost and time on the 57 s clip (estimate, not measured)
About 3,450 frames at 60 fps, so about 145 full-rate sheets of 24, plus overview pages and change maps: about 160 images. At about 1.5–2k tokens an image, that's **about 250–320k image tokens in total**, spread across helpers. At 10–15 sheets a helper, that's about 12–15 helpers. Run in parallel, that's minutes, not hours. A helper holding 15 images (about 30k tokens) has plenty of room to look closely. The thread itself reads only notes (about 1–2k words each) plus the map images. That's affordable for a lab that makes one piece at a time. It's the biggest single cost in a piece, so don't re-run it casually.

## What could go wrong
1. **Slow or spread-out things fall between helpers.** A drift, settle or fade over 3 s spans several sheets. Split across two helpers, each sees "almost nothing". The same goes for a random effect that needs many instances (lesson 5: the toast tilt took about 35 samples), which no single batch holds.
2. **A movement cut in half at a batch boundary.** Its start goes to one helper and its end to another, so neither sees the whole shape or gets the timing right.
3. **Same thing, different names.** "Back sheet", "second card" and "ghost layer" for one element make the notes impossible to merge, and a contradiction looks like agreement.
4. **"Nothing to report" is ambiguous.** A short note can't tell "looked and nothing changed" apart from "didn't look closely".
5. **By-eye numbers.** Helpers will write "moves about 10 px" or "fades in about 200 ms". Lesson 7: by-eye speeds were wrong (13 px a frame "seen", 6.8 measured).
6. **Steered helpers.** If the brief says what to expect ("the stack fans on hover"), helpers confirm it and miss the rest. That's the same risk the blind tables guard against.
7. **Dark and tiny details.** On a plain sheet these are invisible to a helper just as to the thread (lesson 6). A helper won't ask for a boosted copy it doesn't know it needs.
8. **The thread's trust.** If the thread never checks a helper, one careless helper quietly loses a whole stretch.

## Rules to add
1. **Batch by stretch, never across one.** A helper gets whole stretches. A stretch too long for one helper is split with a one-page overlap (the next helper starts with the previous one's last page), and both get that stretch's change map.
2. **Every helper gets the map too:** the ruler, the paged overview, the change maps of its own stretches, and the shared element list (below). So it knows where its slice sits and what is moving elsewhere.
3. **One element list, written first by the thread** from the resting frame and the overview: each element with a name and its area in clip pixels. Helpers use those names. Anything not on the list is added as **NEW**, with its area.
4. **A fixed note format.** One row per change: frames (start to end, from the labels), element (list name), area (clip pixels), what happens, "seen" or "measured". Plus, for **every sheet**, one line that says either what changed or "looked: nothing changed except the pointer". Plus a "not sure" list (things too faint, too small or too fast to be sure of, with frames), and requests for close-ups or boosted copies. No numbers for speed, size or timing beyond frame numbers, unless measured with a script.
5. **A neutral brief:** the same fixed prompt for every helper, no hints from the analysis or the post's text, and boosted copies of dark areas included in the batch automatically (from the earlier recommendation: a boosted copy whenever an area's brightness range is small).
6. **The thread still looks at the ruler, the overview pages and every change map itself.** They're few (one change map a stretch) and they're the only place where slow, spread-out and cross-batch things show. It then looks at the sheets behind every "not sure", every NEW element, every disagreement at a batch overlap, and anything a change map shows that no note mentions.
7. **A spot check per helper:** the thread opens one sheet from each helper's batch, picked by the thread, not the helper, and compares it with that helper's notes. A miss means that batch goes to a fresh helper. For rest and hover stretches (where every past miss was), use two helpers on the same batch and compare their notes.

Random effects (lesson 5) aren't a sheet job at all: once the notes show an effect varies, the thread measures its range with a script across all instances.
