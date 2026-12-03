# Documenting docs check (2026-12-03, read-only)

Checked against the decision: no media to Notion, Folder column = full media path, no GIF step, `npm run reference -- --light`, Notion-based duplicate check, reuse existing `reference/` folder, author check from post.json before writing files, light files, `notion:` filled, Analysis = folder path ending "/", one-line report, half-made folders retried.

Paths are relative to `C:\Users\Jack\Documents\Code\ui-interaction-replicator`. Ordered by how much it matters.

## Bugs in scripts/reference.mjs

1. **scripts/reference.mjs:140-141 (the `ff` helper), hit at :241, :253, :264. `--complete` always crashes, and a retry into a half-made folder crashes too.** ffmpeg is called without `-y`. When an output file already exists, ffmpeg asks "Overwrite? [y/N]", reads EOF from execFileSync's closed stdin, answers no and exits 1, so execFileSync throws.
   - `--complete` on a light folder: the light run already wrote `overview.png`. So `--complete` extracts states/ and transitions/, then dies at :264. MOTION.md is never rewritten and still says "(light: not extracted)". Running it again dies even earlier, at the first state PNG.
   - Retry: the comment at :346-347 says "files are overwritten, so a retry just works". That's true for the downloads (writeFile/copyFile), not for ffmpeg's outputs. Take a multi-media post that fails while downloading media-2: `media-1/overview.png` (plus states/ on a full run) already exists, so the retry dies on media-1.
   - **Fix:** add `"-y"` to `ff`: `[ "-hide_banner", "-loglevel", "error", "-y", ...ffArgs ]`. It does no harm to the `-f rawvideo -` call in `segment()`.
2. **scripts/reference.mjs:288-291, minor.** `--complete` on a half-made folder (one with no post.json, because post.json is only written at :374) says "post.json not found. Give the folder name", which points the wrong way. **Fix:** if the folder exists but has no MOTION.md, say "unfinished: re-run the grab (`npm run reference -- --light <link>`) first".
3. **scripts/reference.mjs:3-11, minor.** The header's usage line doesn't mention `--light` or `--complete`, but scripts/README.md:3 says "Each script's header has its full usage". **Fix:** add both to the header.
4. **scripts/reference.mjs:36-37 vs scripts/README.md:9, trivial.** The script says states/transitions are "about 15x the media's size". The README says light is "about 5× smaller". **Fix:** pick one figure.

## Inconsistent with the decision (media/GIF to Notion)

5. **docs/briefs/analyse.md:20.** Other pieces of a multi-piece post get "a Notion row with its media". **Fix:** "a Notion row with the media folder's path in Folder and nothing in Media".
6. **docs/briefs/analyse.md:24.** "update its existing row (its media is already there)". **Fix:** "(its Folder is already filled)". It should also say whether Analysis changes from the folder path `docs/references/<author>-<id>/` to the concept file's path when the record turns full. Nothing says, so the thread will guess.
7. **docs/briefs/piece.md:125.** `npm run media:gif` is "A GIF under 10 MB for a Notion row". **Fix:** remove the row, or mark it "not used for now (2026-12-03): Notion rows link the Folder instead".
8. **scripts/README.md:14.** media-gif.mjs is "for a reference's Notion row", used by "documenting". **Fix:** "Not used for now (2026-12-03); documenting no longer uploads media". Used by: none.
9. **docs/references/README.md:103.** "Analysis (the path of the concept's file here)" contradicts the decision (the folder path ending in "/"). **Fix:** "Analysis (the post's folder here, `docs/references/<author>-<id>/`, ending in "/")". Also add Folder to that list. It's only on :105.

## Front matter: document.md vs the template

10. **docs/briefs/document.md:23 vs docs/references/_template/concept.md:3. The same key means a different thing.** document.md's table says `post:` = "the link (or the file's path)". The template says `post: <author>-<id>`, and every existing concept file uses the folder slug (e.g. `post: navedux-2119808000768741439`). **Fix:** in document.md, make the Post row read: front matter `post:` = `<author>-<post id>` (or `local-<short-name>`); Notion Post = the link (or the file's path).
11. **docs/briefs/document.md:11-28, minor.** The template's `libraries: []` isn't mentioned. "Leave `thread:`, `slot:` and `made:` empty" lists only those three. **Fix:** "leave `libraries: []`, `thread:`, `slot:` and `made:` empty".
12. **Folder has no front-matter key** (document.md:24, by design). This is the one Notion field the file doesn't hold, against "the files are the record". It can be derived from `post:`, so it's acceptable. Note it, or add a `folder:` key to the template if it should round-trip.

