# Evaluation: step 19, "Lessons, tools and shared files between pieces"

Independent evaluator, read-only, 2026-12-03. Nothing was edited, committed or sent. Notion wasn't opened.

**Read:** NOTES.md "The process, step by step" in full (steps 1–18, the piece thread's brief, "Tool changes for Main") and the sections above it on piece threads; briefs/piece.md, briefs/README.md, briefs/main.md, the relevant parts of briefs/libraries.md and DEFINITION.md; scripts/README.md; the earlier reports step-5-eval.md (in full) and docs-structure-eval.md (its lessons and shared-files parts).
**Checked in the project:** every import between piece folders; `app/globals.css` (its sections); `package.json` and the lockfile; `.claude/launch.json`; `next.config.ts`; `components/ui/` and `lib/`; the worktrees' `node_modules`; the git history of `globals.css`, `package.json` and `scripts/`; the uncommitted changes in the main folder; the Lessons sections in the toast, terrain and butterfly concept files.

---

## Verdict in one place

**Right in direction, not yet complete enough for ten threads at once. Agree it with six changes.**

The three ideas are sound: lessons are written as checks, Main curates them, and pieces copy code instead of sharing it. But I found six gaps:

1. **Lessons only travel at the end.** A thread that stalls, gets parked or runs out of room never sends its lessons.
2. **Threads have nowhere durable to keep their own tools.** Three of the five threads lost theirs.
3. **The install queue, as described, would break things.** Every worktree shares one `node_modules` folder, so an install run from a worktree can remove other threads' packages.
4. **Shared scripts get edited in the folder every thread runs them from.** Six are half-changed there right now.
5. **Main and Libraries both claim the library catalogue.**
6. **Nothing stops pieces importing each other's code.** It is happening today.

On ownership: **Main should stay the owner, but most changes should stop needing an owner at all.**

---

## 1. Is it right and complete for many threads at once?

### Lessons

**What works:**
- Lessons written as checks, each tagged with the step that missed it.
- One curator.
- A cap of about 10, with lessons deleted once a step or tool enforces them. piece.md already says this. Main's description of step 19 leaves the pruning out; keep it.

**Problems:**

- **"Only at the end" loses lessons.** Step 10 sends them with the final result, and a rejection sends "what the checks missed". But the five paused pieces show the real pattern: threads stop without approval or rejection (cut off by usage, parked, waiting). Their lessons sit in concept files that nobody harvests.
  - **Fix:** a lesson travels with every message the thread already sends Main: each round's review hand-off (step 9's details) and every verdict.
  - Each concept file keeps a short "Lessons to send" list. Main reads it whenever a piece is parked or lost.
  - No new message type is needed.

- **"Urgent" isn't defined, and there's no way to reach running threads.** Define urgent as one of these:
  - something that can freeze the app or lose work (the Liquid Charts freeze);
  - a shared tool giving wrong numbers without saying so (the capture clock that ran 2% fast);
  - a mistake every running thread is about to make this week.

  For urgent ones, Main messages every thread whose status is Making, not only the one that sent it. Everything else waits for the next round's read of the list.

- **Lessons in the brief vs a separate file.** Use a **separate file**, `docs/briefs/lessons.md`, linked from piece.md.
  - The brief is the text the user agreed ("I'm happy with the brief now"). If Main edits it every time a lesson arrives, it quietly drifts from what was agreed.
  - Ten threads would also be reading a file that changes under them.
  - A lessons file has one job, is easy to prune, and git keeps the deleted ones.
  - It has three short sections:
    - process checks (up to about 10);
    - measuring and capture traps (H.264 colour, half-pixel canvases);
    - code traps (StrictMode, Motion's `animate`, Paper's async mount).

  A library's own quirk goes to its catalogue entry, which the thread reads at step 4 anyway.

- **The list should start almost empty.** Of today's 10 lessons, about 8 are already enforced by agreed steps or tools:

  | Lesson | Already enforced by |
  |---|---|
  | 1, by-eye numbers | step 3: "measured, estimated or invented" |
  | 2 and 4, rest and hover | step 3's stretch list and step 6's evidence |
  | 3, a steady clock | the frame tool's real-rate resampling |
  | 5, random ranges | step 3 |
  | 6, boosted copies | the sheets tool's automatic boost |
  | 7, measure by script | step 3 |
  | 8, contradicting reviewers | step 6's freeze rule |

  Only 9 (H.264 colour) and 10 (whole pixels) remain, and those are capture traps, not process lessons. When the brief is rewritten, retire them in the same commit. Otherwise every thread spends each round writing "one line per lesson" about checks the method already forces.

