# Evaluation: piece thread items 3 (Understand the reference) and 4 (Decide how to make it)

Independent evaluator, read-only, 2026-12-03. Nothing was edited or committed. Notion was not opened (as instructed), so anything I say about Notion comes from evidence in the project files.

**Read:** NOTES.md "The process, step by step" (all of it) and the libraries sections; DEFINITION.md (top, remix, "Choosing which libraries make it 1:1"); briefs/analyse.md, piece.md, libraries.md, libraries-fields-plan.md, briefs/README.md; references/README.md and _template/concept.md; libraries/README.md, by-need.md, TAGS.md, all three comparisons; the full green terrain analysis, the toast stack's recipe and review history, the Sonar remix, and the recipes and corrections of the butterfly and deployment deck. I also ran a check script over all 268 library entries (front matter shape, tags, categories, "tried" against "What we tried", line endings).

---

## Verdicts in one place

| Item | Verdict |
|---|---|
| **3. Understand the reference** | **Right step, right place, but the content list needs reshaping.** Make it the one place measuring happens (from item 2's notes plus scripts), drop the per-row structure/feel marks, add the things past pieces were rejected or corrected for (every input and state, random ranges, content, scale, the review stretches), and keep the record short. |
| **4. Decide how to make it** | **Right in principle, too heavy and too trusting as written.** Splitting should reuse item 2's parts list; the shortlist rule ("2–3 from by-need") often can't be met with today's table; the comparison should be much rarer and smaller than described; and the "ask Libraries and wait" path has no answer for "Libraries isn't running". |
| **Catalogue, as a basis for item 4** | **The files are complete and internally consistent. The evidence in them is weaker than it reads, and the Notion copy can't be assumed to match.** |

---

## 1. Item 3: is it the right content?

### What the past pieces prove
Every first-run analysis was corrected after building. The corrections are the best guide to what item 3 must contain:

| Piece | What the analysis got wrong | Caught by |
|---|---|---|
| Green terrain | The flash was "a band crossing diagonally"; it's a ring from one point. Twinkles, small-dot colour and grid offset all wrong. Mint "contour lines" were really shoreline. | Two blind measuring studies + a per-cell script, at build |
| Toast stack | Timings ~2.2x slow (uneven frame rate); hover fan missed ("no hover response"); a press sink invented; one hover's random tilts copied as fixed | Build rounds 1–3; the user rejected twice |
| Butterfly | Grid size wrong (counted on a scaled frame); the drift toward the pointer missed | Blind table at build |
| Deployment deck | LED grid 122 x 10, really ~178 x 16 | Build |

The pattern: **almost every error was a number guessed by eye, a stretch nobody looked at (rest, hover, idle), or an imagined mechanism instead of what's on screen.** None was a missing category of the template. Item 2 (every frame, helpers, change maps, rest and hover covered twice) now fixes the "nobody looked" errors. Item 3 has to fix the other two: numbers by script, and descriptions of what's on screen.

### Should measuring happen here? Yes: here, once, and not again at build
- Item 2's helpers are told "no numbers guessed by eye", so the numbers have to come from somewhere. Item 3 is the only sensible place: it has the notes, the frames and the scripts.
- Item 4 needs the numbers. The dot-field comparison was briefed from the old, wrong terrain analysis (the "band"), so every candidate, ours included, was built to the wrong target. Comparisons must come after measuring.
- piece.md's current step 2 ("Study, twice and blind") is a second full measuring pass at build time. It existed because the first analysis was done badly (5–10 fps sheets, estimates). With item 2 + item 3 done properly, doing it again is the duplication the open question "measure once or twice?" (NOTES step 8) is asking about. **My answer: measure once, in item 3, and keep one independent check of the key numbers, not a whole second study.** The blind tables earned their keep because they were independent; keep that by having one fresh helper re-measure only the defining values (speeds, timings, sizes, counts, colours of the main marks) and settling any disagreement on the frames.

### Keep
- **One line of what it is, and what it's like to watch.** Cheap, and the only part a remix and the user both use.
- **What happens and when, as one merged timeline** built from the helpers' notes, with measured durations. Not re-observed: the thread merges, measures and opens sheets only for "not sure" items (that's rule 6 already). This resolves the "done twice" flag.
- **How it moves**, in words plus measured timings, with a law where there is one (the ring grows like the square root of time; a constant speed in px per frame).
- **What it's made of** (surface, light, colour, type), sampled, not estimated. The rules already learned (sample at mark centres; compare through the same video compression; estimates run too bright) stay.
- **Layout** at a stated working scale.
- **"Invented" behaviour** for what the clip doesn't show. Essential for a real control, and it keeps the made-up parts visible.
- **What makes it good.** One or two lines. It's used: the "not good enough" routine checks it first, and the remix keeps it.
- **The measured / not measured / invented mark on every value.** Worth its cost: the invented press sink and every eyeballed number were the source of real errors. I'd simplify "estimated" away for replicas: past rules already say write "not measured" rather than guess.

