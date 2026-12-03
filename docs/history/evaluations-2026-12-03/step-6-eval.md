# Evaluation: piece thread item 6, "Check it against the reference" (and the endless review cycles)

Independent evaluator, read-only, 2026-12-03. Nothing was edited or committed. Notion wasn't opened, and no messages were sent.

**What I read:**
- NOTES.md, "The process, step by step" (items 1–6), plus the user's taste notes;
- briefs/piece.md, all of it;
- DEFINITION.md, the replica and remix moments;
- the concept files of the deployment deck, the butterfly, the toast stack (both verdict logs) and the green terrain (its verdict log);
- step-5-eval.md;
- the two memory notes "lab is for cool things" and "output is video, not code".

**Transcripts read with list_events:**
- the deployment deck thread (local_a9ac9fd7…), all 1,355 messages, paged back to the start;
- the butterfly thread (local_577f87b4…), all 863 messages.

**What I couldn't check:** the transcripts show no timestamps. Both sessions were created at 17:19 and last active at 20:44, with a usage-limit pause in between, so durations below are rough.

---

## Verdict in one place

**You're right, and the transcripts prove it.** The loop isn't bad luck: the rules require it.
- The rules say "fix and repeat until good enough **and** nothing visible remains", "never hand over a known gap" and "gate again after any change".
- Every gate is a fresh, strict reviewer told to "list every difference", from sheets that include a difference row.

That combination has no end point. The butterfly's four gates found 12, 15, 12 and 11 differences, a flat line. By gates 3–4 the reviewers were flipping the same parts back and forth (too dim, then too bright; lines too short, then too long).

**Neither piece has reached you since round 1.** Both were pulled back by Main, not rejected by you. Then each spent a whole session and a 5-hour usage limit without producing anything you could look at.

**Item 6 as Main described it is good on coverage.** It films fresh, covers every stretch, uses the same views and checks both the live app and the artifact. That fixes the toast's real miss. **But it has the same three loop-makers:**
- no definition of a difference that matters;
- no tolerances;
- no limit.

It also duplicates step 7 (both judge "visible or frame-only"), so a round would contain two unbounded loops, plus step 5's small check loops.

**The fix:**
- A cap of **at most two reviewer gates** before you see it.
- A **"must-fix" bar** set on what someone would notice watching once, with frame-only items listed but never chased.
- **One running list carried from gate to gate**, instead of a fresh "find everything" each time.
- Step 6 becomes evidence-gathering, with **step 7 the only verdict**.
- **Your review is the real loop-breaker.**

---

## 1. What actually happened

### The butterfly (round 2)
Round 1 was published, then pulled back by Main (concept file: "It wasn't rejected by the user"). Round 2 ran its own checks and fixes, then **four review gates, all "not good enough". You stopped gate 5 mid-run.** Each reviewer used about 160–210k tokens: roughly 740k for the four gates, before the thread's own work.

| Gate | Items | Reviewer's own label: visible / frame-only | What it chased |
|---|---|---|---|
| 1 | 12 | 7 / 5 | **Real:** waves drawn as hard flat stripes and slabs floating off the wing (the most obvious problem); folded wing staying blue; hazy right wing at rest. Also tints, flap timing, line weight |
| 2 | 15 | 9 / 6 | **Real:** waves popping on big instead of growing; blocky edges. Also white-pixel counts, the left half "sparser and dimmer" (3,700 vs 2,750 green pixels), a 7% narrower label, 3 px antennae |
| 3 | 12 | 8 / 4 | **Real but small:** a little partial flap after the pointer leaves (missed by the study). Also the left half now "brighter and busier, 12–15%"; lines "stop at their box" where the clip's run past; wave tints by pink-pixel counts; flap timing 4–6 frames |
| 4 | 11 | 7 / 4 | Lines now "run far past their points"; the scan wing "too bright at rest"; flash "pinker and shorter"; a wake "~25% darker" (marked "subtle"); a magenta core "lasting about 8 frames" |
| 5 | — | — | stopped by you |

**Totals:** 50 items over 4 gates.
- **19 were labelled frame-only by the reviewers themselves.**
- Of the 31 labelled visible, **11 carry the reviewer's own hedge**: "subtle", "brief", "short-lived", "most noticeable side by side", "small element", "lasts about 8 frames" (0.13 s), "faint lines".
- Most of the rest at gates 3–4 are tints and brightness, settled by pixel counts ("3,345 vs 955 white pixels").