- **Lessons piling up or contradicting.** Give each lesson:
  - the date and the piece it came from;
  - the step that missed it;
  - replica, remix or both. A lesson like "copy the clip's map" is wrong for a remix's feel.

  When a new lesson conflicts with an old one, the one with frame evidence wins, and the loser is deleted, not kept as "it depends". At the cap, a new lesson gets in only if Main merges two, or turns one into a step or tool change.

- **A lesson that needs a step changed is the user's call.** The steps are agreed with the user. "Written as a check" covers adding a check; it doesn't cover changing how a step works. That needs a one-line question to the user in the main thread. Today nothing says so.

- **Who prunes, and when.** Main, at the moment it adds a lesson (the cap forces a look) and whenever a tool fix lands ("this retires lesson N").

### Tools

- **Threads need tools now, and Main may be busy.** This has already gone wrong.
  - The toast, terrain and butterfly concept files all say their measuring scripts lived in a session scratch folder: "rebuild them from this", "temporary", "scratch files, not in the repo".
  - Only the terrain's were rescued, by Main, after the fact (commit 68c4951).
  - **Fix:** a thread writes its own tools into a folder it owns and that's in git, such as `scripts/pieces/<piece>/`. They survive a lost session and a cleaned-up worktree, and Main can see them. The thread uses them straight away and waits for nobody.
- **"What's reusable" as a rule rather than a judgement call: the rule of two.** A tool is promoted to `scripts/` when a second piece needs it, or when a step requires it for every piece. Until then it stays in the piece's folder. Promotion means Main (or a helper) generalises it, gives it an npm command and a row in scripts/README, and tests it on an existing piece, as scripts/README already asks.
- **A bug in a shared tool.** The thread tells Main, and meanwhile works from a patched copy in its own folder, never the shared file. Missing today: **who tells the other threads that their earlier results were wrong?**
  - The capture-clock fix (fc35337) changed every 60 fps capture by 2%.
  - Main's fix note should say which outputs were affected. If any thread now in Making used them, that's an urgent lesson (above).
- **Shared scripts are being edited in the folder everyone runs them from.**
  - At the time of reading, six scripts in the main folder had uncommitted changes: `frame-sheets` (+832 lines), `ref-frames`, `reference`, `piece-frames`, `pair-frames` and `stack-edges`, 732 lines added in all.
  - Every thread runs its scripts from that folder. So a thread running `frames:ref` right now runs code that hasn't been finished or tested.
  - **Fix:** tool changes are made and tested in their own worktree, then fast-forwarded in one go, like a piece's code.

### Installs (the automatic queue)

The direction is right. It also restores the user's own decision (DEFINITION: "any thread can install free packages", option B). But the queue isn't built yet, and README still says "message the main thread first and wait for its go". It needs these rules, or it will do damage:

1. **Never install from a worktree.**
   - The piece threads' worktrees link to the main folder's `node_modules` (four of them, checked).
   - Recent npm installs whatever the local package list says and **removes anything not on it**. A worktree whose package list is behind master would delete packages other threads installed, for everyone, at once.
   - Installs run in the main folder, on master.
2. **One small script does the whole thing under the lock,** for example `npm run add -- <pkg>@<exact version>`. It:
   - takes the lock;
   - checks the main folder is on master with a clean package list;
   - installs with exact pinning;
   - commits only `package.json` and the lockfile, by name;
   - releases the lock;
   - prints the line to send Libraries for the catalogue.
   - A stale lock (older than about 10 minutes) is reported, never deleted by force.
3. **The same lock as heavy jobs.** An install halfway through an export or a recording can break it, because esbuild reads `node_modules`. One lock, or installs wait for heavy jobs.
4. **Add, never bump or remove.** Two pieces needing different versions of the same package: the second uses an npm alias (`pkg-v2@npm:pkg@2.x`) rather than moving the first.
5. **shadcn counts as an install.** `npx shadcn add` installs npm packages and can write CSS variables into `globals.css`. It goes through the same script and lock.
6. **Libraries is the biggest installer.** Most `package.json` commits so far are Libraries trying libraries (`app/lab/`), so the queue covers it too.
7. **Known, not urgent:** 24 of the 74 packages are on `^` ranges, including `motion`, `nuqs` and `next-themes`, despite the "pin exact" rule. The lockfile holds them for now. Main can pin them once, to the versions already installed, which changes nothing that runs.

