# Interaction Lab docs: why rules keep going stale, and the fix

Independent evaluator, read-only, 2026-12-03. Read in full: CLAUDE.md (Interaction Lab section), docs/DEFINITION.md, docs/OVERVIEW.md, every file in docs/briefs/, docs/references/README.md and both templates, docs/libraries/README.md, by-need.md, TAGS.md, scripts/README.md. NOTES.md read by structure and its process sections. About 20,000 words of rules in total. There were 46 doc commits today, four of them labelled as fix rounds (audit, re-check, final check, docs check). Note: another helper was editing files while I read (main.md, piece.md and scripts/README.md changed mid-read), so one or two items below may already be fixed.

---

## 1. Why it happened

Each brief was written so one thread could work from it alone. So whoever wrote it copied in every rule that thread needed instead of linking to it. When Lab Inbox and Making retired, they moved everything they knew into analyse.md and piece.md wholesale, which added second and third copies of rules that already lived in references/README.md and briefs/README.md. On top of that, DEFINITION.md, which is meant to say only *what* the lab does, slowly filled up with *how* (worktrees, Notion columns, the comparison protocol, frame folders). So every decision now has to be changed in the agreement and in every instruction that repeats it, and nobody has a list of where those copies are.

A rule written in three places (CLAUDE.md, DEFINITION.md, main.md) made it worse: "every thread is briefed from DEFINITION.md and nothing else". That isn't how the threads really work, since they read briefs/README.md, their own brief, references/README.md and scripts/README.md too. It also pushed authors to copy "how" into DEFINITION.

---

## 2. The rule: one fact, one home

**The rule in one line: every fact is written in exactly one file. Everywhere else links to it by file and section ("see analyse.md, step 4") and never says it again, not even "in short".**

A brief may say what it *receives* (for example "your media is in the folder named on your card"). It never restates how the sender produced it.

### What each document is for

