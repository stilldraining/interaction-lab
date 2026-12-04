# Rolling out the agreed process: independent check of Main's order

Evaluator, read-only, 2026-12-03. Nothing was edited, committed, sent or archived, and Notion wasn't opened.

**Read:** NOTES.md "The process, step by step" in full (including "Tool changes for Main" and "The whole process, checked"); whole-process-eval.md; every brief in `docs/briefs/`; DEFINITION.md, OVERVIEW.md, CLAUDE.md, AGENTS.md; `docs/references/README.md` and both templates; every concept file's front matter and Handover; `docs/libraries/README.md` and `libraries.md`; `scripts/README.md`, `export-piece.mjs`, `probe-gl.cjs`; `showcase/export/README.md`; `reference/README.md`; every memory note; the shared rules folder and the parent CLAUDE.md; `.claude/launch.json`, `package.json`, `.gitignore`, `next.config.ts`. **Checked live:** git worktrees and their unmerged or uncommitted work, imports between pieces, open sessions (list only), stale build folders, and whether a Chrome extension is connected.

---

## 1. Verdict on the order

**The order is right: tools, then the rewrite, then the cold read, then the restarts.** The rewrite has to describe the tools as they really are, and the cold read has to check that every command it names exists, so neither can come first. But it's missing a short **step 0** before the tool work, two items that have to be decided before the writer starts, and Libraries in step 4.

Corrected order:

0. **Freeze and tidy the current state** (new, about an hour; section 2, items 1–4): bring the deck's stray work into master, write down where every paused piece really stands, fix two wrong records, and set an interim rule for pastes.
1. **Tool work**, as Main proposed. Two additions: the Chrome check needs a browser actually connected, and the builder updates `scripts/README.md` for the tools it changes.
   - **Running alongside it** (safe, because it touches different things): Main designs and sets up the Notion shape for post rows and piece rows (item 5); Main cleans up memory (section 3).
2. **The rewrite.** The writer gets an explicit file list with a verdict for each (section 4), the order of precedence, and the Notion column names.
3. **The cold read.** Add "a new paste, documented" and "a new paste, replicated" to the four cases. Cover `libraries.md` too.
4. **The restarts.** Include **Libraries**: it's running on its old brief and would act on the butterfly's and deck's publishes in the old way. Rebase each paused thread's copy onto master first.

**What can run in parallel:** the Notion setup and the memory clean-up alongside step 1. **What can't:** the tool builder and the writer can't both edit docs at once (both would touch `scripts/README.md` and the briefs), so keep steps 1 and 2 in sequence.

---

## 2. What's missing, ranked

### 1. The deck's latest work isn't in master (blocks the licensing fix and "publish as it stands")
- **What I found:** the deck thread's copy (`.claude/worktrees/exciting-galileo-14873e`) holds:
  - **one commit that isn't in master** (823bf43, "deployment deck: sheet text for round 2"), which rewrites `components/deployment-deck/piece.json`. It includes the licensing sentence ("…keeps unlicensed code out of the published page");
  - **one uncommitted fix** in `deployment-deck.tsx` (a failing run scheduled timers with a delay of Infinity, which fire at once). That may be connected to the "early reset" known issue.
- **Why it matters:**
  - If Main fixes the licensing line in master first, it conflicts with that commit, or it fixes the old round-1 text while the new text still carries the licensing reason.
  - "As it stands" is ambiguous until someone decides whether the uncommitted fix is part of it.
- **What to do (step 0):** commit the fix in that worktree and fast-forward master, or ask the user whether the fix counts as "as it stands". Then fix the licensing sentence in the round-2 text. Check the "3 known issues" against what the merged code does.

### 2. The current document brief contradicts step 2, and Main still follows it
- **What I found:** `docs/briefs/document.md` (and `main.md`, which points at it) still:
  - splits a post into pieces, writing one file per piece;
  - adds one Notion row per piece;
  - tags each piece (Kind, Looks …).

  Step 2 was agreed 25 minutes after that brief was last edited (commit b1eced7 at 21:19, against 3ae52f9 at 20:55). `docs/references/README.md` line 25 and DEFINITION.md line 36 ("tags to find it by") say the same old thing.
- **Why it matters:** if the user pastes a reference before the rewrite is done, the helper does exactly what they've said "about five times" it shouldn't.
- **What to do (step 0):** one interim line from Main to itself: until the rewrite lands, a pasted reference is documented from the NOTES page's step 2, not from `document.md`. Or tell the user that pastes wait a day. Either way the rewrite replaces `document.md`.