### globals.css and shared UI

- **`globals.css` (599 lines) mixes three owners:**
  - the shadcn theme;
  - Libraries' lab blocks and the `dots-swarm/ui.css` import;
  - token blocks for about 20 pieces, including all five recent ones.

  Every export compiles it, so any edit reaches every piece's page.

  The new rule (new pieces keep their own CSS file; no new blocks) is right. Two things are missing:
  - A piece's own CSS file can't add Tailwind theme colours. Pieces use CSS variables directly, or `bg-[var(--x)]`. Say so, or threads will reach for globals.css.
  - Existing pieces' blocks: let the piece's own thread edit **its own block** through the normal git route, rather than "send Main the edit". It's a one-block change only that thread understands, and routing it through Main adds a hop for nothing. Move a block into the piece's own file only when that piece next changes anyway, since moving it means re-checking.
- **`components/ui/`:** adding a new shadcn component is safe (a new file, through the install script). Editing an existing one changes every page using it, so that stays Main's. Pieces rarely need these: a piece's controls are drawn to match the clip.

### Code shared between pieces (already happening)

| Who imports | From where |
|---|---|
| Sonar (`sonar-field.tsx`) | the terrain's `noise.ts` (`hash`, `simplex`) |
| Butterfly (`tracked-butterfly.tsx`) | the terrain's `noise.ts` (`hash`) |
| Libraries' two terrain comparison pages | the terrain's `round-1/` and `noise.ts` |
| Libraries' d3 lab | the ASCII field's `simplex.ts` |

There are also two separate noise implementations: the terrain's and the ASCII field's.

- **Copy, don't share.** Copying the files byte for byte changes nothing anyone can see, so Sonar and the butterfly need no re-check and their reviews aren't disturbed. It matches "pieces copy, never edit" and "approved code is locked".
  - I'd not create a shared `lib/` for helpers: pieces are finished artworks, not a product, so a duplicated 100-line noise file costs nothing, while a shared one can quietly change an approved piece.
- **Make it enforced, not remembered:** the export step refuses a piece that imports from another piece's folder. That's about 10 lines in `export-piece.mjs`, and it's exactly the kind of tool that lets a lesson be retired.
- Libraries' comparison pages importing the terrain's `round-1/` are lower stakes, but they mean the terrain's thread can't tidy its own folder. Libraries copies them too.

### Main as a bottleneck

The main thread is where the user and Claude plan the lab together. As described, step 19 sends it every lesson, every tool promotion, every tool bug and every shared-file change, from up to ten threads. That fills its context with tool work (this session is already very long), and threads queue behind the user's conversation.

**Fix: Main decides, background helpers do the work.** This is the same pattern as the documenting helper:
- a tool promotion or fix is one background helper working in its own worktree, which reports back in a line;
- lessons arrive batched inside messages that already exist.

Together with the install script, the threads' own tools folders and the piece-owned CSS, almost nothing needs to wait for Main any more.

### The Libraries thread's role

- **A contradiction.** Step 10, as agreed in NOTES, says Main "adds the piece to the library catalogue". But `docs/libraries/` belongs to Libraries, and so do the catalogue's Notion rows.
  - **Fix:** the piece thread messages Libraries directly at approval ("made with it") and with any library quirk. Main isn't in that loop.
  - The README rule "never write to `docs/libraries/`… during the reshape" is stale: the reshape finished today.
- Libraries is also a shared-file user (installs, its lab CSS in globals.css) and imports piece code. The queue, the CSS rule and the copying rule apply to it as well.

### Other shared things the item leaves out

- **`showcase/export/README.md`** is a table in git that every thread adds rows to. Ten threads appending to the end of one table will collide when they rebase. Step 8 already says the piece's record is the one home for links. Drop the per-thread rows and generate the table from the records, or drop the table.
- **Notion option lists** (only Main edits them) and **OVERVIEW.md** (Main only) are fine as they are.

---

## 2. Should Main keep owning the shared files?

**Yes: Main stays the owner. But shrink what "owning" covers until it's rare, and make the user's "for now" a decision.**