### Add (missing from the list Main described)
1. **Every input and state**, including rest, pointer resting, hover in and out, idle loops, things that follow the pointer, drag. The toast and butterfly were lost here. The template has an "always moving or following the pointer" table; the list read to the user doesn't mention it.
2. **Random effects as ranges**, not one sample (the toast tilts took ~35 samples).
3. **Content**: the exact text, plus brand stand-ins. A replica copies text exactly; this is in the template but not in Main's list.
4. **Scale**: the clip's zoom and the working size. Every size depends on it, and it's a judgement call (see section 3).
5. **Source assets**: maps, masks, outlines taken straight from the clip (the terrain used the clip's own map; the butterfly's wing mask). Often the best route to 1:1.
6. **Sound**: "has an audio track" or not (item 2 already notes it).
7. **The stretches the final check must cover**, chosen here: rest, hover, every action and arrival. The toast passed nine reviews on clicks only and was rejected on rest and hover. Item 3 is where it's clear what a viewer will look at, so the list should be written here and handed on to the check and the reviewer.
8. **"What a viewer notices first"**: the blind observer's ranked "things a copy must get right" list on the toast was one of the most useful outputs. It tells build and review where to spend effort.

### Drop or don't include
- **The structure/feel (S/F) mark on every property row.** Costly (every row of every table), never corrected by the user, and not used by the one remix made: Sonar worked from the two summary lines ("keeps / changes"). The references README says "your corrections to these marks are how we find where your line sits", but you never see them, so that can't happen. Replace with the two-line "a remix keeps / changes" summary, written **only for remixes**.
- **"What a remix could change" for a replica.** Not needed for a replica; skip it.
- **"What it's drawn with" as a library choice.** Keep it only as what the marks are (dots, glyph cells, a shader-like glow). Which library draws them belongs to item 4.
- **Guesses at the algorithm behind it** ("a noise band", "contour lines"). Describe what's on screen; the mechanism is item 4's job.
- **The post's text as fact.** "Mostly webgl" (butterfly) was wrong for us; it's a hint at most.
- **Copies of the helpers' notes or frame-by-frame tables in the record.** The toast's record is 779 lines, mostly study tables. Keep raw notes beside the frames; the record holds the merged result.

---

## 2. Item 4: is it right?

### Splitting into parts
Item 2's rule 3 already makes the thread write "one list of named parts" before the helpers start. **Item 4 should reuse that list** (merged with anything helpers marked new), not split again. Otherwise there are two splits with different names.

### Does the "by need" + tags shortlist work today?
Partly. Honest state:
- **Many jobs can't give 2–3 candidates.** "Springs, layout, drag" has only Motion. "Fluid, cursor and distortion", "Self-drawing line art" and "Video" have no pick. Hold to confirm has no proven pick. Retro styles and Kits have no rows. So "2–3 from by-need" is often impossible; the rule needs to say "the pick, the runner-up if any, plus write it ourselves".
- **Tag search is noisy.** "plain ui" is on 147 of 268 entries, "css" on 69, "springy" on 54. Searching by the look words ("dither", "ripple", "glyphs") works; searching by the drawn-with and motion words mostly returns everything.
- **Most entries are only read about.** 56 of 268 are tried. By my rough count only ~63 entries have any "seen" note under "How to recognise it"; ~205 are from reading. Under the analysis rule, a match on reading alone is a "guess". So a tag search mostly turns up guesses that someone then has to watch running.
- **"If nothing has been tried, search the registry directory first"** repeats work: Libraries already went through all 631 registries. Searching the catalogue's tags is that search. Drop the instruction or point it at the catalogue.

