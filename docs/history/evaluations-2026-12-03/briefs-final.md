# Briefs final check after 9200a1a (2026-12-03)

Read fresh, as a new thread would: docs/briefs/README.md, analyse.md, piece.md, main.md and document.md; CLAUDE.md "Interaction Lab"; docs/references/README.md; _template/concept.md and post.md; DEFINITION.md; NOTES.md 2026-12-03. Spot-checked scripts/reference.mjs (it handles local files and refuses a folder that already exists), .claude/launch.json (slots 1-6, ports 3040-3090) and package.json (`reference`, `media:gif`, `frames:canvas` and `probe:gl` all exist). The duplicated-measuring question is left out, as asked.

Every item from the audit and the re-check now reads as fixed, except re-check (b)4 (publishing from a worktree), which is still untested (item 6 below). The six problems that remain are below. None blocks the normal path: an X link, one piece, replicate or remix.

## Medium

1. **References from local files have no naming or author rule.** NOTES (Step 1) says a video or image from the user's computer must work. `npm run reference -- "<file>" --name local-<name>` handles the media. But nothing says:
   - what to call the folder in `docs/references/`, which is always `<author>-<post id>` (references README L13, the template's `post:`);
   - what goes in `author:`, `url:` and `post:`, and in Notion's Author and Post.

   main.md L15-16 tells Main to "add the post's author" first. document.md L12 tells the helper to stop if an Author is missing. So a local file sent to document will probably stall or be improvised, and a piece thread will make up its own folder name.
   **Fix:** add one line to the references README Layout and to document.md and analyse.md: for a local file, the folder is `local-<short-name>/`, Author is left empty (or a fixed "local" option that Main adds once), and Post holds the file path.

## Low

2. **Threads after the first re-ask "all or some?".** analyse.md step 2 tells every thread to ask whether to make all or only some when a post has several concepts. That includes a thread opened for a queued sibling, or for a documented piece the user said "make that one" about, and the user has already answered both. The "reuse the split" sentence doesn't switch the question off.
   **Fix:** "Ask only if you're the first thread on this post and no one has chosen yet."

3. **Measuring lessons point at a file Main owns.** README L53 and piece.md L33 send measuring lessons to `docs/references/README.md`. README L40 says the main thread owns that file. A piece thread will edit it directly.
   **Fix:** "How to measure → message the main thread, which adds it to `docs/references/README.md`."

4. **`showcase/export/README.md`: does the thread add its row itself, or through Main?** piece.md step 7 (and the README table, "its rows") has the thread add its own row. piece.md "Shared files" L153 says everything in that table changes "only … through the main thread", and the table includes this file.
   **Fix:** leave it out of the "through the main thread" sentence, or give it its own line: "piece threads add their own rows".

5. **Main's replicate or remix step for a piece that was documented first.** main.md L16 says to run `npm run reference`, then "If it fails, tell the user in one line and stop", and only after that "If the reference was documented before, its folder is already there: use it". On an existing folder the script refuses with an error, so a literal reader stops.
   **Fix:** put the documented check first: "If it was documented, skip the download."

6. **Publishing from a worktree is still untested** (re-check (b)4). piece.md step 7 and the Traps section publish `showcase/export/<piece>/index.html` from the main folder by full path. `publish_files` may refuse a path outside the session's working folder. Nobody has run it from a piece thread yet, so the first piece to publish will find out.
   **Fix:** test it once. If it's refused, say what to do instead (for example, copy the export into the worktree just to publish it).

## Not a problem, noted for the record
- document.md step 4 says "from the template, filling only the light record" but doesn't say whether to drop the template's full sections. No light file exists yet to copy. It's harmless either way, because analyse.md turns the same file into a full one.
- The existing concept files have no `record:` line, so piece.md L8 treats them as full. That's correct: they're the Lab Inbox's full analyses.