| File | Who changes it | How |
|---|---|---|
| `package.json`, lockfile | **Any thread** (Libraries too) | Only through the install script and lock, in the main folder. Add only. Main alone pins, bumps or removes |
| `components/ui/` | Any thread **adds** a new component | Through the install script. Editing an existing one: Main |
| `app/globals.css` | Each piece's thread edits **only its own block**; Libraries only its lab blocks | Normal git route. No new blocks; theme and imports: Main |
| a piece's own CSS file, `scripts/pieces/<piece>/` | That piece's thread | Its own files |
| `scripts/` (shared tools), scripts/README | **Main**, done by a background helper | In a worktree; tested on an existing piece; one fast-forward |
| `next.config.ts`, `.claude/launch.json`, `tsconfig.json`, `AGENTS.md` | **Main** | Rarely changes; leave alone otherwise |

**Why not the alternatives:**
- **A separate "Tools" thread:** tool work comes in bursts, and a thread sits idle between them. It would still need Main for anything the user must decide. And the user already feels the rules have too many moving parts. A background helper costs nothing between jobs.
- **Libraries taking it on:** its job is the catalogue, and it is itself the heaviest installer and globals.css user, so it shouldn't police itself.
- **No owner at all:** `scripts/` is run by every thread from one shared folder and quoted by every brief. It needs one keeper of its flags and tests. The uncommitted half-changes found today show what happens without one.

---

## 3. Hidden decisions, and what the user should be told

**Judgement calls being made without the user (most are fine once written down):**
1. **What counts as a lesson, and how it's worded as a check.** Main does both, and the check then shapes every thread. Fine, as long as a lesson that changes an agreed step goes to the user.
2. **Deleting lessons** once "enforced": fine, silently.
3. **What "urgent" means:** use the definition in section 1.
4. **What's reusable as a tool:** the rule of two makes this mechanical.
5. **Turning the user's review words into "taste" in NOTES.** This steers every remix's feel. Record the user's exact words with the piece's link, and no paraphrased rules. Otherwise Main's reading of one review becomes a standing rule.
6. **Whether a tool fix means re-checking past work** (the 2% clock fix): Main decides; say which outputs were affected.
7. **Who adds "made with it":** Main, according to NOTES; Libraries, according to who owns the files. Resolve it in favour of Libraries.
8. **The `^` versions** on 24 packages, and two pieces wanting different versions of one package (npm alias).
9. **Shared-file ownership "for now":** an open question the user asked to understand before deciding (NOTES, 2026-12-03).

**Tell the user (two things, once):**
- **The shared files decision:** "Main keeps the few setup files; threads install and style their own pieces themselves through an automatic queue; tools are fixed by background helpers. Is that OK as the permanent answer?" It's their open question.
- **Lessons that would change an agreed step come to you as a one-line question;** everything else Main handles silently.

Nothing else needs telling. Copying the terrain's code into Sonar and the butterfly changes nothing they can see.

---

## 4. Ranked recommendations

1. **Build the install script and lock before any new thread starts, and never install from a worktree.** The shared `node_modules` makes a worktree install able to delete other threads' packages. Share the lock with heavy jobs; route shadcn through it; include Libraries.
2. **Give each thread a tools folder in git** (`scripts/pieces/<piece>/`), promote by the rule of two, and **make shared-tool changes in a worktree**, tested, then fast-forwarded. Never leave half-edited scripts in the main folder, as is the case today.
3. **Lessons ride on every existing message to Main** (each round's hand-off, each verdict), not only the final result. Concept files keep a "Lessons to send" list for Main to collect from parked or lost threads. Define "urgent", and send urgent lessons to every thread in Making.
4. **Move Lessons into `docs/briefs/lessons.md`** (process checks up to about 10, capture traps, code traps), tagged with step, date, and replica, remix or both. **Retire the eight already-enforced lessons at the rewrite.** Anything that changes an agreed step goes to the user.
5. **Copy the terrain's `noise.ts` into Sonar and the butterfly** (and Libraries' pages), **and have the export refuse cross-piece imports.**
6. **Piece threads message Libraries directly** for quirks and "made with it". Remove Main from that loop and fix NOTES step 10's "Main adds the piece to the catalogue".
7. **globals.css:** no new blocks; each thread edits only its own existing block itself. State the Tailwind-tokens limit of a piece's own CSS file.
8. **Main delegates tool and shared-file work to background helpers,** keeping the main thread for the user.
9. **Drop or generate `showcase/export/README.md`'s table,** since the record holds the links.
10. **Put the ownership question to the user** with this recommendation, so "for now" becomes a decision; pin the 24 `^` versions in one commit.

**Verdict: agree step 19 with changes 1–6 at least.** Without 1 and 2, running many threads at once will break packages and tools. Without 3 and 4, the lessons list will either miss what the stalled threads learned or grow into a list nobody follows.