### 3. The paused pieces' records don't say where they really are
- **Butterfly** (`tracked-pixel-butterfly.md`):
  - Its Handover says "round 2, part built, not gated, not exported" and lists steps 1–11 still to do.
  - Git shows four review gates since then (6ff20a4 → a480c40, "gate 4 fixes"), and the thread was cut off.
  - Its front matter still says `status: Making`, `slot: piece-slot-2`.
- **Deck:** `status: Making`, `slot: piece-slot-1`. Its Handover says "finish the self-check, gate, export". Step 18 replaced that with "publish as it stands".
- **Sonar** (`ascii-threat-map-hero.md`): `libraries: [textmode.js, d3 modules, Motion]`, which is wrong (the library evaluator flagged it). Sonar could be approved within minutes of its restart. At step 10 the thread tells Libraries "the libraries it used", so it would add Sonar to textmode.js's and d3's "made with it".
- **Toast stack:** its `thread:` names a session that's gone. Its timings are all "at the clip's 54 fps", which the frame tool now says is really 60. That only matters on a round 4, where step 3 re-measures anyway.
- **What to do (step 0):**
  - Main writes one dated line at the top of each Handover: "Superseded 2026-12-0x: the state is X; the next step is step 18 (review as it stands)." The new brief beating the Handover is then visible in the record, not only in a message.
  - Correct Sonar's `libraries:`.
  - Free the two slots.

### 4. The one approved piece isn't recorded as approved
- **What I found:** `docs/references/kaolti-2119151022014894260/pixel-day-night-toggle.md` has `status: Documented`, but it's the particle toggle, the only piece the user has approved, and the quality bar.
- **Why it matters:** "made with it" is now approved pieces only, and approved code gets marked. Both read the status, so with this status the one approved piece would count as unapproved.
- **What to do (step 0):** set it to Replicated in the file and its Notion row. Use it as the first test of "mark approved code" (for example the git tag) in step 1.

### 5. The Notion shape has to be decided before the writer writes, not after
- **What I found:**
  - 🎞️ References today has **one row per concept**, with columns built for the old process: Looks (a tag), Analysis (path), Media (old stills, on rows from before 2026-12-03), and Status options Analysing / Waiting on Libraries / Documented / To replicate / To remix / Making / In review / Replicated / Remixed (`docs/references/README.md`, "Tags" and "Status").
  - The agreed process needs **one row per post** (step 2: link, author, Folder; no tags) and **one row per piece, linked to its post** (step 4).
  - NOTES puts the link "before the first new piece". But the brief has to name the columns and statuses the threads fill.
- **Why it matters:** if the shape is decided after the rewrite, the brief is stale on day one. That's the copies problem again.
- **What to do:** Main decides the shape alongside step 1 and gives the writer the column names. The decisions:
  - post rows and piece rows in the same database (a "Row" column plus a relation) or a separate Posts database;
  - what happens to Looks;
  - the piece statuses (Making, In review, Replicated, Remixed, Waiting on Libraries if kept, Parked later);
  - what the existing concept rows become.

  Only Main edits option lists. (I couldn't check the live rows: old Still or Media values, mangled Analysis links. Main should look while it's in there.)

### 6. Libraries is left out of the rollout
- **What I found:** the Libraries session is idle but not paused (NOTES), working from `docs/briefs/libraries.md`, which says:
  - "When a reference's thread **publishes** a piece … you add it to `made_with`." The agreed rule is approved only.
  - "Install it pinned", directly. The agreed rule is the install queue.
  - Its own old "Mirror the catalogue to Notion" section still lists the retired fields (Verdict, Licence, Cost …).
- **Also:** `docs/libraries/geist.md`, `motion.md`, `radix-ui.md`, `shadcn-ui.md`, `custom-canvas-dot-field.md`, `custom-motion-card-stack.md` and `paper-shaders.md` carry `made_with` links to unapproved pieces. The library evaluator counted "four"; there are more lines than that.
- **Why it matters:** step 18 publishes the butterfly and the deck. Under its current brief, Libraries would add both to "made with it".
- **What to do:** add Libraries to step 4 (re-read the new `libraries.md`), and to the cold read. The approved-only clean-up and the install queue rule reach it through that brief. Libraries' lab pages importing the terrain's round-1 code (`app/lab/compare/terrain/*`) can wait, as NOTES says.

