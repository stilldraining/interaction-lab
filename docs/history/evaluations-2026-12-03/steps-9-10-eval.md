# Steps 9 and 10, "Tell you it's ready" and "Act on your verdict": independent check

Evaluator, 2026-12-03. Read-only: nothing was edited, committed, published or changed in Notion, and no session was messaged.

**Read:** docs/NOTES.md (the whole "The process, step by step" section, items 1–10, the tool list, and the older entries on review, "In review" and variants); scratchpad reg/step-8-eval.md; docs/DEFINITION.md (remix, "You don't like a remix", finished pieces, threads); docs/briefs/piece.md (all of it, especially "How the user reviews", "Hand off", "After a not good enough", "Lessons"); docs/briefs/libraries.md; docs/libraries/README.md (`made_with`) and every entry with `made_with` filled; docs/references/README.md (statuses); the toast stack's concept file (Handover, rounds 1–3, the user's words, both verdict logs); the green terrain's, Sonar's, butterfly's and deck's front matter and handovers; the `reference/` folder sizes and contents; memory notes keep-approved-baseline, wait-for-explicit-yes, dont-relay-reviews, never-archive-threads-unasked, check-before-ready, process-walkthrough, planning-by-questions, output-is-video-not-code, showcase-artifact-per-component, making-retired-piece-threads. Session list and transcript searches (the main session's own transcript can't be read from here).

---

## Verdict

| Step / branch | Verdict |
|---|---|
| **Step 9, tell you it's ready** | **Right, agree it once two things are settled:** where "what's still different" goes (the step 7/9 contradiction), and what the message says when a piece arrives under the stop rule with known must-fix items still open. Everything else is small. |
| **Step 10, good enough** | **Right in outline, not complete.** Six practical gaps: the library catalogue already breaks the rule (it lists unapproved pieces); NOTES contradicts itself on deleting frames; deleting frames can break another piece from the same post; "locked" has no mechanism; no verdict-log line; nothing for "good, but change X". |
| **Step 10, not good enough** | **Right in spirit, needs a proportion rule before agreeing.** "Start fresh" doesn't bring back the endless loop (each round is capped, and you are in the loop), but as written every rejection costs a full re-study whatever you said, "tighten the reviewer" ratchets forever, and there is no rule for words that aren't a plain yes/no, for a bug, for a remix whose feel you didn't like, or for the same complaint coming back. |

---

## 1. Are steps 9 and 10 right and complete?

### Step 9: what's right
- **The message is exactly what you decided** ("The replication is ready for human review" / "The remix…", artifact link, post link or file location). piece.md already says this word for word.
- **Details go to Main and the record, not to you.** That matches dont-relay-reviews and the "keep messages short" note.
- **You answer with any words; the thread never asks for specifics.** Matches DEFINITION ("never asking you for specifics") and your 2026-12-02 words: "I'm just going to tell you if it's not good enough and to go back and study it harder."

### Step 9: what's missing or wrong
**a. The step 7/9 contradiction (where "what's still different" goes).** Step 7 says the piece "comes to you… with what's still different written down". Step 9 says those details go "to Main and the record, not to you". Both can't hold. Three ways out:
- **(A) On the page:** a short "Still different from the clip" section at the bottom of the artifact's sheet, written from that round's record. Your message stays one line plus two links; you see it only if you scroll. (The step 8 evaluator recommends this.)
- **(B) Record only:** change step 7's wording to "with what's still different written down in the record". You never see it unless you ask.
- **(C) One extra line in the message.** This breaks the message you already chose, so I don't recommend it.

My recommendation: **(A)**. It's honest, costs you nothing, and stops you spending a review hunting for something the thread already knows about. It also matters more now: see b.

**b. The stop rule can send you a piece that isn't "ready".** Step 7 now says it comes to you "whatever the result", including when the second check's must-fix list isn't shorter than the first's. The message would still say "ready for human review", which overclaims. Choose one:
- keep the same message (your words) and rely on (A) to show the open must-fix items; or
- a second fixed wording for that case, e.g. "The replication is ready for human review (some differences remain)".
This is a decision for you, not the thread.

**c. "In review" behind the scenes has never actually run.** No piece thread has ever called `set_session_title` (searched every transcript: only Making and Libraries have that tool listed, and none have used it for " · in review"). Today the green terrain and Sonar are "In review" in their files while their thread titles are plain "Green dot terrain" and "Sonar remix". So the title marker is untested, and the three places that show "in review" (file, Notion, title) already disagree. Also the per-piece Notion row step 9 writes to doesn't exist yet (step 4 left it as Main's to set up; the step 8 evaluator noted the same).

