# The plan right now: evaluation

Independent evaluator, read-only, 2026-12-03 (about 17:00). What I read: OVERVIEW.md (the plan), DEFINITION.md, NOTES.md (the last three sections), every brief, the two earlier reports (`threads-eval.md`, `libraries-fields-plan.md`), the five concept files, `launch.json`, `next.config.ts`, `app/globals.css`, git log and worktrees, the app's session list, settings and usage.

**Making's handover landed while I was reading** (commit `4e498a6`, 16:47). It contains `docs/briefs/piece.md` (151 lines), a handover section in each of the five concept files, `scripts/README.md` and the butterfly mask script. Making's worktree is clean, so nothing it wrote is stranded. I've judged the plan with the handover in hand.

---

## Verdict

**Yes, the plan is sound.** You're right that it's more solid. The order is right, and Making wrote down what it knows before retiring, which was the biggest risk. The handover is good. The butterfly's has an 11-step "what's left" list with measurements, and `piece.md` carries over the Lessons, tools, traps and shared-file rules.

**But it has one real ordering mistake, and it's missing one constraint that matters more than any technical one.**
- **The ordering mistake:** Main updates the briefs *last* (step A5), after the threads are open. A new thread reads DEFINITION.md, CLAUDE.md and the README first. Today they all say "Making" and "review in the main thread", and the README says "if a brief and DEFINITION.md disagree, DEFINITION.md wins". So a new piece thread would be told to send its review to Main and to tell Making about shared files. The rules have to change before the first chip, not after.
- **The missing constraint is your usage allowance, not the computer.** You're on the **Pro plan**. Right now the 5-hour window is **55% used** and the weekly limit is **66% used, with 5 days until it resets**. Extra usage is off. A piece thread that builds runs blind-study subagents and repeated reviewer gates (the toast stack ran nine). Several of those at once will empty the 5-hour window in well under an hour. When the limit hits, **every thread stops at the same moment**, halfway through whatever it was doing.

---

## 1. Ranked recommendations

1. **Update the rules before opening any thread (move A5 to before A3).** The minimum:
   - **DEFINITION.md:** "Making" becomes piece threads. Reviews happen in the piece's thread. Close "Pace".
   - **CLAUDE.md:** "goes In review in the main thread" becomes "in its own thread" (two places).
   - **README.md:** the thread table, ports, shared files and the git rule (rank 5).
   - **`piece.md`:** fill in its TODO block. A thread that reads "TODO (main thread)" will improvise or stop to ask.
   - **`libraries.md`:** "Making" becomes "the piece thread, by its session ID".
   - **`inbox.md` step 5:** "message Making" becomes "make a chip". Until this changes, the Inbox's next replicate or remix goes to a retired thread.

   **Why:** threads believe their written rules over anything they're told, and the written rules currently point at Making and at Main.

2. **Treat your usage allowance as the real cap.** You don't have to cap threads, but give them a budget:
   - Before opening a building thread, Main checks usage (it has a tool for it).
   - **Above ~70% of the 5-hour window, or ~85% of the week, don't open new building threads.** Let the open ones finish.
   - Review-only threads (toast, terrain, Sonar) are cheap and can always open.
   - Building is what costs: the butterfly and the deck.

   **Why:** at 66% of the week with 5 days left, two pieces building at once could use up the rest of the week. When the limit hits, every thread stops together, the same as a crash.

3. **Don't wait for your shared-files decision to start.** Open the three review threads first: they only change a status line and a Notion row. Use the shared-file rules Making wrote in `piece.md` as the interim rules: edit only your own block, pin packages, commit shared files on their own, tell Main. Decide the owner before the butterfly and deck start building. My recommendation is still Main, as the earlier report said.

4. **Make the test chip a throwaway, and test more than folders.** One 2-minute chip that checks:
   - (a) `change_directory` to the main folder, then writing and deleting a scratch file there. Does the guard still block it?
   - (b) starting a dev server from `launch.json`;
   - (c) a git commit by path works (on a scratch branch, or a dry run);
   - (d) Notion reads work;
   - (e) project memory reaches it;
   - (f) the result, reported to Main by session ID.

   **Why:** today **every** lab thread (Libraries, Making, Lab Inbox) actually runs in a worktree, despite the README saying "work in the main folder". This test decides how every piece thread works.
   - **If it fails,** building threads can't preview unfinished work without committing and fast-forwarding master first, because the Next app only runs from the main folder.
   - **A fallback worth trying:** you start a new session yourself in the main folder (not from a chip) and paste the chip's prompt. That's the same one click, done a different way.