**It didn't converge. It oscillated.** Examples from the transcripts:
- **The green half:** gate 2 said "sparser and dimmer", so the thread brightened it. Gate 3 said "brighter and busier", and gate 4 "too bright at rest".
- **The tracking lines:** gate 1 said "heavier". Gate 3 said they "stop at their boxes; the clip's run past", so the thread extended them. Gate 4 said they "run far past their points".
- **White in the waves:** gates 1–2 said "never reaches white", so the thread raised it, then found it "too white" itself and toned it down. Gate 3 called the wave 2 start "whiter and brighter"; gate 4 said "the clip has twice the white".
- **Reviewers disagree about the clip itself:** gate 2 described the clip's folded wing as "scattered bright white cells (sparkly)"; gate 3 as "an even pale sheen", with ours "speckled".
- **A part that passed came back:** wave 3 "matched" at gate 3 and was flagged again at gate 4.

**The thread said it was nearly there twice:** "Close now" after gate 3, and "Close across the board now" before gate 5.

**Also wasteful:** gate 1 reviewed an older build while the thread kept fixing in parallel, so part of its list was stale when it arrived. The self-check and the gate were running as two loops at once.

**When you'd probably have been happy to look:** after gate 2's fixes, or gate 3's at the latest. The blocky waves were fixed by then, and the rest state matched "pixel values included" (the thread's words). The only remaining behaviour miss was the small partial flap, which you could have judged yourself. Gates 4–5 chased tints and line lengths the reviewers kept reversing. I can't know your verdict. This is my reading, based on what you've rejected before: always a behaviour you saw at a glance, never a tint.

### The deployment deck (round 2)
Round 1 was also pulled back by Main, not rejected by you. Round 2 ran for two usage windows (it hit the 5-hour limit once).

**Before any gate**, the thread did **about six full capture-compare-fix passes**:
- fold 1 and fold 4 paths;
- the clock offsets;
- the LED cell rules;
- 3× detail checks of three states;
- controls gliding instead of jumping;
- the cards' bottom edge.

Some of these were genuinely big; round 1 had the whole mechanism wrong. Some were tiny: "Redeploy label 3–4 px wider", "header runs ~3 px wide", "row durations smaller and dimmer".

**Gate 1** found 16 items: 7 labelled visible and 9 frame-only.
- **Real and important:**
  - run 2 shows the wrong stage for 1.6 s (a bug, or a capture-mapping error);
  - the reset arrives early;
  - the LED fill texture is a different kind of pattern.
- **Probably visible:** the head of the fill; the colour sweep lagging 4–6 frames.
- **Side-by-side only, really:** "primary text brighter, 150 vs 127"; "scanner 4 px vs 7 px".
- **Frame-only (9):** 1–5 frame drifts, a 0.5 px chip spacing, halo rings.

You stopped it as it began "writing **all** the gate 1 fixes" (all 16, frame-only ones included). If the rules had run on, gate 2 would have produced a new list of about the same length.

**When you'd probably have been happy to look:** once the wrong-stage bug and the early reset were fixed, and maybe the LED texture. That's one fix pass after gate 1.

### The toast stack (rounds 2 and 3)
- **Round 2: nine gates.** The counts went 12, 12, 13, 9, then 3, 1, 1, 3 or so, and gate 9 said "good enough" on "1–2 frame offsets". **You rejected it in one look**, on the hover fan and the messy tilted stack, which none of the nine gates had been shown.
- **Round 3: three gates.**
  - Gate 2 said **good enough**.
  - The thread then brightened some edge lines anyway.
  - The rule "if you change anything after a pass, gate again" forced gate 3.
- **Twelve gates in all.** The thing that mattered was found by you, not by any of them.
- **The green terrain, by contrast,** passed at gate 1. Its "frame-only" lists were just recorded and the thread moved on. **That's the behaviour to copy.**

### Summary across the three
- **Early gates find real things:** stripes instead of glow, wrong mechanism, a wrong-stage bug.
- **From the second or third gate on**, they mostly find tints, a few pixels and a few frames. They are measured so precisely that they look important, and they get reversed by the next reviewer.
- **I estimate about half to two-thirds of the fixing after gate 2** went on things nobody would notice watching the piece once. That's my judgement from the reviewers' own labels and hedges, not a measurement.

---

## 2. Why it loops: the rules that cause it