### 7. The order of precedence will flip the new rules unless it's rewritten
- **What I found:**
  - `docs/briefs/README.md`: "If a brief and DEFINITION.md ever disagree, DEFINITION.md wins."
  - CLAUDE.md: DEFINITION.md is what "every thread works from … and nothing else".
  - DEFINITION.md still carries the old status chain (line 132), tags on documenting (line 36), structure-or-feel marks "kept for the first five" (line 185; step 3 dropped them), and "Plan: libraries-fields-plan.md".
  - The step 3 handover says the thread reads `docs/briefs/piece.md` and "everything else comes from the brief".
- **Why it matters:** any rule left behind in DEFINITION.md overrides the new brief.
- **What to do:** tell the writer the precedence explicitly: the frozen NOTES page settles what was decided, the briefs are the rules, and DEFINITION.md says what the lab is and why (no step-by-step process). Remove "DEFINITION wins" and "nothing else" wherever they appear.

### 8. CLAUDE.md's shared-rule sections contradict the process, and its header invites editing the wrong file
- **The project section:**
  - "Before a piece goes to review, Making compares it frame by frame … fixes the differences: everything for a replica" (that's Making, and no stop rule);
  - "It goes 'In review' in the main thread" (reviews happen in the piece's thread).
- **The shared sections:**
  - "Recreating a UI": write `reference/SPEC.md`; "Repeat until the differences are minor" (the loop again); verify in the built-in browser;
  - Library Stack (nuqs, Magic UI) and Shadcn First, which are already half overridden;
  - "Library catalogue": "If you learn something new about a library … add it to that library's entry" (now a quirk goes to Libraries, which owns the catalogue) and "The inbox matches references" (retired).
- **The header:** "Edit the shared rules, not this file". The shared rules in `C:\Users\Jack\.openclaw\shared\cursor\rules\` (`reference-ui.md`, `shadcn-first.md` …) feed every new project the init script makes. Editing them would change other projects, so they must not be touched. This project keeps its own copy (the init script copies once and never regenerates).
- **What to do (rewrite):** CLAUDE.md becomes this project's own file:
  - drop the "Generated from…" header;
  - drop "Recreating a UI from a reference" and Library Stack;
  - keep only what's still true of ordinary UI (Server-First, and Shadcn First for the controls around a piece);
  - point at the briefs.

  Leave the shared rules folder and the parent `C:\Users\Jack\Documents\Code\CLAUDE.md` (Discord only, no conflict) alone. AGENTS.md: leave it; `next dev` rewrites it.

### 9. The restarted threads load their copy's old CLAUDE.md, not master's
- **What I found:** each paused thread runs in its own copy, 45–89 commits behind master: terrain `adoring-pare`, butterfly `recursing-chaplygin`, deck `exciting-galileo`, Sonar `sleepy-villani`, Libraries `distracted-fermi`, 285 behind. A session loads CLAUDE.md from its working folder when it starts, so those threads hold the old CLAUDE.md in their context. Their earlier turns are full of the old gate-again rules (the butterfly alone ~740,000 tokens of checks).
- **What to do (step 4):** before each re-read message, rebase the thread's copy onto master (the threads' own git route does this). The message says the new brief and CLAUDE.md in the main folder replace anything earlier in the conversation, including the Handover. If a thread still acts on old rules, a fresh card from its record is the fallback. (Step 18 already allows a card for the toast stack.)

### 10. The Chrome check has no browser connected
- **What I found:** no Chrome extension is connected right now. The memory note browser-pane-limits says the user's own browser is **Brave**, not Chrome.
- **Why it matters:** step 8's check would mark every page "not checked in the viewer". The fallback is agreed, but then the check never actually runs.
- **What to do (step 1):** one question for the user: which browser does Claude in Chrome run in (Brave can host it)? Get it connected before the first publish.

### 11. Smaller items the writer and builder need to know
- **The export list** (`showcase/export/README.md`): it's dropped, but `scripts/README.md`, `export-piece.mjs` (line 10) and piece.md all point at it. Its rows are also stale (the butterfly's round 1 says "In review" though it was pulled back). Keep it in `docs/history/` as the record of rounds so far. Copy each piece's links into its record before dropping it.
- **Where saved things live:**
  - `showcase/export/*/` is ignored by git, so the "saved checked page per round" has to sit somewhere that survives a copy being cleaned up, or be published before that.
  - The per-thread tools folder must **not** be ignored by git if it's meant to be kept.
  - The builder should pick both paths, and the writer copies them.
- **Old-style piece files:** `orange-lattice-signals.md` and `violet-glyph-web.md` are piece files with `status: Documented`, made by the old documenting. The new brief needs one line: a piece file that already exists is reused and rewritten by step 3, not duplicated.
- **The templates:**
  - `_template/concept.md` still has `status: Analysing`, `record: light`, `looks:` and an S/F column on every table (step 3 dropped those marks);
  - `_template/post.md` has a Concepts table that documenting no longer fills.

  Both get rewritten.
- **`reference/README.md`** still describes `states/` and `transitions/` and "drop screenshots". Rewrite it to two lines or fold it into `docs/references/README.md`.
- **Old `states/` and `transitions/` folders** in older `reference/x-*/`: they're ignored by git and nothing reads them. Leave them.
- **`.next-3020` and `.next-3030`:** build folders from Making's old ports, about 357 MB. Delete them any time. `next.config.ts`'s comment still says ".next-3020"; that's cosmetic. `launch.json` has no retired ports.
- **`package.json` scripts:** nothing points at a retired thing. `analyse` (Lab Inbox's tool) and `media:gif` are unused but harmless. `frames:pair` folds into the sheets tool as already agreed. Leave them.

---

## 3. Memory notes

Memory should keep only notes about the user and how they work, plus technical gotchas. Anything that describes the process goes, because it would be a second copy of the briefs.

| Note | Conflict | Do |
|---|---|---|
| **planning-by-questions** | "Once running, decide and move… Pick replicate, remix or document yourself." This directly contradicts step 1 (Main asks). | Rewrite: keep "ask, don't hand drafts"; delete the "pick yourself" bullet |
| **showcase-artifact-per-component** | "republish from that path", "update or publish its showcase Artifact so it matches", `showcase/<name>.html` (step 8: every publish is new, nothing republished) | Keep only the user preferences (exact text with brand stand-ins; never their media); delete the rest. Its list of old links can go to docs/history |
| **project-name-and-threads** | The thread "detaches itself to the top level"; the piece thread "asks replicate / remix / document"; "briefed from DEFINITION.md" | Cut to the name and the folder-rename caveat; the threads live in the brief |
| **making-retired-piece-threads** | "Threads should be top level, not nested… detach_session" (the briefs say nested is fine); "start from piece.md and that piece's Handover" | Delete (history is in NOTES) |
| **making-worktree-workflow** | Making, port 3020, scratch scripts "not in the repo yet" | Delete; its traps are already in piece.md's Traps |
| **output-is-video-not-code** | "ask the user, in the main thread" (a piece thread asks in its own thread); "Keep `licence` in catalogue front matter" (the 8 fields dropped licence) | Keep the video and licence-never-gates point; drop those two lines |
| **dont-relay-reviews** | "lessons into piece.md" (now the lessons file) | One-word fix, or fold into the brief |
| **check-before-ready** | Names analyse.md, which may be merged away | Keep; make it generic ("the brief a new thread reads") |
| **process-walkthrough** | "Docs frozen until done"; structure in "scratchpad reg/docs-structure-eval.md" (now in docs/history) | Rewrite once the rewrite lands: "the process page is frozen; the briefs are the rules; new decisions go dated in NOTES and in the brief in the same commit" |
| **alive-ui-research-brief** | "ask before installing anything" (free installs are fine, through the queue) | Drop that phrase |
| **lab-kit-direction** | The Atlas plan ("lift parts into components/lab/", "reuse before building"); memory says the Atlas is retired, and pieces must not share code | Mark it as history or delete it; it's already "a method, not a goal" |
| **keep-approved-baseline** | Method details (`?motion=` switch, `npm run record`) | Keep the preference; the method is the brief's "new version beside it" |
| **teardown-feature**, **idea-component-handoff** | Old paths (`reference/SPEC.md`, `ANALYSIS.md`), harmless | Leave; parked ideas |
| documenting-is-minimal, never-archive-threads-unasked, no-usage-warnings, wait-for-explicit-yes, project-goals, lab-is-for-cool-things, artifact-house-style, browser-pane-limits, notion-mcp-limits, motion-measure-refs-pitfall, dots-ui-handoff-limits, last-signal-piece | Fine | Leave |

MEMORY.md's index needs the same edits. Memory is Main's own, so the clean-up can run alongside step 1.

---

## 4. The rewrite's file list (give it to the writer)

| File | Verdict |
|---|---|
| `docs/briefs/piece.md` | Rewrite. It still has the gate loop ("Fix and repeat until…"), the two blind tables, the Lessons list, `--fps 54`, `--complete` "adds states/ and transitions/", slots, and "never archive yourself". Keep the Traps (still valid) |
| `docs/briefs/analyse.md` | Fold into piece.md (the piece thread analyses), then move to docs/history |
| `docs/briefs/document.md` | Rewrite to step 2 (item 2 above) |
| `docs/briefs/main.md`, `docs/briefs/README.md` | Rewrite. README still lists retired threads, asks for installs through Main, "DEFINITION wins", lessons into piece.md, a "continue this piece" card (step 17 dropped) |
| `docs/briefs/libraries.md` | Rewrite (item 6) |
| `docs/briefs/making.md`, `docs/briefs/libraries-fields-plan.md` | Move to `docs/history/` (DEFINITION links the plan) |
| `docs/DEFINITION.md` | Rewrite to "what and why" (item 7) |
| `docs/OVERVIEW.md` | Stale: it says the five pieces are "building", and the thread asks replicate/remix/document. Decide: Notion is the status board and OVERVIEW goes to history, or Main updates it from the step 9/10 messages. Not a third copy |
| `docs/references/README.md`, `_template/concept.md`, `_template/post.md` | Rewrite (statuses, S/F, record kinds, a row per concept, Looks, documenting's "one short file per piece") |
| `docs/libraries/README.md` | Light pass: licence line, installs through the queue, money questions in whichever thread asks |
| `scripts/README.md` | The builder updates it for its tools; the writer only aligns it ("Lab Inbox" in the analyse row; "Written by Making") |
| `reference/README.md` | Two-line pointer |
| `CLAUDE.md` | Rewrite (item 8). AGENTS.md left as is |
| `docs/studies/interaction-atlas.md` | Move to docs/history (the Atlas is retired). `reference-analysis.md` and `docs/research/` stay as studies |
| Old `reference/*/SPEC.md` (13 files plus the root one) | Leave as history; piece.md cites the particle toggle's as the quality bar |
| `showcase/export/README.md` | Rows to history; the "what it can't handle" list stays in `scripts/README.md` (item 11) |

---

## 5. Sessions and copies

- **Open lab sessions:** Main, Libraries (idle, running), Making (retired, still open), and the four paused piece threads: Green dot terrain, Tracked pixel butterfly, Deployment deck, Sonar remix.
  - Lab Inbox, the toast stack's thread and any test thread aren't in the open list; they look already archived or gone.
  - Archiving Making is the user's call. Its knowledge is written down and nothing waits on it.
- **Copies (worktrees) left behind:**
  - **Making's** `frosty-liskov`: clean.
  - **Lab Inbox's** `jolly-mayer`, branch `recursing-ishizaka`: 14 commits with no exact match in master. They look like they reached master by another route (the same analyses exist there), but confirm before removing. It also has an untracked kaolti folder; master has its own.
  - `bold-ramanujan` (October): uncommitted edits to globals.css, package.json and record.mjs, and untracked old pieces. Superseded, but uncommitted.
  - `dreamy-chatelet`: an uncommitted change to launch.json; the untracked spike file it holds is identical to master's.
  - Libraries' `distracted-fermi`: uncommitted launch.json. It's Libraries' working folder, so leave it.

  None of these block the rollout. Clean them up only with the user's yes, after Making is archived.

---

## 6. Before the first thread restarts (checklist)

1. Step 0: the deck's stray commit and fix are in master; the licensing sentence is fixed in the round-2 text.
2. Step 0: the Handovers of the butterfly, deck, terrain and Sonar have a dated "superseded" line; slots are freed; Sonar's library list and the particle toggle's status are corrected.
3. Step 1 is done and re-tested in its own copy: publish the saved checked page; the stronger freeze check; one heavy job at a time (the butterfly and deck publish together); the install queue; `noise.ts` copied into Sonar and the butterfly **before** the export refuses cross-piece imports; marking approved code, tried on the particle toggle first.
4. A browser is connected for Main's check, or the user knows pages will come "not checked in the viewer".
5. The Notion shape is set and named in the brief. The piece rows of the butterfly and deck aren't left at Making.
6. The rewrite is committed and the NOTES page has its "Frozen on …" line. The cold read passed on six cases: a new paste documented; a new paste replicated; a post with several pieces; "not good enough"; "good, but change X"; a paused thread picking up again. Every named command exists.
7. Memory is cleaned (section 3).
8. Each restarted thread's copy is rebased onto master. The message names the main folder's brief by full path and says it beats the Handover and anything earlier in the conversation. **Libraries gets the same message.**