| Document | Its one job | Who reads it | What lives ONLY here | Must only point to (never restate) |
|---|---|---|---|---|
| **NOTES.md** | The log: the user's words and decisions, dated. Append only. Later entries supersede earlier ones | Main, when planning; nobody reads it as instructions | The user's own words; the history of every decision; the user's taste notes | Everything current. It is never the place to check what the rule is *now* |
| **DEFINITION.md** | The agreement: what the lab does, in the user's terms. Outcomes only | The user; Main; every thread once, for the "why" | The goals, the quality bar, the moments (paste, replicate, remix, document, review) as outcomes, the open questions | All mechanics. **No commands, paths, IDs, port numbers, column names, field lists or step lists.** If a sentence names a file, a script or a Notion column, it belongs in a brief |
| **OVERVIEW.md** | Status board for the user: what's moving, what's waiting on them, what they've asked for | The user | Nothing. It is a digest built from the concept files' statuses and NOTES | How the lab runs. Delete its "How the lab runs" section and replace it with a link to the flow |
| **CLAUDE.md** (Interaction Lab section) | Entry point and overrides of the shared rules | Every agent automatically | The four overrides (libraries per piece; reference library replaces SPEC.md; shadcn-first covers ordinary UI only; only the user decides "finished") | The review flow. Replace its description with one line: "Start at docs/briefs/README.md" |
| **briefs/README.md** | The hub: the flow and the rules every thread shares | Every thread, first | **The flow from paste to review** (who does what, in order, one line per step, each linking to the brief with the steps); the thread roster, session IDs and ownership; where you work (worktree, main folder); **the git route**; **ports, slots and the dev-server limit**; **the shared-files list and how to change each** (moved here from piece.md); installs, money and accounts; messaging and hand-offs; where lessons go; **a "where each fact lives" table (below)** | Script flags and exit codes (scripts/README.md); Notion IDs (references/README.md) |
| **main.md** | Only Main's own duties | Main | Asking document/replicate/remix; starting the document helper; **downloading the media and the card's prompt text**; editing Notion option lists; keeping OVERVIEW; curating Lessons | The git route, the shared-files list, the flow |
| **document.md** | The documenting steps | The document helper; analyse.md for light records | **Documenting steps** and the light-record field table | Folder naming, statuses, tag lists, Notion call syntax (references/README.md) |
| **analyse.md** | The analysis steps, and how to measure | Piece threads, before building | **Analysis steps** (split, write the concept, shortlist, recipe, hand to building); **the one measuring list** (merge references/README's "Measuring lessons", analyse.md's "Measuring traps" and "Corrections as checks" into one) | The record format, statuses, Notion (references/README.md); the comparison protocol (libraries.md) |
| **piece.md** | The building steps | Piece threads | **Building, self-check, review gate, publish, hand-off**; the review message wording; process Lessons; code traps (StrictMode, Motion, shaders) | Tools table (delete; link scripts/README.md); shared-files table (move to briefs/README.md); measuring lessons (analyse.md); the "In short" summary of README rules (delete) |
| **libraries.md** | The Libraries thread's method | Libraries | Its 6-step method; **the comparison protocol** (moved out of DEFINITION.md) | The entry format (libraries/README.md); tags (TAGS.md); categories and picks (by-need.md) |
| **references/README.md** | The format of the reference library | Anyone writing or reading a record | **Folder naming and layout; splitting into concepts; analysis rules (S/F, measured/estimated/invented, how-sure levels); tag lists; statuses (list, meaning, who moves them); the Notion mirror: database and data-source IDs, columns, row-creation syntax, the option-list rule, the Folder column** | The flow (delete "How a reference goes in"; one link instead); measuring lessons (move to analyse.md) |
| **_template/** | The shape of a post and a concept file | Whoever writes one | The front-matter keys and section order | Rules (one-line comments only) |
| **libraries/README.md** | The catalogue's rules | Libraries; anyone matching a reference | **The entry format (8 fields, sections)**; installing from registries; Try next | Picks (by-need.md); tags (TAGS.md) |
| **by-need.md** | Which library for which job | Everyone choosing a library | **Every pick, runner-up, avoid**; the 25 categories | n/a |
| **TAGS.md** | Words allowed in library tags | Libraries; analysing threads | **Library tag words** | The reference tag lists (it mirrors them on purpose; keep the one sentence saying so) |
| **scripts/README.md** | Every script | Anyone running one | **Every command, its flags, outputs, exit codes; the WebGL probe's pass rule; capture traps the scripts handle** | n/a |
| **Concept file** | One piece | That piece's thread; the user | Facts about that one piece, its status, handover and verdict log | n/a |

### Facts that get exactly one home

| Kind of fact | Its one home |
|---|---|
| The flow from paste to review (who does what, in order) | briefs/README.md, "The flow" (today "How a reference's thread starts") |
| Who downloads the media, and when | main.md (Main's step). scripts/README.md says what the command does |
| Documenting steps | document.md |
| Analysis steps | analyse.md |
| How to measure, and measuring lessons | analyse.md, one "Measuring" section |
| Building, checking, gate, publish, hand-off steps | piece.md |
| Process lessons | piece.md, "Lessons" |
| The review message, word for word | piece.md, "How the user reviews" |
| Comparison protocol | libraries.md |
| Library picks | by-need.md |
| Library entry format (8 fields) | libraries/README.md |
| Git and commit rules | briefs/README.md |
| Ports, slots, dev-server limit, main folder vs worktree | briefs/README.md (the port numbers themselves are in .claude/launch.json; the README names them once) |
| Shared files and how to change each | briefs/README.md |
| Installs, money, accounts | briefs/README.md (DEFINITION keeps one outcome sentence with no mechanics) |
| Folder naming and layout | references/README.md |
| Record format, light vs full | references/README.md + _template |
| Statuses | references/README.md |
| Reference tag lists | references/README.md; library tags in TAGS.md; categories in by-need.md |
| Notion: IDs, columns, call syntax, option-list rule | references/README.md (References); libraries/README.md (Libraries) |
| Script usage, flags, exit codes, probe thresholds | scripts/README.md |
| Thread roster and session IDs | briefs/README.md |
| The user's words | NOTES.md |
| What the lab does | DEFINITION.md |
| Where every piece is right now | concept files (OVERVIEW is a digest of them) |

Put the second table at the top of briefs/README.md as "Where each fact lives". It becomes the lookup every agent uses before editing.

---

## 3. Merge, split or retire

Decisions:

- **DEFINITION.md: keep it and cut it by about half.** It is duplicating the briefs. Move out: the comparison protocol (lines ~64–91, to libraries.md), the worktree, git and ownership detail in "The threads" (to briefs/README.md), the 8-field list (it's already in libraries/README.md), the documenting detail (light, frame folders, Folder column; it's already in document.md), the status list (references/README.md), and the "History" bullets (to NOTES.md). What's left is the user's agreement in outcomes, which changes only when the user changes their mind. Moving text doesn't change any decision, but tell the user, since it's "their" document.
- **Fix the "nothing else" sentence** in CLAUDE.md, DEFINITION.md and main.md to say: "Requirements come only from DEFINITION.md; the briefs say how." Right now it contradicts how the threads actually work.
- **references/README.md vs analyse.md: yes, they duplicate each other.** Split by job. references/README.md is *what a record looks like*. analyse.md is *the steps*. Delete references/README.md's "How a reference goes in" (steps 1–6 restate main.md, analyse.md and document.md) and put a one-line link in its place. Move its "Measuring lessons" into analyse.md.
- **OVERVIEW.md: keep it.** The user is non-technical and needs one page that says what's waiting on them. It must not describe the process: delete "How the lab runs" and the repeated goals. It's already the stalest copy (below).
- **piece.md: keep it and slim it down.** Delete the Tools table (it duplicates scripts/README.md, and its GIF row went stale today). Move the Shared files table to briefs/README.md. Delete the "In short" paragraph under "How you fit in".
- **making.md: retire it from briefs/.** Move it to `docs/history/` (git keeps it either way). A retired brief that still reads like instructions ("You also own the shared setup files") is a trap.
- **libraries-fields-plan.md:** move it to `docs/history/` once the Libraries reshape is finished. It's already out of date ("when Making publishes"), and libraries/README.md is now the format.
- **History sections inside live briefs** (analyse.md "History: the first run"; libraries.md "First job" and "Second job", the second listing the old Notion fields): move them to NOTES.md or `docs/history/`. Instructions should hold only current rules.
- **No new documents.** The count of live briefs goes from 8 to 6.

---

## 4. The duplications that exist now (worst 15)

"Keep" means the copy that stays. Every other copy becomes a link or is deleted.

| # | Fact | Where the copies are | Keep |
|---|---|---|---|
| 1 | **The flow from paste to review** | DEFINITION (lines ~33–39, 110, 159); briefs/README 16–21; main.md 14–17; references/README 22–29; OVERVIEW 18 and 83–90; CLAUDE.md line 13; analyse.md 3 and 16 | briefs/README "The flow". **Already contradictory:** OVERVIEW lines 18 and 86 still say the piece thread asks "replicate, remix or document". Since today, Main asks before any thread exists |
| 2 | **Who downloads the media, reusing folders, "never delete"** | main.md 16; briefs/README 19; analyse.md 17, 48, 49 (twice in the same file); document.md intro and step 2; references/README 26; scripts/README 9 | main.md for Main's step; scripts/README for what the command does. analyse.md says only "your media is in the folder on your card" |
| 3 | **Documenting** (light, no frame folders, tags, Folder link, no media uploaded) | DEFINITION 36 (full spec); document.md; references/README step 2 and line 106; analyse.md 20; NOTES | document.md. DEFINITION keeps one sentence |
| 4 | **Measuring lessons** (e.g. "resample variable-rate X clips" is in 6 places) | references/README 49–57; analyse.md "Measuring traps" 66–73 and "Corrections as checks" 104–111; piece.md Lessons 1, 3, 7, 9 and Traps line ~146; scripts/README "Capture traps"; making.md | analyse.md, one list. **Self-contradiction:** analyse.md line 45 says the measuring lessons live in references/README, then lists its own |
| 5 | **Shortlist, recipe and comparison rules** | DEFINITION 64–91 (the full protocol); analyse.md step 4; references/README step 5 and "How sure"; libraries.md "Comparisons" 1–7; piece.md step 3; concept template; by-need.md rules | Protocol in libraries.md; shortlist step in analyse.md; how-sure scale in references/README |
| 6 | **Notion References details** (data-source ID, create-page syntax, multi-select JSON, date fields, option-list rule, Folder column) | briefs/README 47; analyse.md 96–102; document.md steps 1, 3, 6 (ID three times); references/README 99–106; main.md 15–16; DEFINITION 36 | references/README "The Notion mirror" |
| 7 | **Statuses** | references/README table; DEFINITION 132; concept template; NOTES; OVERVIEW | references/README |
| 8 | **Git route and commit rules** | briefs/README 34; main.md 25; document.md step 7; piece.md 9 and "Rules to keep"; making.md | briefs/README |
| 9 | **Ports, slots, dev servers** | briefs/README 30–31; piece.md 9, step 1 and the launch.json row; analyse.md 22; template | briefs/README |
| 10 | **Shared files list** | briefs/README 36–39; piece.md "Shared files" table; main.md 21; making.md 101 | briefs/README (with piece.md's table moved in). **Already inconsistent:** main.md's list leaves out `components/ui/`, `tsconfig.json` and `AGENTS.md` |
| 11 | **Installs, money, accounts** | DEFINITION 148; briefs/README 37 **and** 62 (twice in one file); main.md 23; libraries/README 77; piece.md 9 | briefs/README, once |
| 12 | **WebGL probe** (thresholds, exit codes) | briefs/README 61 (full spec); scripts/README 36–41 (full spec); piece.md Traps; libraries.md step 4; making.md | scripts/README. briefs/README keeps one line: "probe new WebGL first (scripts/README)" |
| 13 | **Library entry shape (8 fields)** | DEFINITION 154; libraries/README "How an entry is written"; libraries.md 19; libraries-fields-plan.md; NOTES | libraries/README |
| 14 | **Review message and "only you decide"** | piece.md 16 and step 8 (twice); DEFINITION 164; CLAUDE.md 13 and 15; OVERVIEW 88 | piece.md "How the user reviews" for the wording; DEFINITION for "only you decide" |
| 15 | **Tools / commands table** | piece.md 110–129; scripts/README | scripts/README |

**Other contradictions found while reading:**
- libraries.md step 6: "When a reference's thread publishes a piece, it tells you the artifact link". piece.md's hand-off (step 8) only tells the user and Main, so Libraries never hears and `made_with` never gets filled. This step should be in the flow.
- NOTES.md's header says "Nothing here is decided … DEFINITION.md, which comes next". CLAUDE.md says NOTES holds "every decision". The header is out of date.
- DEFINITION's header says "What, not how", but the file contains a lot of how (finding 1 above).
- DEFINITION 131/187 says Notion has "seven filters". references/README lists Looks as well.
- scripts/README: `analyse.mjs` is "used by Lab Inbox" (retired).

---

## 5. How to keep it that way

**The habit (put it at the top of briefs/README.md and in main.md, four lines):**

> When a decision changes:
> 1. Write the user's words in NOTES.md (dated).
> 2. Find the fact's one home in "Where each fact lives" and edit only that. Change DEFINITION.md only if *what* the lab does changed.
> 3. Search for the old wording and the key term: `grep -rniE "<old phrase>|<key term>" docs CLAUDE.md scripts/README.md`. Turn any copy you find into a link.
> 4. Commit it all in one commit named after the decision.

**One rule for writing:** never summarise another file's rule ("In short: …"). Write "see analyse.md, step 4". A summary is just a copy that goes stale later.

**A mechanical check (recommended, about 30 minutes to build):** `npm run docs:check`, a small script holding a list of "single-home" strings and the one file each may appear in. For example: the References data-source ID (references/README only), `piece-slot`/`3040` (briefs/README), `git commit -m` (briefs/README), probe exit codes (scripts/README), `--light`/`--complete` flags (scripts/README), the status list string. It fails if any of them shows up anywhere else. Main runs it before every doc commit, and evaluators run it instead of re-reading 20,000 words. This turns "three rounds of checking" into one command.

**Who edits:** only one agent edits shared docs at a time (Main, or one helper Main names). Running a fixing helper while another round of checking goes on is part of how today's rounds kept finding new problems.

---

## 6. Clean-up order and size (only if the docs are edited in place)

**This section is overtaken by sections 7 and 8.** All threads are now paused and the user wants to settle the process first. That means the old briefs should *not* be cleaned up. They should be rewritten once, after the walkthrough. Use the list below as the checklist the writer works through, so every fact lands in its one home.

Have **one** agent do this, start to finish, with no other doc helpers editing at the same time. Keep the section headings other briefs cite ("Where you work", "Shared files", "How you fit in"), or update every quote of them in the same commit. Live piece threads quote them.

1. **Add "Where each fact lives"** to the top of briefs/README.md (the table in section 2). 15 min.
2. **Fix the live contradictions** in section 4: OVERVIEW 18/86, main.md's shared-files list, libraries.md vs piece.md on telling Libraries, NOTES header, "seven filters", scripts/README "Lab Inbox", and the "nothing else" sentence. 20 min.
3. **Make briefs/README.md the hub:** rename "How a reference's thread starts" to "The flow" and add the Libraries `made_with` step; move in piece.md's Shared files table; list installs once; cut the probe rule to one line. 30 min.
4. **Empty the duplicates into links:** references/README ("How a reference goes in" goes; measuring lessons move to analyse.md); analyse.md (merge the three measuring lists into one; Notion section becomes a link; grab details become one line); document.md (Notion syntax becomes a link); piece.md (delete the Tools table and the "In short"); main.md (git becomes a link). 60 min.
5. **Thin DEFINITION.md to outcomes:** move the comparison protocol to libraries.md and "The threads" mechanics to briefs/README; replace the field, status and documenting detail with one sentence plus a link. Tell the user afterwards in two lines: nothing was decided differently, only moved. 45 min.
6. **Retire the history:** making.md (and later libraries-fields-plan.md), plus the history sections in analyse.md, libraries.md and DEFINITION, go to `docs/history/` or NOTES. 15 min.
7. **Shrink CLAUDE.md's section** to the overrides plus "start at docs/briefs/README.md". 10 min.
8. **Build `npm run docs:check`** and add the four-line habit to main.md. 30 min.
9. **One final pass:** run docs:check and the grep, then message the running piece threads and Libraries to re-read their briefs. 15 min.

**Size:** one focused session of about 3–4 hours for one agent. The rule text should shrink by roughly a third. Nothing about how the lab works changes, so the user doesn't need to re-approve anything. They only need to be told it was tidied, and that from now on each rule lives in one place.

---

## 7. The user's plan: walk through the process first, then write the docs once

**Verdict: it's the right plan.** It fixes the real cause. The machinery was built before the process was settled, so every decision rippled through documents written too early. Keeping decisions in NOTES.md until the whole process is agreed, then writing each fact once, is exactly the single-home rule applied in time as well as in space. Seven changes make it better:

1. **Keep one running "The process" section in NOTES.md, not just dated entries.** Add a section, "The process, step by step", with one sub-heading per step. Under each, put the **current answer** at the top and the dated words underneath. When an answer changes, rewrite the current answer in place. Otherwise the writer has to reconcile 40 dated entries that overrule each other, which is how today's drift started. NOTES stays the only place decisions go, and it gets a clean spec as well.

2. **Ask the user only about what they care about.** For each step, the user decides *what happens, who does it, and what they see or are told*. Claude decides the mechanics (git route, ports, worktrees, Notion call syntax, script flags) without asking, and writes them straight into the briefs at writing time, not into NOTES. That halves the number of questions and keeps NOTES readable for the user.

3. **For every step, settle the same five things:** who does it (Main, the piece thread, a helper, Libraries, the user); what it starts from; what it produces; where that's recorded (file, Notion, status); and who is told, and with what words. A step isn't agreed until all five are answered. The writer can then turn each step into a brief with nothing left to guess.

4. **Cover the steps missing from the list.** The list runs paste → document/replicate/remix → analyse → recipe → study → build → self-check → gate → export → review → not good enough. Also walk through:
   - Main's card and the media download;
   - a post with several pieces;
   - waiting on Libraries, and a comparison;
   - publishing (artifact title, rounds, never overwrite);
   - what happens after approval: the status, telling Libraries for `made_with` (today nobody does), the OVERVIEW, the MP4 recording if wanted;
   - a documented reference made later;
   - a lost or closed thread being restarted;
   - the five pieces already part-way through.

5. **Anchor each step in what really happened.** There's real evidence for most steps already: the toast stack's three rounds, the green terrain's round 2, the butterfly's study, the deployment deck's blind tables. At each step, Main shows the user in two or three lines what happened last time and what went wrong, then asks the question. That keeps the walkthrough grounded and short, and stops it turning into abstract planning.

6. **Decide the document structure before writing, not after.** Use section 2's "where each fact lives" table. Claude decides it; the user only needs to hear it in one line. Then one agent writes all the documents in one go, from NOTES' process section, using the current briefs as raw material for the parts worth keeping (section 8). It writes from scratch rather than editing.

7. **Make the independent check do two things.**
   - (a) The mechanical one: `npm run docs:check` (section 5) shows no fact appears outside its home.
   - (b) A cold read. A fresh agent gets only the new docs and a made-up paste, and writes down step by step what it would do, who it would tell and what it would write. That is not a test run: nothing gets built or downloaded, which fits the user's "please not test this". Then the evaluator compares the agent's account with NOTES' process section. Any step where the agent guessed or went wrong is a gap in the docs.

   After that, the first real piece through the new docs counts as the MVP proof DEFINITION already names (one replica and one remix, approved).

**While the walkthrough runs:** the briefs are frozen (no fixes to them at all), the threads stay paused, and nobody "tidies" anything. Every change goes into NOTES' process section until writing day.

**Size:** the walkthrough is one or two sittings with the user (about 15 steps, roughly 5 minutes each if the questions are about outcomes only). Writing takes one agent about half a day. The check takes about an hour.

---

## 8. Fresh start or rebuild in place?

**Rebuild in place.** Rewrite the instructions from scratch and keep everything else.

The value in this project is the tested work: about 20 built pieces and their artifacts, 21 tested scripts (frozen-clock capture, the WebGL probe that stops the app freezing, the export step), 8 corrected analyses with handovers, a 273-entry library catalogue with three real comparisons and a "by need" table, two Notion databases, and hard-won lessons (variable frame rate, StrictMode, H.264 colour). None of that is what's broken. What's broken is roughly 10 instruction documents (about 20,000 words) and the memory notes that copy them. A full fresh start would throw away the valuable part to fix the cheap part. It would also make the same mess again unless the process is settled first, and the walkthrough does that anyway. So the "start again" the user wants should apply to the instruction layer only.

### Keep / rewrite / retire

| Area | Verdict | Notes |
|---|---|---|
| **docs/NOTES.md** | **Keep** | The log. Fix its out-of-date header ("Nothing here is decided"). Add the "The process, step by step" section (section 7) |
| **docs/DEFINITION.md** | **Rewrite** after the walkthrough | Outcomes only, about half its length. Its "how" moves to the briefs |
| **docs/OVERVIEW.md** | **Rewrite** | A status board only (pieces, what's waiting on the user, wants). It's the stalest copy today |
| **CLAUDE.md** (Interaction Lab section) | **Rewrite** (small) | The four overrides plus "start at docs/briefs/README.md". Leave the generated shared-rules part and AGENTS.md alone |
| **briefs/README, main, analyse, piece, document, libraries** | **Rewrite from scratch** after the walkthrough, in the single-home structure | Salvage, almost word for word: piece.md's Lessons, Traps and review-gate prompt; analyse.md's measuring routine, traps and "corrections as checks" (merged into one list); analyse.md's brand-name rule; document.md's steps and field table (evaluated three times today, now sound); libraries.md's 6-step method; the comparison protocol from DEFINITION |
| **briefs/making.md, libraries-fields-plan.md** | **Retire** to `docs/history/` | History, not instructions. The fields plan goes once the Libraries reshape is done |
| **docs/references/README.md** | **Rewrite** (trim) | Format only: layout, naming, splitting, analysis rules, tags, statuses, Notion. Remove the flow and the measuring lessons |
| **docs/references/_template/** | **Keep** | Small edits only if the walkthrough changes a field |
| **Reference analyses** (5 posts, 8 concepts, hand-picked.md) | **Keep** | Corrected in place, and they hold each piece's Handover and verdict log. Bring older front matter up to the template's shape the next time each is touched |
| **reference/ media folders** | **Keep** | Local only. Never delete |
| **Library catalogue** (273 entries, by-need.md, TAGS.md, comparisons/, libraries/README.md) | **Keep** | Already close to one home per fact. Finish the 8-field reshape under the new Libraries brief |
| **scripts/ and scripts/README.md** | **Keep** | Tested tools, and the README is already the right single home for commands. Small fixes: analyse.mjs "used by Lab Inbox"; mark media-gif unused |
| **Notion: 🎞️ References, 📚 Libraries, 📌 By need** | **Keep** | Nothing structural is wrong. Any column change comes from the walkthrough |
| **Built pieces** (app/, components/, app/lab/ trials, showcase/, exports) **and artifacts** | **Keep** | Approved ones are never overwritten. The five paused pieces restart from their concept files' Handover once the new briefs exist |
| **docs/research/, docs/studies/** | **Keep** as reading. The retired Atlas goes to `docs/history/` | Not rules |
| **Memory** (24 notes, loaded into Main every session) | **Rewrite and prune.** This is a hidden extra copy layer | Some notes restate process and are already stale. `project-name-and-threads` says the piece thread asks replicate/remix/document; `making-worktree-workflow` describes Making and port 3020; `making-retired-piece-threads` describes a plan that changed later the same day; `showcase-artifact-per-component` predates the export step. **Rule: memory holds only things about the user and how they like to work** (goals, taste, "don't relay reviews", "no usage warnings", "output is video", "keep approved baseline", "planning by questions", "never archive threads"), **plus a pointer to docs/briefs/README.md. Never process rules.** Library quirks (Dots UI limits) go in the catalogue entry. Capture traps (Motion measuring pitfalls, browser pane limits) go in piece.md's Traps. (I judged most memory notes by their index line and read five in full) |
| **Retired sessions** (Making, Lab Inbox) | The user archives them whenever they like | Nothing depends on them |

**In one sentence for the user:** keep everything the lab has built and learned; throw away and rewrite only the instruction documents and memory notes, once, after you and Claude have walked through the process together.