| Rule (where) | Why it loops |
|---|---|
| "Fix and repeat until it says good enough **and** nothing visible at normal speed remains" (piece.md, gate) | Two exit conditions, both judged afresh each time, with no limit. "Nothing visible" never quite happens when a strict reviewer is hunting |
| "Never hand over a known gap… change the technique" (piece.md §6) | Any item labelled visible blocks hand-off. Since gates always label some items visible, hand-off is blocked indefinitely |
| "If you change anything after a pass, rebuild the export and run the gate again" (piece.md, gate) | A pass is followed by polishing, then another gate (toast round 3: gate 2 passed, gate 3 forced) |
| Every gate is a **fresh** reviewer with **no previous list**, told to "be strict" and "list every difference" | Each gate is a new random sample of differences, not a check of the last list. The count stays flat (butterfly: 12, 15, 12, 11) |
| Sheets include a **difference row**, contrast-boosted copies, and the reviewer may **measure with scripts** | The difference row shows everything that isn't identical. Pixel counts make a 10% tint shift look like hard evidence. "Visible at normal speed" is being judged from a microscope |
| The visible / frame-only label, with **no tolerances and no definition of what matters** | Reviewers label tints, "subtle" wakes and 8-frame flashes "visible". Nothing says a difference under ~0.1 s, a few px, or a small tint is acceptable |
| "Reviewers contradict each other: settle each claim on the clip's frames" (Lesson 8) | Right in spirit, but it sends the thread back to measuring every flip. Nothing says "a part that flips is done; stop touching it" |
| The Lessons list (4, 6) pushes strictness: more sheets, boosted dark areas | Good for coverage, but every lesson adds things to see and none adds a reason to stop |
| Step 5's small check loops, then step 6's check, then step 7's gate | Three loops, each with its own "until it matches", none with a limit. The butterfly ran the self-check and the gate at the same time |
| The user is told nothing until the end | There is no point where a human can say "that's fine". Hand-off is the only exit, and the rules block it |

**The root cause in one line:** the bar is "identical as measured", and the reviewer is built never to come back empty. Combined with "never hand over a gap", there's no exit except you pressing stop.

---

## 3. A stop rule, and where you come in

### The bar: what counts as a difference that matters
Three classes, decided at normal speed and written into the reviewer's prompt.

1. **Must-fix:**
   - something happens in one and not the other (a missing state, behaviour or step: the partial flap, the hover fan);
   - the mechanism or structure is wrong (stripes instead of a glow, the wrong stage);
   - a bug;
   - or it's wrong in a way you'd name in words **watching the piece alone, without the clip beside it**.
2. **Worth a look:** visible only side by side. Examples: a rest-state colour or brightness clearly off, or a timing off by more than the tolerance.
3. **Frame-only:** everything else. **Listed, never chased.**

**Tolerances, set before checking** (written once in the brief; a thread can loosen them for a piece and say why):
- timings within ~6 frames at 60 fps (0.1 s);
- positions and sizes within ~3 px at the working size, or 3%;
- colours within the clip's own compression noise (lesson 9) or a small colour distance;
- random effects judged on their range, as now.

A number inside tolerance is a pass, not a difference.

**How the reviewer judges:**
- It decides the class by **watching**: a side-by-side at normal speed, or sheets read as a strip.
- The **difference row and pixel counts are evidence for where to look, not the verdict**.
- A measured gap inside tolerance is never "visible".

