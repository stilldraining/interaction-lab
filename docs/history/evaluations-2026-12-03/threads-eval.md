# One thread per piece: evaluation

Independent evaluator, 2026-12-03. Read-only. Sources: DEFINITION.md, NOTES.md (end), OVERVIEW.md, every brief, the toast-stack concept file, the butterfly and deck concept files, `.claude/launch.json`, `next.config.ts`, the export and serve scripts, git log and worktrees, the app's session and settings tools.

---

## 1. Verdict

**Yes, it's better, if four conditions are met.** It fixes the two things that hurt most today: Making's huge, aging context and the relay of reviews through Main. It doesn't fix the main quality problem (the reviewer says yes and you say no). That came from what the review gate was shown, not from how the threads are arranged.

**What gets better**
- **Fresh context per piece.** Making is at about 1,400 messages over five pieces, so its memory of each piece has been squashed many times. A piece thread holds one piece, and its concept file already has the whole history (the toast stack's runs to 730 lines). Nothing is lost by starting fresh, because the file is the memory.
- **Reviews happen where the work is.** Today your words go from you to Main, then by message to Making. Messages have been lost in crashes, and Main has to re-explain. In the piece thread the maker hears you directly.
- **One stuck piece no longer blocks the rest.** Today the butterfly holds up the deck and the toggle variant.
- **The same per-piece cost, or less.** A new thread spends roughly 50–80k tokens reading its brief and concept file. Making's long thread re-sends a big, compacted context on every turn. Two threads at once use your allowance faster per hour, not more per piece.

**What gets worse, and the fix for each**
| Cost | Why it matters | Fix (in the design below) |
|---|---|---|
| **One click per piece** | Main and the Lab Inbox can't start a thread themselves. They can only make a one-click task chip that you press. | Accept it. The click happens at the moment you answer "replicate" or "remix", in the Lab Inbox where you already are. |
| **More places to look** | You said you want to talk mostly to one place. This makes it 2 + however many pieces are open. | A cap of 2 piece threads, a "Pieces" section in the sidebar, each thread's title showing its state, and a "waiting on you" list in Main. |
| **Lessons don't carry over on their own** | Making learned things across five pieces that are only in its transcript (its memory note says its compare method "cost most of a session to work out"). | Making writes down everything it knows before it retires. Lessons get one home, the piece brief, kept by Main. |
| **No owner for the shared files** | Making owns `package.json`, `globals.css`, `components/ui/`, `launch.json` and the export step today. | Main takes them over. |
| **More crash risk** | One bad WebGL shader freezes the whole Claude app, so it takes down every thread at once. Two threads previewing makes that more likely. | Keep the probe rule as it is, and keep the cap at 2. |
| **Main's quality checks drop out** | After every review round, Main checks the lesson was added, the new difference list committed and the verdict log updated. | The piece thread sends Main one line after each of your verdicts, and Main does the check. You're not involved. |

---

## 2. Recommendations, ranked

1. **Do it, with a cap of 2 piece threads open at once.** A piece that's In review still counts until you've given your verdict, so reviews can't pile up. (This also answers the open question "Pace: one at a time or several?" Make that choice on purpose.)
2. **Before retiring Making, have it write down everything it knows.** That's the biggest risk in the whole change.
3. **Run a 5-minute test before anything else:** start one throwaway chip and see whether it can work in the main folder (details in 3b).
4. **Lab Inbox makes the chip** as soon as you say replicate or remix. The piece thread starts its blind study right away, while Libraries does any comparison.
5. **Main takes over the shared setup files and the Lessons list.** Piece threads touch only their own piece.
6. **Each concept file records its thread** (`thread: local_…`), so any thread can message it, and a lost thread can be replaced from its file.
7. **Let Making finish the butterfly,** and review it inside Making as a dress rehearsal for the new way. The deck becomes the first true piece thread.

---

## 3. The design

### 3a. Who starts the piece thread, and how
- **Lab Inbox makes a task chip** (`spawn_task`) when you answer replicate or remix. You click it, and the piece thread starts.
  - Making itself was started from a chip by Main on 2026-12-02 and has run fine since, so this path is proven.
  - Chips from the Inbox will sit nested under Lab Inbox in the sidebar.
  - *Verify:* the Lab Inbox has `spawn_task`. It's a desktop-app session like Main, so it almost certainly does, but nobody has checked.
- **If 2 piece threads are already open,** the Inbox sets the concept to To replicate or To remix and makes no chip yet. When a piece thread closes, it messages the Inbox "slot free", and the Inbox makes the next chip. If that message is lost, Main notices from the statuses and makes the chip itself.
- **The chip's prompt stays tiny,** because briefs carry only what's agreed:
  > You're the piece thread for `docs/references/<post>/<concept>.md` (replicate | remix). Your slot is A, port 3040. Read `docs/briefs/piece.md` first. The user's own words about it, if any: "…"
- **Not a subagent.** A background agent can't be talked to, so you couldn't review in it. This is the place where "spawn an agent" and "create a thread" are different things.

### 3b. Where it works (worktree, folder, commits)
A chip always opens its thread in a new worktree (a copy of the project under `.claude/worktrees/`). The app's guard then blocks writes to the main folder. There are two ways to deal with that. **Try the first; fall back to the second.**
1. **Move the thread into the main folder.** Every session has a `change_directory` tool that moves it to another project folder. If the piece thread moves itself to `C:\Users\Jack\Documents\Code\ui-interaction-replicator` as its first step, it works like Main and Libraries do today.
   - *Verify with one throwaway chip:* does the guard still block writes after the move, and does the app ask you to approve the folder? In auto mode, inside a trusted folder, it shouldn't ask.
   - If this works, it would also fix the Lab Inbox's worktree workaround.
2. **Making's proven workaround.** Edit in the worktree, commit there, rebase on master, then fast-forward master with `git -C <main> merge --ff-only <branch>`.
   - With two piece threads, master will often have moved, so "rebase, then fast-forward" becomes routine. That's safe because pieces own separate files.
   - Previews must still run from the main folder. Turbopack refuses the worktree's linked `node_modules`, and `launch.json` already points at the main folder.
- **Either way:**
  - Commit only your own files, by name.
  - Commit work in progress at each step.
  - Before review, everything is on master, because the export step builds from the main folder's files.
  - Before the thread is archived, nothing is left uncommitted. Archiving deletes the worktree.
  - Never push.

### 3c. Ports
- **Slots, not one port per piece.** Add `next-dev-piece-a` (3040) and `next-dev-piece-b` (3050) to `launch.json`, plus `next-dev-piece-c` (3060) as a spare. `next.config.ts` already gives every port its own build folder, so nothing else changes.
- The chip names the slot. The Inbox picks the one not used by an open piece (written in each concept's `thread:` line, see 3e).
- **The export preview (3021) is shared.** It serves the whole `showcase/export/` folder, so every piece shows up there at its own path.
- Making's `next-dev-making` (3020) goes when Making retires.

### 3d. The piece brief (`docs/briefs/piece.md`, replacing `making.md`)
Mostly `making.md`, changed in these places:
- **One piece, start to finish, including your reviews.**
  - It shows you the artifact next to the reference in its own thread.
  - It never asks you for specifics, and never argues with a "not good enough".
  - If you choose to say more, it writes your words down verbatim.
- **Your questions are asked here,** since you're here. Anything about money or an account still needs your clear yes. The thread then sends your words to Main for NOTES.md.
- **Waiting on Libraries:** it does its two blind studies while it waits, and builds nothing until Libraries replies. Libraries replies to the thread's session ID.
- **The Lessons list stays at the top.** It's re-read before every review gate, not only at the start, so a lesson from the other piece reaches a running thread at its next gate.
- **First steps:**
  - name itself "Piece: <name>";
  - file itself under the sidebar section "Pieces";
  - write its session ID and slot into the concept file;
  - set status Making (file, then Notion).
- **Its title shows where it is:**
  - "Piece: Butterfly · making";
  - "· in review" when it's handed over (a blue unread dot appears when that turn ends);
  - "· approved" at the end.
- **What it doesn't own:**
  - shared setup files, shared scripts, the briefs and NOTES.md (Main);
  - the analysis text (the Lab Inbox corrects it in place, as today).
  - It may add new scripts to `scripts/`. A free, pinned install is fine, but only one at a time: check that `package.json` has no uncommitted change first, commit it straight after, and tell Main.
- **It never edits `globals.css`.** The export builds that file into every published piece, so a change would quietly alter how future exports of approved pieces look. Styles stay inside the piece.
- **The worktree and port steps from 3b and 3c,** and the measuring method from Making's memory note (frozen clock, Playwright at the clip's scale, ffmpeg tiles). Memory may not reach a worktree session, so put that method in the brief.

### 3e. Shared files once Making is gone
| What | Owner now | Owner after |
|---|---|---|
| `package.json` and its lockfile | Making | **Main.** Libraries and piece threads may add pinned packages, one at a time, and tell Main. |
| `app/globals.css`, `components/ui/`, `next.config.ts`, `tsconfig.json`, `AGENTS.md`, `.claude/launch.json` | Making | **Main** |
| Export step, `probe-gl`, `frames:*` and the other shared scripts | Making | **Main.** A piece thread may add a new script. Changes to an existing one go through Main, because every piece depends on it. |
| `showcase/`, `app/<piece>/`, `components/<piece>/` | Making | **That piece's thread** |
| Concept status and "What we made from it" | Making, or Main on your word | **That piece's thread,** including your verdicts |
| Lessons list (`piece.md`) | Making | **Main.** The piece thread writes the lesson in its concept file and messages Main, and Main adds it. One writer, so two threads can't clash. |

Main is the right owner for the setup files: it's always there, does little building, and already owns CLAUDE.md and the briefs.

### 3f. How you know a piece is ready
- **Notion:** a 🎞️ References view filtered to "In review". That's your list.
- **Sidebar:** the "Pieces" section. The thread's title says "· in review", with a blue dot.
- **Main:** OVERVIEW's "Waiting on you" lists each one with a link to its thread. The piece thread sends Main one line when it hands over.

### 3g. What happens on your yes or no
**"Good enough":**
1. Set Replicated or Remixed: the file first, then Notion.
2. Add a line to the Verdict log.
3. Retitle the thread "· approved".
4. Check master has every commit and the worktree has nothing left.
5. Message Main "approved" (for OVERVIEW), and the Inbox "slot free".
6. Tell you it's safe to archive the thread. You archive it, because archiving needs your approval.
- Later tweaks to an approved piece are variants beside it, never overwrites. They can happen in the same thread while it's open.

**"Not good enough":**
1. Write your words verbatim in "What we made from it".
2. Add "reviewer yes, user no" to the Verdict log.
3. Set the status back to Making.
4. Run "After a not good enough" from the brief: fresh blind looks, raise the reviewer's bar.
5. Write the lesson as a check in the concept file and message Main. Main adds it to `piece.md`, then checks the lesson, the new difference list and the log, as it does today.

### 3h. What Main still does
- Direction and planning with you. It owns NOTES.md, DEFINITION.md, the briefs and CLAUDE.md.
- **New:** the shared setup files, the shared scripts and the Lessons list.
- Keeps "Waiting on you" current, and runs the after-round check.
- Collects your taste words from piece threads into NOTES.md.
- Brings back lost threads (below), and makes a chip when the Inbox's "slot free" message went missing.
- **Not reviews any more.** The three already waiting with Main (terrain, toast stack round 3, Sonar) are the exception, see 4.

### 3i. Closed threads and crashes
- **A thread was closed or the app crashed:** open it from the sidebar and say "carry on". It re-reads `piece.md` and its concept file. Files in its worktree survive a crash.
- **A thread is lost or broken:** Main makes a chip, "Continue the piece in `<concept path>`". The new thread rebuilds itself from the concept file, which holds the whole history.
- **Lost messages:** there are fewer hand-offs now, and each one has a backup. The chip's prompt doesn't get lost. Every status lives in the files. Main reads the statuses whenever it's opened.

---

## 4. Migration

**Making's queue**
1. **Butterfly (round 2 half done, wip commit `adcad63`):** Making finishes it, because its context on this piece is fresh. You review it **in Making**, as the first test of reviewing in the piece's own thread.
2. **Deployment deck (round 1 exists, round 2 to start):** the first real piece thread, slot A, as soon as `piece.md` exists.
3. **Toggle drag variant (kaolti):** queued. It gets a chip when the butterfly is approved and Making closes. It's a variant beside the approved toggle, never a change to it.
4. **The 3 reviews already waiting in Main:** finish them in Main. If one is rejected, the rework goes to a new piece thread for that piece, not to Making.
5. **Last signal:** stays parked. It needs your PlayCanvas login. It gets a piece thread when it's unblocked.

**Retiring Making**, after the butterfly is approved:
1. Everything committed and fast-forwarded to master, with nothing left in its worktree (`frosty-liskov-35df5d`).
2. **It writes down everything it knows.** Every working method, trap and half-built tool from its transcript, each in its one home:
   - process lessons → `piece.md`;
   - how to measure → `docs/references/README.md`;
   - library quirks → the catalogue;
   - scripts → `scripts/` with npm commands.
   - Main checks the result before Making closes.
3. You archive it.

**Doc changes** (Main makes them)
- **DEFINITION.md:**
  - "Making" becomes "Piece threads" (one per piece, started from a chip you click, reviews in that thread, at most 2 open).
  - "The threads": remove Making. Main no longer receives reviews.
  - "Only you decide…" now says "in its own thread".
  - "You can tune a piece directly with Making" becomes the normal way.
  - The inbox moment says "starts a piece thread" instead of "passes to the making thread".
  - Close the "Pace" question.
- **CLAUDE.md:** the line "goes In review in the main thread" changes to "in its own thread" (two places).
- **Briefs:**
  - `making.md` becomes `piece.md`.
  - `README.md`: the thread table, new owners of the shared files, the port slots, where lessons go, and "the user talks in the Inbox, Main and piece threads".
  - `inbox.md` step 5: make the chip, apply the cap, the "slot free" message.
  - `main.md`: reviews come out; setup files, lessons and recovery go in.
  - `libraries.md`: "Making" becomes "the piece thread", and comparison results go to its session ID.
- **`launch.json`:** add the piece slots; remove `next-dev-making` after Making retires.
- **Concept template:** add a `thread:` line.
- **OVERVIEW.md**, plus the memory notes `project-name-and-threads` and `making-worktree-workflow` (move the latter into `piece.md`).
- **NOTES.md:** your decision, dated.

---

## 5. Risks, and what you may be getting wrong

1. **"Spawn an agent" isn't what happens.** An agent runs in the background and you can't talk to it. What you want is a new thread, and here that means one click from you per piece. It won't be fully automatic unless the app gains a "start a session" tool, which it doesn't have here.
2. **Getting rid of Making loses knowledge unless it's written down first.** Five pieces of hard-won method live in one transcript. Skip the write-up and the first few piece threads will rediscover the same traps, at your cost in rejected rounds.
3. **This won't make pieces better by itself.** The toast stack was rejected because the reviewer was only shown the clicks, not the resting and hovered stack. That's fixed in the brief, not by thread structure. Expect fresher, faster work and fewer lost messages, not fewer "not good enough"s on its own.
4. **More threads means more to keep track of.** You said you want to talk mostly to one place, and this goes the other way. Keep the cap at 2, and rely on the Notion "In review" view and the sidebar section rather than remembering which thread is which.
5. **Parallel work raises the crash risk.** A freeze from a heavy shader takes every thread down at once. The probe rule must stay mandatory for every piece thread.
6. **The maker is now in the room when you review.** It may be tempted to defend its work or ask "what exactly?". The brief must forbid both. If you do volunteer details, they're written down word for word.
7. **The worktree problem comes back,** this time for every piece. Test `change_directory` first. If it doesn't work, the rebase-and-fast-forward routine works, but it's fiddly and depends on each thread following it carefully.

**Needs checking before you rely on it:**
- Lab Inbox has `spawn_task`.
- `change_directory` moves a worktree session into the main folder and lifts the guard.
- Project memory reaches sessions opened in a worktree (if not, everything a thread needs must be in `piece.md`).
- The Inbox can rename and file its piece threads, or each thread does it to itself with "self". Doing it to itself needs no approval.
