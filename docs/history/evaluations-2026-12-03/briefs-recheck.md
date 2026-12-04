# Briefs re-check after a22cf7c (2026-12-03)

Read fresh: docs/briefs/README.md, analyse.md, piece.md, main.md, document.md; CLAUDE.md "Interaction Lab"; docs/references/README.md; _template/concept.md; DEFINITION.md; NOTES.md 2026-12-03. Also checked against scripts/reference.mjs, scripts/export-piece.mjs, package.json and .claude/launch.json. Item 12 is excluded. Line numbers are current master.

## (a) Audit items not fully fixed

- **25 (partly).** To replicate and To remix are now used, but only for *sibling* pieces queued from a multi-concept post (analyse.md L18). docs/references/README.md L88 still describes them as "its thread is waiting on Libraries or about to start building". A queued sibling has no thread yet, and the piece being made goes Analysing → (Waiting on Libraries) → Making without passing through them.
- **30 (second half, not checked).** The stale Notion **Media** property description ("One representative frame…") lives in Notion, not in the files, so I didn't check it. The 🤖/🎞️ wording is fixed.
- All the other items (1–11, 13–24, 26–29, 31, and the adjacent references README / DEFINITION / template fixes) read as fixed.

## (b) New problems the fixes introduced

1. **Medium. A queued sibling piece never gets analysed.** Fix 13 gives the other pieces in a post light records, and has the thread "ask the main thread to start a thread for it, pointing at its concept file" (analyse.md L18). main.md L17 opens such a thread "naming the concept file and the task". piece.md L8 routes only "a new reference" to analyse.md. For "an existing concept file" it says name yourself, fill `thread:` now and carry on. So the new thread would build from a light record (no measuring, no recipe). **Fix:** in piece.md L8 (and in main.md L17's card), add: "If the concept file is `record: light`, analyse it first with analyse.md (its 'documented first' branch)."
2. **Low–medium. Two threads now share one post folder.** Fix 13 puts a second piece thread to work in the same `docs/references/<author>-<id>/` folder, including the post's README.md. README L10 and L40 say each reference's thread owns "its own folder". **Fix:** say the first thread owns the post README, and each thread owns only its own concept file.
3. **Low. main.md's card still says "name yourself" first.** main.md L16: "Do the first bullet of piece.md's 'How you fit in' (name yourself; …)". piece.md L8 now says to name the session only after the split, for a new reference. The card's aside pushes the thread to name itself early.
4. **Low, check once. The note about publishing from a worktree was deleted.** The old piece.md said "the artifact tool reads files from the folder you work in; publish the export from there". The new rule (piece.md step 7, L150; README L29) is to publish from the main folder by full path. That works only if `publish_files` accepts a main-folder path from a worktree session. The tool says it may refuse "a path outside the working folder". README L26 says the main folder is one of a worktree session's working directories, so it probably works, but nobody has tested it.
5. **Trivial.**
   - analyse.md L95–96 says "Fetch the data source … for the current options" twice.
   - analyse.md has both "## Where you work" (L38) and "### Working from a worktree" (L106), saying the same thing.
   - _template/concept.md L150: "*(Empty until something is made.)*" sits directly above the new Handover and Verdict log headings, which are filled when building starts.
   - The template's `thread:` comment (L16) says it's filled "when it starts". piece.md says it's filled when the concept file is written.

## (c) Still wrong (not in the audit, or not touched by the fixes)

1. **Medium. DEFINITION.md L159 wasn't updated, and DEFINITION wins** (README L3). It still says "Reference threads: one per reference you paste … Each analyses its reference and, if you choose, makes it." That contradicts L35–37 and L110: documented references get no thread, and the user chooses before the thread exists. **Fix:** "one per reference you choose to replicate or remix … Each analyses it and makes it."
2. **Medium. Committing new files fails in document.md step 7 (and in main.md L25).** Both give only `git commit -m "…" -- <files>`. A documented reference's files are all new (untracked), so git refuses ("pathspec did not match any file(s) known to git"). A helper may then fall back to a bare `git add`. **Fix:** "`git add -- <new files>` then `git commit -m … -- <files>`", as README L34 says.
3. **Low–medium. Who edits an existing piece's block in globals.css?** README L38 says "Existing pieces' blocks in `globals.css` may only be edited by that piece's thread, one edit, committed at once." That reads as the piece thread editing it directly. piece.md L153 says shared files change "only as below, through the main thread". main.md L21 says Main "make[s] or approve[s]" globals.css changes. Say which.
4. **Low. Approval leaves " · in review" in the title.** piece.md L13 (the user approves) doesn't remove the marker. Only "not good enough" (L96) does. An approved piece's thread keeps saying "in review".
5. **Low. Slots and Waiting on Libraries.** README L30 says a slot is free when no concept file names it with a status of Making or In review. piece.md L62 can move a building piece to Waiting on Libraries. Its `slot:` then counts as free while the thread still holds it, and another thread could take it.
6. **Low. Lesson deletion.** piece.md L33 says "Delete a lesson once a step or a tool enforces it". A piece thread reads that as an instruction to itself, but only Main edits piece.md (README L55, main.md L20). Prefix it with "The main thread deletes…" or "tell the main thread when…".
7. **Low. Recording installs during the reshape.** README L62 says installs are "recorded in the catalogue". README L41 says that during the reshape no thread but Libraries writes to `docs/libraries/`. Say "(during the reshape: tell Libraries)".
8. **Low. Lab Inbox row.** The README table (L9) lists the retired Lab Inbox's brief as "(history: analyse.md)", but analyse.md is now the live brief for piece threads. Use "none (its knowledge is in analyse.md)".
9. **Trivial.**
   - piece.md L52 uses `reference/x-<id>/source/media-1.mp4`. The folders are `x-<author>-<id>` (piece.md L115), or `local-<name>` for files.
   - docs/references/README.md L3 says every pasted reference ends up "analysed", but documented ones aren't analysed.

Everything else checked out: the reference folder layout matches reference.mjs; `npm run reference` refuses an existing folder; export-piece.mjs includes CSS the bundle imports (so a piece's own CSS file is exported), probes, and deletes on a fail; all npm commands in piece.md's tools table exist; launch.json configs use the main folder's absolute path.