5. **One git rule for many threads in one folder:** commit with `git commit -m "…" -- <your files>`, never `git add` then `git commit`.
   - **Why:** all threads share one staging area. If thread A stages a file and thread B runs a plain `git commit`, B commits A's file under its own message.
   - Also: if git says another git process is running (`index.lock`), wait 10 seconds and retry. Never delete the lock.

6. **Keep piece threads out of `docs/libraries/` and the 📚 Libraries database while the reshape runs.**
   - Library files aren't being renamed: the plan says don't, and I checked. What changes is the fields inside them (`url` becomes `link`, `status` becomes `tried`, "When to reach for it" goes) across ~270 files.
   - Piece threads only *read* those files, so mixed shapes mid-reshape are harmless.
   - The risk is writing. `piece.md` says "library quirks go in the library's entry". If a piece thread edits an entry while Libraries is rewriting it, one edit wipes the other, or Libraries sweeps the half-edit into its commit.
   - **The rule until the reshape ends:** piece threads put library quirks in their concept file and message Libraries, and only Libraries writes there.

7. **Protect the files that can break everything at once: `app/globals.css` and `package.json`.**
   - Every dev server and every export compiles `globals.css`. One thread's half-finished edit breaks all ten previews at once.
   - Two `npm install`s at the same time in one folder can corrupt `node_modules`. On Windows, a running dev server can also lock files and make an install fail.
   - **Rules:**
     - make each edit to these two in one go and commit it straight away;
     - **only one install at a time,** announced to Main first;
     - **new pieces keep their colour tokens in their own CSS file,** not `globals.css`.
   - The butterfly already imports `hash` from the terrain's `noise.ts`. Pieces must copy another piece's code, never edit it, or a later export of the terrain changes.

8. **Give every piece thread a home in the files.** `piece.md` has no `thread:` line in the concept file and no row in the README's session table.
   - **Add a `thread: local_…` line** to each concept file. Libraries can then reply to it, Main can find it after a crash, and a lost thread can be replaced from its file.
   - **Add a "Next step:" line, rewritten at every commit,** so a replacement thread knows exactly where to pick up.

9. **Lessons flow back through one writer.** Two threads editing the Lessons list in `piece.md` at once will clash. A piece thread writes its lesson in its concept file and messages Main. Main adds it to `piece.md` and keeps the list to about 10. Running threads pick it up because `piece.md` already says "read before every round". This was in the earlier report; `piece.md` doesn't say it yet.

10. **Main owns OVERVIEW, and builds it from the concept files.** Piece threads never edit it, because it's one shared file. When opened, Main reads every concept's `status:` and `thread:` line and rewrites "Waiting on you". Your own live list should be the Notion "In review" view, not OVERVIEW.

11. **Notion: one writer per database at a time.**
    - **The References database:** adding a new choice to a multi-select means re-listing every existing choice, and any choice left off is deleted (inbox brief). Only the Lab Inbox adds new Author or Libraries choices. Piece threads only set Status and "Made", which use existing choices.
    - **The 📚 Libraries database:** only Libraries touches it during the reshape.

12. **Review threads open cheap.** The chip for toast, terrain or Sonar says: "show the artifact beside the reference first. Read the full brief and the concept file only if the verdict is not good enough." On "good enough" the thread needs about five lines of work. Opening three full threads to hear "yes" would spend 50–80k tokens each for nothing.

13. **Inbox chips, two checks before they go live:**
    - the Lab Inbox can actually make chips. Nobody has checked; test it with its first real one;
    - its chip text names the slot (port) and the concept path.

    If the Inbox can't make chips, it asks Main, and Main makes them.

---

## 2. What must be true for 5–10 piece threads at once

**The computer.** It has 32 GB of memory, with about 10 GB free right now. The Claude app's processes are already using about 6.6 GB.
- Each `next dev` server takes roughly 0.5–1.5 GB, each extra session about 0.3–1 GB, and each headless capture browser more.
- Ten building threads, each with its own dev server, would run out of memory. Windows would slow to a crawl, and the app could fall over and take every thread with it.

