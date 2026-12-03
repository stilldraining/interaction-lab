# Briefs audit: README.md, analyse.md, piece.md (2026-12-03)

Checked line by line against NOTES.md (2026-12-03 entries), DEFINITION.md, main.md, document.md, package.json, scripts/, the concept template, the live Notion schema (read only) and scripts/reference.mjs. Ranked by how badly each would mislead a fresh piece thread. Line numbers are the current main-folder copies.

## High: a fresh thread would do the wrong thing

1. **README.md L18 (How a reference's thread starts, step 3).** Says the thread "analyses the reference, and asks the user replicate, remix or document only". Main asks that before the thread exists, and the card carries `Task:`. Steps 1-2 also leave out Main's question, Main downloading the media first (`npm run reference`), and the document branch going to a background helper (document.md) with no thread. L17 says the card points at analyse.md and piece.md; main.md's card points at README, analyse.md and piece.md.
   **Fix:** rewrite steps 1-4: paste in Main → Main asks document/replicate/remix → document = background helper on document.md, no thread → replicate/remix = Main runs `npm run reference`, adds the Author option if new, puts up the card (folder + task) → thread nested under Main analyses (analyse.md), builds (piece.md), is reviewed there.

2. **analyse.md L25-27 (step 5).** Still has a document branch: "If you're a background helper on a document job: set Documented, report a five-line summary to the main thread" and "Document only: set Documented, tell the main thread in one line … 'to learn' goes to Libraries", plus "(If no choice was given, ask: replicate, remix or document only?)". Document helpers now follow document.md: no analysis, no recipe, no library guesses, one line "Documented: <name>, <Notion link>". A piece thread is only ever opened for replicate or remix.
   **Fix:** delete both document branches and the "ask the user" fallback. Say: "Document jobs follow document.md, not this guide. If your card has no task, ask the main thread." Keep only the replicate/remix branch.

3. **piece.md L8 (How you fit in, first bullet).** "First: … write your session ID into the concept file's `thread:` line and the slot you take into `slot:`, commit that by name". Main's card tells the thread to do this bullet *first*, but for a new reference there is no concept file yet. The template also says `slot:` is filled "when building starts (none until then)". The piece's name isn't known before the split, either.
   **Fix:** "First: message the main thread that you've started. For a new reference, name the session once you've split it, and fill `thread:` when you write the concept file (analyse.md step 3). Take a slot and fill `slot:` only when building starts."

4. **piece.md L26 (Read first, item 3) → CLAUDE.md "Interaction Lab: read this first".** That section still says "Making compares it frame by frame", "The user reviews it after that, in the main thread", and "It goes 'In review' in the main thread". Every one is now wrong (Making retired; review is in the piece thread). The thread is told to read it as a source.
   **Fix (Main owns CLAUDE.md):** replace "Making" with "the piece's thread" and "in the main thread" with "in the piece's own thread".

5. **README.md L25-27 and piece.md L143 (worktrees and previews): a silent gap.** Edits happen in the worktree, but the Next app can only run from the main folder (Turbopack refuses the worktree's node_modules). So a dev-server preview, `frames:piece` against it, and the self-check all show **master's code, not the worktree's edits**, until you've committed and fast-forwarded master. Neither brief says this. A thread would capture stale frames and "fix" things that didn't change. The bold heading "Work in the main project folder" also reads as the opposite of the edit route that follows.
   **Fix:** add "Your edits appear in the main folder's dev server only after you've fast-forwarded master. Self-check either after each ff, or from the export built in your worktree (file://)." Retitle the bullet "Where things live" (media and scripts: main folder; file edits: worktree route).

6. **piece.md L66, L106 and "After a not good enough" step 5 (L99): tells the thread to edit files Main owns.** "Put any you'll reuse in `scripts/` with an npm command" (twice). But `scripts/` and `package.json` are Main's (README L33, main.md L21). Step 5, "Record what the earlier passes missed as a lesson, and … add a line to [the reviewer's] prompt", means editing piece.md, which only Main changes (README L52, main.md L20).
   **Fix:** "Send a reusable script to the main thread to add, with its npm command." "Send the missed check to the main thread as a lesson, including the line for the reviewer's prompt."

7. **piece.md L59 (Build) vs README.md L35.** piece.md: named values go in "the piece's config file, or `--<piece>-*` tokens in `globals.css`". README: "a new piece keeps its styles in its own CSS file, not in `globals.css`" (Main owns globals.css). The Shared files table (L153) also describes globals.css as holding each piece's block, with no "existing pieces only".
   **Fix:** L59: "… or `--<piece>-*` tokens in your piece's own CSS file". L153: "existing pieces' blocks only; new pieces use their own CSS file".

8. **analyse.md L66 (Grabbing): factually wrong about the script.** "`npm run reference` only re-fetches what's missing." scripts/reference.mjs L305-308 exits with "reference/<name> already exists. Pick another --name or delete it first." A thread that re-runs it gets told to delete the folder, which would destroy the downloaded media.
   **Fix:** "Main has already grabbed it. If you run `npm run reference` on a folder that exists, it refuses. Never delete a reference folder; use the one that's there."

9. **piece.md L33 (Lessons intro): contradicts the review-message rule.** "**Every In review message gives one line per lesson saying how it was applied.**" The In review message to the user is only the one line, the artifact link and the reference link (L16, L91). L92 says the lesson lines go to Main.
   **Fix:** "Every In review report to the main thread (and the concept file) gives one line per lesson …".

## Medium: confusing, or leads to wasted or inconsistent work

10. **piece.md L71 (step 5, the review gate) before L87 (step 7, export).** "Probe the export first: `npm run probe:gl -- showcase/export/<piece>/index.html`", but the export isn't built until step 7, and `export-piece.mjs` probes anyway.
    **Fix:** move the export build ahead of the gate ("build the export, which probes it"), and leave step 7 as publish plus the README row.

11. **piece.md L54-56 (Two blind tables): wording that doesn't add up.** "Two subagents" is followed by "Its tables have been better than mine every time" (Making's voice, singular), and "Both tables (the blind one as written, in a `<details>` block)". There are three tables: yours plus two blind ones.
    **Fix:** "Your table, and each blind table as written in its own `<details>` block, plus the merged list, go in 'What we made from it' before the first code commit." Drop "mine".

