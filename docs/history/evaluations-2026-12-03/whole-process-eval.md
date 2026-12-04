# The whole process, end to end: independent check

Evaluator, read-only, 2026-12-03. Nothing was edited, committed or sent, and Notion wasn't opened.

**Read:** NOTES.md "The process, step by step" in full (steps 1–3, the piece thread's brief items 1–10, steps 16–19, "Tool changes for Main"), and the earlier NOTES sections where a contradiction looked possible. I also read the evaluator reports in `reg/`: docs-structure-eval and step-19-eval in full, and the verdicts and relevant parts of the others. **Checked in the project:** git log and status, `scripts/reference.mjs` (re-running into an existing folder), `.gitignore`, `export-piece.mjs` and `probe-gl.cjs` (whether the step 8 and 19 changes exist yet), the imports between pieces, OVERVIEW.md, and the memory notes the rewrite will touch.

---

## 1. Verdict

**Yes. The agreed process is coherent and workable from start to finish.** Every step says who does it, what it starts from, what it produces, where it's recorded and who is told. The things that caused trouble before are now dealt with: the stop rule ends the endless checking, and each rule gets one home. The fixes for each step's evaluator findings are in the text, and I found nothing that contradicts an earlier decision the user still holds.

The issues below are small. Two of them need one-line answers from the user (items 1 and 6). The rest are wording the writer can settle, or a question of what to do first.

---

## 2. The real issues, ranked

### 1. When a thread has more than one thing to make, it can close too early (needs one answer from the user)
- **Where:** brief item 1 ("If the post has several pieces, ask you which to make") and item 10 ("Good, but change X" and "…closes itself").
- **What's wrong:** item 10 says the thread closes itself as soon as you say "good enough". Two agreed cases leave work open at that moment:
  - **Several pieces chosen from one post.** Nothing says whether one thread makes them all, one after another, or whether each gets its own thread. If one thread makes them all, approving the first piece closes the thread with the others unfinished.
  - **"Good, but change X."** This round is approved and locked, and X is made as a new version beside it. But the approval also closes the thread, so X would never get made.
- **Why it matters:** an agreed piece or change silently never happens, which is the "things happening (or not) without you being told" problem.
- **Smallest fix:** one rule, "a thread closes itself only when nothing it was asked to make is still open", plus one answer from you on several pieces:
  - **(A, smallest, recommended)** the same thread makes the chosen pieces one after another, each reviewed on its own;
  - **(B)** the thread keeps the first piece and asks Main to put up a card for each of the others, so they're built at the same time.

  The frame-deletion rule ("only when no other piece from the same post is still being made") already works with either.

### 2. After the rewrite, the process page becomes a second copy of every rule
- **Where:** the italic header of "The process, step by step" ("Each step holds its current answer, rewritten in place when it changes").
- **What's wrong:** that's exactly right until writing day. But if it keeps being "rewritten in place" afterwards, every future change has to be made in the process page and in the brief. That's the stale-copies problem you described ("the most illogical thing I've ever heard").
- **Smallest fix:** once the briefs are written, put one line at the top of the section: "Frozen on <date>. The briefs are the rules now. New decisions go below as dated entries, and the brief is changed in the same commit."

### 3. The rewrite's inputs: the details sit in temporary files, and an older keep-list would bring the loop back
- **Where:** the rewrite plan, and docs-structure-eval section 8 ("Salvage, almost word for word: piece.md's Lessons, Traps and review-gate prompt; analyse.md's measuring routine…").
- **What's wrong:**
  - **(a) The details are in temporary files.** Many of the technical answers the writer needs are only in the evaluator reports in the session's scratch folder, which a cleanup or reboot can wipe. They include: the install script's rules (never install from a worktree, add but never bump, npm alias for a second version, shadcn counts as an install); the publish route (build in the main folder, publish the saved copy from the worktree); title formats; the definition of "urgent"; and how lessons are tagged.
  - **(b) Part of the keep-list is now out of date.** That list was written before steps 3, 6, 7 and 19 were agreed. The old review-gate prompt ("list every difference") is one of the three things that caused the endless checking. The old Lessons list is mostly already handled by agreed steps and tools (8 of its 10). analyse.md's routine still has the second, blind study that step 3 removed.
- **Why it matters:** if the reports are wiped, the writer has to guess the details or ask you again. If the old prompt is copied across word for word, the endless loop comes back.
- **Smallest fix:** copy the step reports into `docs/history/` (or give the writer their paths before the session ends). Tell the writer: "The process page wins over any old text. Don't carry over the old gate prompt, the old Lessons list or the blind second study."

### 4. Step 18: the reopened threads would read their old brief and old handover
- **Where:** step 18 ("each open thread re-reads it first").
- **What's wrong:**
  - The terrain and Sonar threads work in their own copies of the project. Those copies still hold the brief from before the rewrite. step-8-eval found the piece threads were already working from older wording.
  - Each piece's Handover was written under the old rules, and some say things like "gate again".
- **Why it matters:** a thread could follow the old checking rules, which is the loop again, or ignore the new message wording.
- **Smallest fix:** the re-read message says to read the brief from the main folder by its full path, or update its own copy first, and that the new brief beats anything in its Handover.

### 5. Step 8: no plan for when Main can't reach your Chrome
- **Where:** step 8 ("Before telling you it's ready, Main opens the new page in your Chrome").
- **What's wrong:** this needs your Chrome open with the extension connected. You often work from your iPhone. If Chrome can't be reached, the piece waits with nobody told, which breaks step 7's "it comes to you whatever the result".
- **Smallest fix:** add one line, for example "If Main can't reach Chrome, the piece goes to review anyway, and the record notes that the page wasn't checked in the viewer." The other way is to hold the piece and tell you in one line. Either is fine. Pick one so the thread doesn't wait for ever.

### 6. Two "optional" choices with no default: a hidden judgement call (needs one answer from the user)
- **Where:** brief item 7 ("optionally you see a work-in-progress link on a piece's first round (your call)") and item 4 ("optionally, for a remix, one line naming the feel before building starts").
- **What's wrong:** "optional" with no owner means each thread decides for itself, so some send these and some don't.
- **Smallest fix:** one answer from you for each: on, off, or only when you ask. Suggested: both **only when you ask** (your words with the paste, such as "show me early" or "tell me the feel first"). If a work-in-progress link is published, it's titled "<Piece> (work in progress)" and isn't counted as a round (step-8-eval's suggestion).

### 7. The tool list still says to mark the five paused pieces "Parked", which step 18 replaced
- **Where:** "Tool changes for Main", the steps 9–10 line ("a 'Parked' status … and mark the five paused pieces"), and step 10 ("Parked: a status for paused pieces").
- **What's wrong:** step 18, agreed later, sends all five to you for review, so their status is In review, not Parked. Also, nothing says when a piece becomes Parked.
- **Smallest fix:** drop "mark the five paused pieces". Add the line "a piece is Parked only when you say so (for example 'park it')." The Parked status itself can wait until you first say that.

### 8. A checking helper could be redone over and over
- **Where:** brief item 2, helper rule 7 ("a miss means a fresh helper redoes that batch").
- **What's wrong:** the redone batch is spot-checked too, and nothing limits how many times it can be redone. It's a small version of the endless loop.
- **Smallest fix:** a batch is redone once at most. If the redo also misses, the thread looks at that batch itself.

**Already your decision, left alone:** no cap on sheets (up to 200); no cap on threads; Main checks every new page in Chrome; the deck and butterfly published as they stand; documenting not splitting into pieces or tagging; the frame-deletion rule; one Notion row per piece linked to its post.

### For the writer (no decision needed, just word it right)
- **Step 5, "merges into the main project only once, at hand-off".** Write "once per round, before the step 6 check". The live-app check needs the main folder, and step 8 publishes the saved copy from the thread's own copy. Read literally, "only once" would stop a second round.
- **Closing itself is untested,** like the " · in review" title marker. The first approval is the test. The order: save everything, message Main and Libraries, then close.
- **Image-only references:** add one line. There are no frames or sheets (the tool already says "images need no frames"). The thread looks at the image itself, and the only stretch is the resting state.
- **OVERVIEW.md isn't mentioned anywhere in the process.** Either Main updates it from the messages threads already send at steps 9 and 10, or it's dropped and Notion is the status board. Don't leave it as a third copy that nobody updates.
- **Where a piece thread's questions go** (which pieces, money or accounts, "good enough or not yet?"): in its own thread. The memory note output-is-video-not-code still says "ask in the main thread"; update it with the memory clean-up.
- **The helpers' raw notes sit beside the frames,** so they're deleted along with the frames after approval. Say so, or keep them in the record folder.
- **A local file's post row has no link to find it by,** so the thread finds it by the Folder column when linking its piece row.

---

## 3. "Tool changes for Main": before the first thread, or later

The first threads under the new process are the step 18 ones: the butterfly and the deck get published straight away, the terrain and Sonar go to review, and the toast gets a new card. So publishing and approval have to work on day one.

### Do before the first thread
1. **The rewrite itself, with the memory clean-up and the new lessons file** (starting with 8 of today's 10 lessons dropped). Also drop the shared list of published pages, or threads will keep adding rows to it.
2. **Publishing (step 8), because the butterfly and the deck publish at once:**
   - keep each round's page and publish that copy;
   - the stronger freeze check (errors, missing files, blank page);
   - the one-heavy-job-at-a-time lock, since two pieces will export at about the same time;
   - the description checklist (a checklist in the brief is enough until it's automated);
   - Main's Chrome check, plus issue 5's fallback.
3. **Fix the deck's licensing line before its step 18 publish.** The tool list says "in their next versions", and that publish *is* its next version. Only the description changes; "as it stands" is about the piece itself.
4. **Copy the terrain's `noise.ts` into Sonar and the butterfly before the export starts refusing imports from other pieces.** Today Sonar and the butterfly still import it, so switching the refusal on first would block the butterfly's publish. Do the copy first; the refusal can come in the same change or just after.
5. **Marking approved code** (for example a git tag). The terrain and Sonar reach you at once, so the first approval could come within minutes. A line in the brief is enough.
6. **The install queue and lock, run in the main folder.** It's needed before any thread may install: the first rebuild after a "not yet", or the first new piece. Until it exists, a thread installing from its own copy can remove packages the other threads use.
7. **Each thread's saved tools folder.** This is only a path written in the brief.

### Before the first *new* piece thread (not needed for the step 18 reviews)
- **The Notion link from a piece's row to its post's row.** A new piece thread creates its row at item 3.
- **A re-check of the frame and sheet tools.** The tool fixes were committed (9a355c8), but I found no report of the "then checked again" re-check. Run it before a thread captures frames, if it hasn't been run already.

### Can wait
- The Parked status (see issue 7); add it when you first say "park it".
- "Made with it" limited to approved pieces (Libraries removes the four unapproved links).
- Trying Next's live preview inside a thread's own copy, and how many preview slots there are. Step 5 already says a slot is needed only while a server runs.
- The terrain's "(round 2)" title fix (in its next version).
- Libraries' lab pages getting their own copies of the terrain code. Do it with the import refusal if that also covers lab pages.
- Putting the round number on the page automatically (it can be typed by hand until then).
- Library catalogue items: "proven in a piece" overstated; Sonar's record listing textmode.js and d3. **Notion tags are at 99 of 100**, so Libraries' next new tag will fail; it isn't urgent, but it will come up soon. Whether the "Rank" column is an acceptable exception to one-to-one is still your open question.

---

## 4. Does the rewrite plan still fit?

**Yes:** one writer rewrites every instruction document once from this page, each rule gets one home, and a fresh agent then cold-reads them. It's the right plan, and the walkthrough has given it a complete page to write from. Four conditions:
1. **Inputs:** the process page, plus the step evaluator reports for the details, copied somewhere permanent first (issue 3a). The process page wins over any old brief text (issue 3b).
2. **Afterwards, the process page is frozen** (issue 2). Otherwise it becomes the second home of every rule.
3. **Memory is in scope** (the page header already lists it). Memory keeps only notes about you and how you work. A note that describes the process goes. That includes "republish" in showcase-artifact-per-component, the "main thread" in output-is-video-not-code, making-worktree-workflow, and project-name-and-threads. never-archive-threads-unasked already has the self-closing exception and is fine.
4. **The cold read** should walk through, on paper only, as you asked (no test run):
   - a new paste;
   - a post with several pieces;
   - a "not good enough";
   - a "good, but change X";
   - a step 18 thread picking up again.

   It should also confirm that every command the briefs name exists, since some tools are being built at the same time. Only one agent edits the docs while this happens.