**The rules:**
1. **Port slots, not a port per piece.**
   - Add `next-dev-piece-a` (3040) up to `next-dev-piece-f` (3090) to `launch.json` before any chip opens. `next.config.ts` already gives each port its own build folder.
   - A thread uses the slot named in its chip and writes it in its concept file. Slot 3020 (Making's) is freed when Making retires.
2. **No more than 3 or 4 dev servers running at once.**
   - Stop yours when you aren't looking at the piece.
   - Captures (`frames:piece`, the gate) run headless and don't need one.
   - Review-only threads need none at all.
3. **One heavy job at a time.** Only one thread at once runs a capture batch, an export or an install. The others wait a minute.
4. **The probe stays absolute.** Nothing shows WebGL in the browser pane that `npm run probe:gl` hasn't passed. One freeze takes down every open thread at once, so with ten open, a freeze costs ten times as much.
5. **Main folder if the test passes; otherwise worktrees** with the rebase and fast-forward routine, which `piece.md` already describes. Don't mix: decide once from the test.
6. **Commit discipline:**
   - commit by path (rank 5), and commit at every step;
   - never stash, reset or check out other threads' files;
   - everything is on master before a review, because the export reads the main folder;
   - nothing is left uncommitted before you archive a thread. Archiving deletes its worktree. Auto-archive is off, which is good.
7. **Crash recovery:**
   - after a crash, Main lists the sessions, and you reopen each one and say "carry on";
   - each thread re-reads `piece.md` and its concept file's "Next step:" line;
   - lost messages are recovered from the statuses in the files, which Main re-reads.
8. **Your attention.** A cap on reviews waiting, not on threads.
   - Ten threads means up to ten reviews landing in one evening, each in a different thread.
   - The Notion "In review" view is your queue, and the threads' titles end in "· in review".
   - Suggest one rule: **no more than 3 pieces waiting on you.** A thread that finishes while 3 are waiting holds its hand-off.

---

## 3. Main's checklist, now that the handover has arrived

1. **Check the handover is complete.**
   - Making's worktree is clean, and `4e498a6` is on master. Both checked.
   - Ask Making one question: is anything it knows still only in its transcript or memory (its memory notes on worktrees and measuring)? It answers with file paths.
2. **Fill in `piece.md`'s TODO:**
   - main folder or worktree (pending the test);
   - the slot's port;
   - commit by path;
   - the `thread:` and "Next step:" lines;
   - lessons go through Main;
   - library quirks go to Libraries during the reshape;
   - the usage budget;
   - who to message.
3. **Update the rules:**
   - DEFINITION.md, CLAUDE.md (two places), README.md (the table, ports, interim shared-file rules, the git rule);
   - `inbox.md` step 5, `libraries.md`, `main.md`;
   - `launch.json` slots;
   - NOTES.md (dated).

   Commit each by name.
4. **Send the test chip.** Record the result in NOTES.md, and set main folder or worktree in the README and `piece.md`.
5. **Retire Making.** It confirms nothing is uncommitted and its dev server is stopped. You archive it.
6. **Open the three review chips** (toast, terrain, Sonar), each with the light prompt (rank 12).
7. **Ask you who owns the shared files** (recommendation: Main), then **open the butterfly and deck chips**, checking usage first.
8. **Rewrite OVERVIEW** from the concept files' statuses and thread lines, and add the Notion "In review" link.
9. **Tell the Lab Inbox chips are live.** Its next replicate or remix is the real test of an Inbox chip.

---

## 4. Where the plan departs from the earlier reports

| Departure (your decision) | Sound? | Why |
|---|---|---|
| **No cap on threads** (the earlier report said 2) | **Yes, as a principle.** | The safety risks have fixes (section 2). The real limit is your Pro allowance and your attention, so cap by budget and by reviews waiting, not by a thread count. |
| **The butterfly and the deck go to new threads,** not finished by Making | **Yes, now.** | Making's handover is detailed enough that a fresh thread loses little. The deck hadn't started round 2 anyway. One gap: the butterfly's measuring scripts were scratch files and are gone, so the new thread rewrites them (the handover says how). |
| **The three pieces in review are reviewed in new threads,** not in Main | **Yes, if opening them is cheap** (rank 12). | A "no" then lands straight with the thread that fixes it, and they're a low-risk first trial of reviewing in threads. |
| **Who owns the shared files waits** until you've seen Making's list | **Yes,** with `piece.md`'s interim rules. | It only has to be settled before a thread *builds*. Making's list is now in `piece.md`, under "Shared files". |

---

## 5. What you may be getting wrong

1. **"10 threads at once" collides with your plan, not with the setup.** On Pro, with 66% of the week already used, ten building threads isn't reachable this week, and probably not on Pro at all. That isn't a reason to cap threads. It's a reason to expect them to queue on usage, and to start the cheap review threads first.
2. **More threads isn't more speed for you.** Each finished piece still needs your eyes in its own thread. The bottleneck moves from Making to your reviews, so watch the "In review" queue rather than the number of threads.
3. **Leaving the brief updates to the end would send the new threads back to the old way.** Their written rules beat anything in a chip's prompt. Update the rules first, then open threads.
4. **"Work in the main folder" isn't actually true for any thread today.** All three run in worktrees and work around it. The test chip isn't a formality: its result decides how every piece thread works.