12. **Duplicated measuring, not acknowledged (analyse.md "The measuring routine" L76-82 and analysis step 3, vs piece.md step 2 "Your table").** The same thread now fully measures the reference for the analysis, then builds "your table" from scratch in step 2. Nothing says whether the analysis's What happens and Properties tables *are* "your table". A thread will either do the work twice or guess which one to skip.
    **Fix:** in piece.md step 2: "For a thread that just wrote the analysis, its tables are your table. Step 2 is the two blind tables and the diff." Or keep the analysis lighter for replicate and remix, and say so in analyse.md.

13. **analyse.md L29 (several pieces in a post): asked too late.** The "all or some?" question sits in step 5, after step 3 has fully analysed *every* concept, including ones the user may not want. It's also unclear what status the unchosen ones get, and what the ones queued for other threads get.
    **Fix:** ask right after the split (step 2). Fully analyse only the one you'll make. Give the others light records (document.md's fields, `record: light`, Documented), and give the ones queued for other threads `task:` set and status To replicate or To remix.

14. **analyse.md L14-15: order and accuracy.** L14 tells the thread how to grab a local file before L15 says the media is already downloaded. L15 says `source/` holds "every image and video, plus `post.json`, `overview.png` and `MOTION.md`". In fact post.json and MOTION.md sit at the folder root, and for multi-video posts `overview.png`, `states/` and `transitions/` are in `media-N/`.
    **Fix:** lead with "already downloaded, at the folder on your card", make the grab commands the fallback, and correct the layout.

15. **analyse.md step 3 and the model file (L10): new front matter missing.** The analysis steps never mention `task:` (from the card), `record: full`, `looks:` (1-4 words from TAGS.md "What you'd see"), `added:`, or the Notion Looks column. The model it points to (`kaolti…/pixel-day-night-toggle.md`), and every existing concept file, still use `analysed:` and have no looks, record or task fields. A thread copying the model will write the old shape.
    **Fix:** "Copy the template's front matter (task, record: full, looks, added, thread, slot), not the model's. The model is for the body only." Add Looks to the Notion fields to fill in.

16. **analyse.md L19: outdated wording and a missing branch.** "the still is only ever there and in `reference/`": there is no still now; it's Media. For a reference documented first, step 2 ("split it and write the post's README") and step 3 ("Notion row") don't say that the post page, light concept file and row already exist. The thread should update them rather than create new ones, and move status from Documented to Analysing.
    **Fix:** "the media is only ever there…". Add "If documented first: reuse the post page and split, turn the light file into a full one, update the existing row."

17. **Notion option lists: README.md L44 and analyse.md L116.** README says "Only one thread at a time adds new options". The decision is **only Main edits option lists**. analyse.md L116 gets it right but then gives the full `ALTER COLUMN … SET MULTI_SELECT` recipe "for the record" (an invitation to do it), and a 2026-12-03 option snapshot that will go stale. It says nothing about the new Looks multi-select. Looks already has all 65 TAGS words as options (checked).
    **Fix:** README: "Only the main thread edits option lists (Author, Libraries, Looks …); ask it." analyse.md: drop the recipe and snapshot, and say "fetch the data source for the current options".