### The limit
- **Step 6 (the thread's own check): one pass.**
  - Film fresh and make the same views.
  - Write the numbers table against step 3, with tolerances.
  - Compare the live app with the artifact: a mechanical frame diff, not a judgement.
  - Fix any **must-fix** it finds, in **one fix pass**.
  - It does not loop and does not judge "good enough".
- **Step 7 (the independent reviewer): at most two gates.**
  - Gate 1 gets the full list job.
  - **Gate 2 gets gate 1's list** and answers only three questions: is each must-fix fixed? Did anything regress? Is there any new must-fix? It is not "list every difference" again.
- **After gate 2, it goes to you, whatever the verdict.**
  - Publish the round.
  - Record what's still different in the concept file and to Main: must-fix items tried and not closed, worth-a-look items, frame-only items.
  - Your message stays the one line plus links, as you decided.
- **Stop early** if gate 1 finds no must-fix: publish straight away, with no gate 2.
- **Stop early** if gate 2's must-fix list isn't shorter than gate 1's. That means it's not converging, and a human should look.
- **The flip rule:** a part flagged in opposite directions by two reviewers (too dim, then too bright) is **frozen** at its measured value and never retuned on a reviewer's word again.
- **No re-gate after a pass** unless a must-fix change touched behaviour.
- **Replace "never hand over a known gap"** with: "never hand over a must-fix you haven't tried to fix. Everything else is written down and handed over."

That gives at most **one self-fix pass plus two gates** per round. In the past, the butterfly ran four gates and the toast ran nine before you saw anything.

### Where you come in
- **You are the real gate.** The toast proved it: you found in one look what nine gates missed. Short rounds that reach you often beat long rounds that reach you rarely.
- **Your "not good enough" plus a few words** is better direction than another reviewer's 12-item list. The "After a not good enough" flow already turns your words into the next round's focus.
- **Optional, your call:** for a piece's first round, a work-in-progress link as soon as it runs end to end, before any gate. The same one-line message, marked work in progress. You'd see early whether the basics are right (the deck's round 1 had the wrong mechanism, which you'd have seen at once). If you'd rather see only finished rounds, the cap alone keeps the wait short.

### Merging steps 6 and 7 so they don't each loop
- **Step 6 = gather the evidence, plus one fix pass for must-fix things.**
  - It produces a fresh film of every stretch from step 3's list.
  - It makes the same views as the reference.
  - It writes the numbers table with pass/fail against the tolerances.
  - It runs the live-app versus artifact diff.
  - It makes no verdict.
- **Step 7 = the only verdict**, at most two gates, as above.
  - The reviewer gets step 6's views and the numbers table, but not the thread's opinions, so it stays independent.
- **Step 5's small check loops** stay, but are capped the same way: two tries per part, then change technique or move on, as already agreed. Nothing in step 5 waits for "identical".
- **The thread never fixes while a gate is running** on an older build. It waits for the verdict. This was the butterfly's parallel-loop waste.

### Main's open question: helpers looking at the comparison sheets in batches, like step 2?
- **Only when the sheets are too many for one reviewer** (say, more than ~30). Batches follow the stretches, as in step 2.
- **Helpers report must-fix only, per stretch,** plus one line saying whether anything is frame-only. They don't produce full difference lists.
- **One reviewer merges and gives the single verdict.**
- More eyes each told to "list every difference" would make the loop worse, not better.

### For a remix
- **Only structure is compared**, as described: does every state, behaviour and stretch exist and work the same way?
- No colour, tint or timing comparisons.
- One gate is normally enough.

---

## 4. Verdict on item 6 as described, and the fixes ranked

**Item 6 as described:** keep the coverage parts:
- the fresh film;
- every stretch from step 3;
- the same views;
- the live app and the artifact;
- the visible / frame-only listing.

They're right and they fix the toast's blind spot. **As written, though, it would loop exactly as the butterfly and the deck did.** It has no bar for what matters, no tolerances, no limit, and it repeats step 7's judgement. "Anything visible at normal speed goes back to building" is the loop itself, because a strict reviewer always finds something it calls visible.

**Fixes, most important first:**
1. **A hard limit: one self-fix pass and at most two reviewer gates per round, then it goes to you** with the remaining differences written down. Replace "never hand over a known gap" with "never hand over an untried must-fix". *(Butterfly: four gates plus a fifth; toast: nine; you stopped both.)*
2. **Define what matters: must-fix, worth a look, frame-only.** The bar is what someone notices watching once, and **frame-only items are never chased**. *(19 of the butterfly's 50 items were frame-only by the reviewers' own label, and 11 more were hedged "subtle" or "brief".)*
3. **Tolerances set before checking** (time, position, colour). Numbers inside them pass. Pixel counts and the difference row show where to look, not the verdict.
4. **Carry the list forward:** gate 2 checks gate 1's list, regressions and new must-fix items only. No fresh "list every difference". *(The flat 12, 15, 12, 11 is what resampling looks like.)*
5. **Merge steps 6 and 7:** step 6 gathers evidence and makes one fix pass; step 7 is the only verdict. Never fix while a gate is running.
6. **The flip rule:** a part flagged in opposite directions is frozen at its measured value. *(Green half: dimmer, then brighter, then too bright; lines: short, then long.)*
7. **Stop when it isn't converging:** if gate 2's must-fix list isn't shorter, show it to you.
8. **No re-gate after a pass** for polish. *(Toast round 3, gate 3.)*
9. **Your review as the loop-breaker,** with an optional work-in-progress link on a piece's first round. Your call.

**For the two paused pieces (to settle at item 18):** neither needs more gates before you see it.
- **The butterfly:** publish its current build as round 2.
- **The deck:** fix its wrong-stage bug and early reset (gate 1's items 1–2), then publish.
- Both: record the rest as "still different", and let your verdict decide what's next.