**d. Small things step 9 should also say** (the threads already do some of them, but nothing in step 9 does):
- add this round's artifact link to the record's `made:` list (piece.md does this at hand-off);
- free the preview slot and stop the dev server while waiting (the terrain, Sonar and toast files already say `slot: none` while waiting);
- update the Handover section ("In review, round N, waiting for the user").
- If publishing failed at step 8, step 9 never fires: a one-line "Couldn't publish" (step 8 evaluator's point 7) is the only way you'd know.

**e. Side observation (not step 9's to decide, but it affects whether you notice the message):** memory note making-retired-piece-threads says threads should be top level in the sidebar, not nested; piece.md says "stay nested… don't try to detach"; every piece thread is currently nested under Main. Worth settling in step 17 or the rewrite.

### Step 10, good enough: what's right
- Your words written exactly; status Replicated/Remixed in record and Notion; " · in review" off; work saved into the main project; Main adds lessons; the thread stays open until you archive it (matches never-archive-threads-unasked); later changes as a new version beside it (matches keep-approved-baseline); you're told nothing more.

### Step 10, good enough: what's missing or wrong
**a. The library catalogue already contradicts this branch.** Step 10 says "made with it" gets the piece **on approval**. But:
- libraries.md says the opposite: "When a reference's thread **publishes** a piece, it tells you the artifact link, and you add it to `made_with`".
- The catalogue already lists unapproved pieces: Geist lists the toast, Sonar, the butterfly's round 1 (pulled back, never reviewed) and the deck; Motion lists the toast, Sonar and the deck; the dot field lists the terrain's round 1 although round 2 is the one in review. Only the particle toggle is actually approved (the library evaluator said the same).
- **Who** updates it isn't said. Piece threads are told not to write in `docs/libraries/`; Libraries does it on a message. So: the piece thread tells Libraries the approved link and the list of libraries; Libraries updates the files and Notion.
- The same trigger should apply to the recipe's "strong (won comparison)" becoming "confirmed": DEFINITION says that happens when the thread's own final check passes. It should be on your approval.
- **Decision needed:** confirm "approved only", and that the existing unapproved links get removed (or held in a separate "in review" note) when the documents are rewritten.

**b. NOTES contradicts itself on deleting frames.** The good-enough line says the frames are deleted. Two lines lower, "For later" says deleting frames "doesn't come yet". One of them has to go.

**c. Deleting frames safely.** The rule needs edges:
- **One post, several pieces.** The terrain's media folder (`reference/x-dakshpixelup-2122713964056637514/`, 2.0 GB) also holds two other concepts from the same post (orange lattice, violet glyph web). If two pieces from one post are being made, approving the first must not delete the frames the second is using. Rule: delete only when no other piece from that folder is Making or In review.
- **Say exactly what goes.** That folder holds `frames/`, `frames60/`, `gate2/`, `gate3/` beside `source/` and the media. Name what is deleted (frames, sheets, gate sheets) and what stays (`source/`, the original media, post.json, MOTION.md, overview, and the saved list of stretches and views). Delete by exact path, never by pattern.
- **This is permanent deletion.** It's safe because frames can be remade in seconds from the original video, but it should happen after the work is committed, not before.
- A later remix or variant of the same reference just re-extracts the frames.

**d. What "locked" means in practice.** Nothing enforces it today. Suggested meaning:
- the approved artifact is never republished (every later change is a new artifact, "<Piece> (variant: <name>)");
- the approved commit is marked (a git tag, or `approved: <commit>` in the record), so the MP4 and any variant start from exactly what you approved;
- the piece's own folder isn't edited afterwards; a variant gets its own folder or a switch.
- Note that shared files (`globals.css`, packages, the terrain's `noise.ts` used by Sonar and the butterfly) can still quietly change the approved piece **in the app**. The artifact is a frozen copy, so the artifact is the locked version; the tag lets anyone rebuild it.

**e. "Good, but…".** keep-approved-baseline already answers this: if you approve and ask for a tweak in the same breath, the approved round is locked and the tweak ships as a variant beside it. Step 10 should say so.

**f. Also missing:**
- a verdict-log line for approval ("User, round N: good enough"), so the log shows rounds-to-approval and the reviewer's record both ways;
- the Handover updated to "Approved and locked";
- the MP4: not made here. When clips come into scope, it's recorded after approval from the approved commit (not MVP);
- if saving to the main project or Notion fails, one line to you (otherwise "told nothing more" hides a failure).

### Step 10, not good enough: what's right
- Words verbatim, status back to Making, " · in review" off, "reviewer yes, user no" in the verdict log, a new round as a new artifact (never overwrite), a lesson to Main, and step 9's message again. This matches piece.md's "After a not good enough", and it worked on the toast stack: round 3's fresh, pointed look (rest and hover) found exactly what nine gates had missed, and needed only three checks.

### Step 10, not good enough: what's missing or wrong
**a. Words that aren't a plain yes or no.** Nothing says how to read them. Suggested reading, all without asking for specifics:
- **Only a clear approval is "good enough".** "Almost", "close", "not bad but…" are "not good enough", with the words as the pointer. (Your round 1 toast words, "not a bad first pass, but…", were a no.)
- **A question** ("why is the ring pink?"): answer it in a line or two, plainly, and wait. It isn't a verdict; status stays In review. Answering isn't defending a choice.
- **A direction** ("make it warmer"): for a remix, DEFINITION already says your direction wins. For a replica, it moves away from the clip; do it, and record it as your direction rather than a difference to fix later.
- **Truly unclear** ("hmm"): one yes/no question is allowed: "Is that good enough, or not yet?" That's not asking for specifics. (This needs your yes, since it's the only question the thread would ever ask.)
- **A verdict given in Main instead of the thread:** Main passes your words, verbatim, to the piece's thread and says nothing back.

**b. A bug is not a taste problem.** If your words describe something broken (blank, doesn't load, a button does nothing, looks wrong on your phone), the fix is to fix it and check it, not two fresh helpers re-studying the clip. The fresh study compares the clip with desktop Chrome captures, so it **cannot** find a problem that only shows on your iPhone or in the artifact viewer: it would find nothing that matches your words, or chase something else. Rule: if the fresh look finds nothing that matches your words, the thread checks the page where you'd see it (the viewer, another browser) before changing anything else.

**c. A remix rejected for its feel.** DEFINITION already says: "You don't like a remix → you ask for another remix, and you get a new one." Step 10 says "fix it". The thread has to read which you meant:
- words about the look or taste ("boring", "not cool", "too busy") → a **new feel**, chosen again at step 4, published as a new round; the old feel's rejection goes into NOTES "Your taste";
- words about behaviour or structure ("the rings don't ripple like the original") → fix, as for a replica.
This should be written down, since DEFINITION and step 10 currently point different ways.

**d. Does the stop rule reset each round?** Step 7 allows "at most two checks". It doesn't say whether a new round after your "no" gets two fresh checks. It must (otherwise round 2 has none), but it should be written.

**e. "Measure once" (step 3) vs the fresh study.** Step 3 says step 3 is "the one place measuring happens". The toast's round 3 needed fresh measuring (about 35 samples of the random tilts). Rule: a "not good enough" reopens step 3 for the stretches your words point at, and corrects the record in place.

**f. Who records lessons, and when.**
- The thread writes what the earlier checks missed into its record and sends it to Main **at the rejection** (before rebuilding) and again at approval for anything learned in the round.
- Main adds it to the shared brief's Lessons (about 10 kept; Main deletes one once a tool enforces it). Taste goes to NOTES "Your taste"; library quirks to Libraries; measuring lessons to the references README. During the walkthrough the briefs are frozen, so Main only collects them for now.

**g. How many "no"s before something else happens?** There is no limit, and that's probably right: you are the check, and you can stop any time. But two things should change on a repeat:
- **The same complaint twice** (same part, same words) means the technique changes, or the part goes to Libraries for a comparison (DEFINITION's "Reopening" rule already says this for a review flagging the same part twice; it should cover your reviews too).
- **Parking.** There's no "Paused" status, yet five pieces are paused today. If you say "park it", where does it go? (Documented? A new "Paused" status?) Worth one decision, perhaps in step 18.

---

## 2. Is "start fresh, assume every earlier check missed something" still right?

**Mostly yes, and it doesn't bring back the endless loop, with three adjustments.**

**Why it doesn't loop:** the loop you complained about was the thread checking itself over and over with no limit and without you. Now every round has a cap (at most two checks) and ends with you. Any further round happens only because you said "not good enough". So the number of rounds is yours, and each round costs a bounded amount.

**Where it can still go wrong:**
1. **It's the same heavy response to every "no".** Two helpers re-studying the clip are right when you say "it doesn't feel like the reference". They're wasteful for "the button doesn't work", and useless for a phone-only problem. **Fix:** proportion. Broken → fix it. Words that point somewhere → a fresh look at that stretch plus rest and hover. Vague ("it just isn't right") → the full fresh study.
2. **"Assume everything is incomplete" makes helpers find lots.** Told that, they will list many differences, most of them frame-only. That's how the polishing spiral started. **Fix:** everything they find goes through step 6's three kinds and tolerances; only must-fix items are acted on, your words first; frame-only items are listed, never chased.
3. **"Tighten the reviewer's instructions" ratchets forever.** Every rejection makes the reviewer stricter, which means more must-fix items, which means more pieces arrive under the stop rule with open items. The toast lesson wasn't "be stricter"; it was "look at rest and hover too". **Fix:** after a rejection, widen **what the reviewer is shown** (stretches, boosted copies, states), and don't raise **its bar**.

---

## 3. Hidden decisions and what you should be told

**Decisions being made without you (each needs a yes or a stated default):**
1. Where "what's still different" goes: on the page (A) or only in the record (B). Fixes the step 7/9 contradiction.
2. What the message says when the stop rule hands over a piece with known must-fix items: the same wording, or a variant.
3. Only a clear yes counts as "good enough"; "almost" is a no.
4. One allowed question, "Is that good enough, or not yet?", for a truly unclear answer.
5. "Good, but change X" = approve and lock this round, and make X as a variant beside it.
6. A direction on a replica is done as asked and recorded as your direction.
7. A remix rejected for its feel gets a new feel (DEFINITION) rather than a fix.
8. "Made with it" counts approved pieces only, and today's unapproved links come out. Libraries does it, on the thread's message.
9. Frames are deleted only when no other piece from the same post is still being made; which folders go is named exactly. And which of NOTES' two lines on deleting frames stands.
10. "Locked" means: approved artifact never republished, the approved commit tagged, variants in their own folder and artifact.
11. The stop rule's two checks reset every round.
12. The same complaint twice changes the technique (or goes to a comparison); and whether a "park it" status exists.

**Tell you once (not per piece):**
- Pieces are built and checked in desktop Chrome at one size. If you review on your iPhone or in Safari and something looks broken, the thread's checks can't see it; that's fine to say in your words ("it's broken on my phone").
- The " · in review" title marker has never been used by a piece thread yet; the first one will be its test.
- The catalogue's "made with it" currently overstates what's finished (see 1a).

---

## 4. Ranked recommendations

1. **Settle the step 7/9 contradiction:** (A) a "Still different from the clip" section on the page, from the round's record, and step 7's wording changed to match; and decide the message for a piece that arrives with must-fix items still open.
2. **Add a "how to read the user's words" rule to step 10:** clear yes only; "almost" = no; a question is answered, not a verdict; a direction wins; "good, but…" = approve + variant; one yes/no question allowed when unclear; a verdict given in Main is passed on verbatim.
3. **Make the "not good enough" response proportional:** broken → fix; pointed words → fresh look at those stretches plus rest and hover; vague → full fresh study. Findings go through step 6's three kinds, must-fix only, your words first. If nothing matches your words, check the page where you'd see it before changing anything.
4. **Widen what the reviewer sees after a rejection; don't raise its bar.** And the stop rule's two checks reset each round.
5. **Remix rejections:** words about the feel → a new feel (DEFINITION's rule); about structure → a fix. Write the old feel's rejection into "Your taste".
6. **Fix the catalogue trigger:** "made with it" and "confirmed" only on approval, done by Libraries on the thread's message; clear today's unapproved links in the rewrite; correct libraries.md's "when a thread publishes".
7. **Safe frame deletion:** named folders only, `source/` and the media never; only when no other piece from that post is in Making or In review; after the commit; remove the stale "For later… doesn't come yet" line.
8. **Define "locked":** never republish the approved artifact; tag the approved commit; variants titled "<Piece> (variant: <name>)" in their own folder; MP4 later from the tagged commit.
9. **Repeat complaints:** the same thing twice → change technique or a Libraries comparison. Decide whether "park it" needs a status (step 18).
10. **Fill the small gaps:** verdict-log line on approval; Handover updated on both branches; slot freed and server stopped while waiting; `made:` updated at step 9; one line to you if saving or publishing fails; "measure once" reopened for the stretches you point at.

**Verdict:** agree step 9 once recommendation 1 is decided. Agree "good enough" with 6–8 and the small gaps built in. Agree "not good enough" with 2–5 and 9 built in. None of this changes what you see: every recommendation keeps your one-line message and the "never ask for specifics" rule, except the single optional yes/no question in 2, which is yours to allow or refuse.