## Things a background helper would have to guess

13. **docs/briefs/document.md:7, the duplicate check.**
    - It doesn't say how to search Notion. Should it use `notion-query-data-sources` or `notion-search`, and match on what? Links vary: x.com, twitter.com, `/i/status/`, `?s=20`, author case. **Fix:** "query the data source for rows whose Post contains the post's ID (for a local file, its path)".
    - "Already saved: <Notion link>" has no link when only the `docs/references/` folder exists. **Fix:** allow "Already saved: docs/references/<folder>/".
    - Checking `docs/references/` also blocks a retry: a helper cut off after step 4 or 5 left files but no Notion row, and the re-run stops with "Already saved". The decision says the check is Notion-based. **Fix:** check Notion only. If the docs folder exists without a row, carry on, reuse what's written and check each piece file's `notion:`.
14. **docs/briefs/document.md:8 (step 2) and :10 (step 4), folder names.**
    - `reference/x-<author>-<id>/` is lowercased, with `_` → `-` (disarto_max → disarto-max).
    - The author isn't in `/i/status/<id>` links until post.json exists.
    - **Fix:** "look for `reference/x-*-<id>/`". For step 4: "`docs/references/<media folder name without x->/`" (the naming rule is in docs/references/README.md:13).
15. **docs/briefs/document.md:9 (step 3), Author options.**
    - It doesn't say how to read the options. **Fix:** add "`notion-fetch` the data source `collection://42a2b168-…` to see Author's options".
    - post.json has no "@", so say "compare `@` + author".
    - Say that a helper resumed after "Need Author option" re-fetches the options before carrying on.
16. **docs/briefs/document.md:10, step 4.**
    - The post template has `posted:`, but post.json has no date (analyse.md:49 says so). **Fix:** "leave `posted:` empty".
    - Also: "fill `concepts:` and the Concepts table after step 5".
17. **docs/briefs/document.md:29, step 6.**
    - Notion's value formats aren't given: multi-selects as JSON strings, `date:Added:start` plus `date:Added:is_datetime: 0`. They're only in analyse.md:99, which the helper isn't told to read. **Fix:** copy that line in.
    - It also doesn't say what to do when a Looks word from TAGS.md isn't a Notion option. **Fix:** "leave it out and add 'Looks option missing: <word>' to the report line".
18. **docs/briefs/document.md:20, Motion feel.** The rule is a "best guess from overview.png and MOTION.md's move lengths". A photo-only post has no overview.png and no moves (e.g. x-disarto-max, x-kyleanthony). **Fix:** "images only: Still".

## Other stale or inconsistent lines

19. **docs/briefs/main.md:16, replicate/remix.**
    - It covers only "documented before" folders.
    - Many `reference/x-*` folders were grabbed long ago and never documented. They have MOTION.md, so `npm run reference` refuses them, and "If that fails, tell the user in one line and stop" would wrongly stop.
    - **Fix:** "if `reference/x-*-<id>/` already has a MOTION.md (documented or grabbed earlier), use it and skip the download".
20. **scripts/README.md:9.** "It refuses a folder that exists". Stale now. **Fix:** "It refuses a finished folder (one with MOTION.md) and carries on into a half-made one. Never delete one".
21. **docs/briefs/analyse.md:48.** "If you run `npm run reference` on a folder that exists, it refuses". Same staleness. **Fix:** "on a finished folder (with MOTION.md)".
22. **docs/briefs/analyse.md:17.** "`MOTION.md` says 'light'". The script writes no light marker. Only the table cells say "(light: not extracted)", and a photo-only MOTION.md has none.
    - **Fix (brief):** test for "no `states/` folder beside a video's overview.png".
    - **Fix (script):** have writeMotion add a "Light grab: finish with `--complete`" line.
23. **docs/briefs/piece.md:115.** The command table lists `npm run reference -- <post url>` but not `--complete --name <folder>`, the one a piece thread on a documented reference needs. **Fix:** add the row.

## Clean

docs/DEFINITION.md (:36 matches the decision), docs/briefs/README.md, and docs/references/_template/post.md. post.md is fine apart from `posted:`, item 16.