18. **piece.md step 8 (L90) and "After a not good enough": no title marker.** DEFINITION L164 and NOTES (answer 5) say the thread shows "· in review" in its title. piece.md never says to rename the session on hand-off, or to remove it on a "not good enough".
    **Fix:** add both steps (set_session_title).

19. **piece.md L13 vs L21: contradictory on Replicated and Remixed.** L13: when the user approves, set Replicated or Remixed. L21: "You set In review, never Replicated or Remixed."
    **Fix:** L21: "never Replicated or Remixed until the user approves".

20. **piece.md L12 (Handover).** "write it when the user chooses replicate or remix". The user chose before the thread existed.
    **Fix:** "write it when you set Making (start of building)".

21. **Git wording: README.md L31, piece.md L9, L107 and L143.** README L31 says "run `git add -- <new files>` first" and then "Never `git add` then `git commit`", which reads as a contradiction. piece.md L9 and L107 give only `git commit -- <files>` and never mention `git add -- <new files>` for new files. piece.md L143 says a hook "may" block edits (README says it does), and leaves out the first `git rebase master` before editing. README's "one git staging area" isn't true for worktree threads, which have their own index.
    **Fix:** one canonical line in README: "In your worktree: `git rebase master`, edit, `git add -- <new files>`, `git commit -m … -- <files>`, `git rebase master`, `git -C <main> merge --ff-only <branch>`. Never a bare `git add`/`git commit`, `-A`, `.` or `-a`." piece.md links to it instead of restating it.

22. **Where exports live: piece.md L143 and L145 vs README.md L26.** piece.md: "the export works from the worktree … publish the export from there". README: exports "live in the main folder's … `showcase/`, never in your worktree". (`showcase/export/*/` is git-ignored, so a worktree export is lost when the worktree is cleaned up. The published artifact survives, but the local copy doesn't.)
    **Fix:** pick one rule and state it in both. Probably "build the export in the main folder by full path, after ff to master, and publish from there".

23. **piece.md L1: "(draft, replacing making.md)".** It's the live brief now.
    **Fix:** drop "draft".

## Low: tidy-ups

24. **README.md table L5-11.** There's no row for the document helper (background agent, document.md, owns its reference folder). The piece-thread row's "Owns" leaves out its `docs/references/<author>-<id>/` folder and `reference/<folder>/` (only L37 says so).
25. **piece.md L49 (step 1).** "Reply to the main thread … set Making" repeats L8 and analyse.md step 5. No brief ever sets To replicate or To remix, though the status list and Notion have them. Either use them (between Analysing and Making) or drop them in Main's README.
26. **piece.md L33 vs README.md L38/L51.** piece.md says library quirks go "in the library's catalogue entry". README says that during the reshape they go in the concept file plus a message to Libraries. Add "(during the reshape: see README)".
27. **piece.md tools table L114-124.** `npm run reference` is called "the first analysis step" (Main does it now). The table is missing the new `frames:canvas` (relevant to lesson 10, whole pixels), `measure:cells`, `measure:cellmap` and `media:gif`. All exist in package.json.
28. **analyse.md L32-56 ("History: the first run").** It's marked history, but it's written as orders ("Start with a known-answer test", "Report each one to the main thread", "ask the user the replicate, remix or document question") and sits right after the live steps. Collapse it to two lines or move it to NOTES. Also, the L129 heading "The user's corrections, as checks" contradicts L130's "came from a build, not from the user".
29. **analyse.md step 5 "describe the piece to the user in plain words here".** NOTES says how threads otherwise talk to the user is "not decided yet". Harmless, but a thread may write a long description. Say "in two or three lines", or drop it.
30. **analyse.md L115.** "🤖 References (the docs call it 🎞️)" is accurate: the Notion icon is 🤖 (verified). Everywhere else says 🎞️, though. Pick one name. Separately, the Notion **Media** property's description still reads "One representative frame from the reference (private)", which is stale. Main can fix it.
31. **README.md L26.** "stills" in the media list: the Notion still is gone. Change it to "frames".

## Adjacent (outside the three files, but the three point at them)
- **docs/references/README.md, "How a reference goes in" L23-30.** Step 1 "Grab it" and step 5 "Describe it to you, and ask: replicate, remix or document only?" are both outdated. analyse.md "Read first" #3 sends threads there.
- **DEFINITION.md L110.** "It starts a thread for each reference, which analyses, documents, asks …" contradicts L35-37 (Main asks; documenting has no thread). L133-134 (first five summarised in Main) and L152 ("Requests from the Lab Inbox") are history. L13 status still says "first version, 2026-12-02".
- **docs/references/_template/concept.md.** It has no Handover or Verdict log headings, though piece.md requires both ("at the top of 'What we made from it'"; "the concept's verdict log"). The existing files improvise them.