### "How sure" marks
Recipes were overturned at build in 4 of 5 past pieces: Sonar's "strong" textmode.js and d3 contours weren't used (built as our own Canvas 2D; the record's front matter still lists them); the butterfly's WebGL became Canvas 2D; the terrain's Paper shader guess wasn't used; the deck dropped Skecher UI. "strong" has not been a reliable predictor. Keep the marks, but treat the recipe as the starting choice, and have the build record the change (it already does).

### The comparison step: practical? when is it worth it?
What the three comparisons cost and found:
- Each ran 5–8 candidates, each a fresh agent with 45 minutes and ~70 tool calls, plus capture and a blind reviewer. Several hours of agent time each, while the piece waits.
- **All three picked our own code** (terrain: tied first with dotgrain but our own preferred; glyph field: our own Canvas 2D; toast: the shipped Motion build).
- The toast comparison judged only the Skip fall. It missed the rest and hover stack, which is what you rejected. The terrain comparison was built against the wrong analysis.
- In two of three, "the same budget, written fresh" came well below the shipped build. So most of the quality came from tuning time, not from the library.

So: the method works (numbers and blind review agreed), but it is expensive and it hasn't changed a single decision yet. **It's worth it only when all three hold:**
1. the part's look is the whole point (dither, glass, glyph shapes, shader fill, 3D, particles); **and**
2. a library's own demo, put next to the reference frames, looks at least as close as what we've built before for that look (a real contender, not a theoretical one); **and**
3. that kind of look hasn't already been compared (dot fields, glyph fields and card stacks have).

When it runs: at most 2–3 candidates plus ours (screen the rest out by looking at demos first), a fixed shorter budget, judged on the item 3 stretches **including rest and hover**, against item 3's measured values, not against an older analysis.

### "Unknown library → ask Libraries and wait"
Fine in principle. Two gaps: **Libraries is paused**, along with every other thread, so a piece could wait on nobody. And nobody is told about the wait (see section 3). Needed: who starts Libraries if it isn't running (Main), and what the piece thread does if the wait is long (build the rest, or build the part ourselves and swap later).

### The recipe table
Keep it, short. Add one column: **the part's defining value** from item 3 (for example "ring speed 17.5 px a frame, 13-frame hold"), so the build and the check measure the same thing the comparison did.

---

## 3. Hidden decisions and steps not mentioned to you

**Decisions the thread makes silently at items 3 and 4:**
1. **Scale**: what working size the piece is built at. Everything follows from it, and the kaolti test showed a toggle built 2.5x too big from a bad guess.
2. **Brand stand-ins** for names and logos.
3. **Invented behaviour** for what the clip doesn't show (untried buttons, keyboard, looping).
4. **For a remix: the new feel.** Item 3 lists "what a remix could change", but no step says when the feel is chosen. It has to be before or during item 4, because the feel changes the technique (Sonar's "dark glass" needed glass and blur). Today you first learn the direction at review. Your earlier decision is that the thread picks it and says so on the sheet; that still holds, but it needs a home in the steps.
5. **Whether to compare, and whether to use a library or our own code.**
6. **The "replica of the process or of the image"** choice: the terrain's round 1 used our own coastline seed; round 2 used the clip's own map, sampled cell by cell. For a replica, copying the clip's actual layout is usually what 1:1 means. This should be a rule, not a per-thread call.

**Steps not mentioned:**
7. **Notion at item 3.** Documenting now makes **one row per post and no pieces**. Item 3 says "recorded in its Notion row", but no piece row exists yet. Someone has to turn the post row into a piece row, or add a row per piece, and fill the fields documenting no longer fills (kind, drawn with, material, motion feel, looks). If the row needs a new Libraries or Looks option, only Main may add options, so the piece thread must ask Main. Status becomes "Analysing" here too.
8. **Making the piece's record file**: documenting no longer writes one, so item 3 creates it.
9. **Installing a library**: free ones go through Main; anything that costs money or needs an account needs your yes.
10. **"Waiting on Libraries"** sets a status in Notion, but you're told nothing in chat.

**What I'd tell you at these steps** (your call; you said "nothing at step 4"):
- Nothing for items 3 and 4 in the normal case.
- **One line if the piece has to wait on Libraries**, because that wait can be hours and from the outside it looks like the thread is stuck.
- **One line if a library costs money or needs an account** (already your rule).
- Optionally, for a **remix**, one line naming the feel direction before building, so a direction you dislike is caught before hours of build, not after. Your existing rule is that the thread picks it, so this is a choice to make, not a fix.

---

## 4. How items 3 and 4 should connect to each other and to later steps

```
Item 2  frames, sheets, named parts list, helper notes (what, when, where; no numbers)
   |
Item 3  merge notes into one timeline; measure every number by script; one fresh check of the key values;
        content, scale, assets, invented behaviour, what makes it good, what a viewer notices,
        and the list of stretches the final check must cover
   |
Item 4  reuse the parts list; per part: pick + runner-up + ours; the defining value from item 3;
        compare only if all three conditions hold; remix: the feel direction; the recipe table
   |
Build   starts from item 3's numbers (no second full study); records any change of technique
Check   measures the same defining values and uses item 3's stretches (rest, hover, actions, arrivals)
Gate    the reviewer sees exactly those stretches, dark areas boosted
```

Duplication to remove when the documents are rewritten:
- piece.md step 2 ("Study, twice and blind") becomes item 3's single measuring pass plus one independent check. Otherwise measuring happens twice.
- analyse.md's measuring routine (5–10 fps sheets, then full-rate strips) is replaced by item 2's sheets tool. Keep its measuring traps as rules for item 3.
- The splitting step in analyse.md becomes item 2's parts list.
- The comparison "moment" is no longer chosen separately by Libraries; it's taken from item 3's stretches.

---

## 5. The library catalogue, checked honestly

**Complete and consistent, in the files:**
- All 268 entries have exactly the 8 agreed fields, in order. All 9 reshape batches are committed (last one 3 Dec, 19:53).
- Every tag is in TAGS.md, and every one of its 99 tags is used. Every category is one of by-need's 25. Every entry has 5–12 tags. "tried: yes" matches a filled "What we tried" in every file. All LF line endings. 17 entries have "Not this" notes from the comparisons.

**Problems:**
1. **"Proven in a piece" is overstated.** by-need.md lists six "finished pieces", and `made_with` cites them. But in the reference records **none of the five reference pieces has been approved by you**: toast stack, terrain and Sonar are "In review" (the toast was rejected twice), and the butterfly and deck are still "Making". Only the Particle Toggle (the older quality bar) stands as a real proof. "Proven in a piece" should mean "you approved it".
2. **The toast stack's "won comparison" covers the Skip fall only** (by-need says so in brackets; easy to miss).
3. **Most entries are untried and read-only** (above), so the catalogue's breadth is mostly guesses.
4. **TAGS.md is at 99 of Notion's 100-option limit.** Any new look word now means merging two old ones first.
5. **Stale record:** Sonar's front matter still says `libraries: [textmode.js, d3 modules, Motion]`, though it was built without textmode.js or d3. Its Notion row probably says the same.
6. **The reshape isn't officially finished.** briefs/README.md still says "until Libraries says it's done, other threads read `docs/libraries/` but never write to it", and Libraries was paused before saying so.

**Notion mirror: not verified, and probably out of step.** I didn't open Notion. The local evidence: no sync script or Notion id map exists (the plan's `libraries:sync` was never written); the only Notion-related library commit is the backup taken *before* the reshape; the plan's Notion step (add the new properties, sync, delete old columns, views per category, the "📌 By need" page) has no commit or note saying it was done. The README states that Notion "copies these files one to one", but nothing shows it does. Item 4 reads the project files, so this doesn't block it, but **you'd be browsing a Notion database that may still be in the old shape**. Someone should check it.

---

## Ranked recommendations

1. **Make item 3 the single measuring step.** Numbers by script from item 2's frames; one fresh helper re-measures the key values; drop the second full study at build (piece.md step 2). Answers the open "measure once or twice?" question: once, checked.
2. **Item 3 writes the check list** (rest, hover, every action and arrival, dark areas boosted) that the check and gate must use. This is the toast's lesson, and it belongs where the piece is understood.
3. **Add to item 3's list:** every input and state, random ranges, exact content and stand-ins, scale, assets taken from the clip, "what a viewer notices first". Drop the per-row S/F marks; keep a two-line keeps/changes summary for remixes only.
4. **Item 4 reuses item 2's parts list**, shortlists "pick + runner-up + ours" (not a forced 2–3), searches tags by look words only, and drops "search the registry directory".
5. **Make comparisons rare and small:** only when the look is the point, a library's demo is a real contender against the reference frames, and the look hasn't been compared before. At most 2–3 candidates plus ours, judged on item 3's stretches including rest and hover.
6. **Give the remix feel a home** in item 4 (chosen and recorded before build), and decide whether you want one line about it.
7. **Settle the Notion row question:** item 3 turns the post's row into one row per piece (and fills kind, drawn with, material, motion feel, looks), asking Main for any new option.
8. **Say what happens when Libraries isn't running** (Main starts it) and tell you in one line when a piece is waiting on it.
9. **Before item 4 is relied on, fix the catalogue's evidence:** "proven in a piece" only for pieces you've approved; correct Sonar's libraries; have Libraries declare the reshape finished; check the Notion copy matches the files.
10. **Keep records short:** helper notes and study tables beside the frames, the merged analysis in the record file.
