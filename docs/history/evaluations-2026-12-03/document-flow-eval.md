# Documenting flow: independent evaluation (2026-12-03)

Scope: Main's "document" branch (docs/briefs/main.md), the helper brief (docs/briefs/document.md), the templates, the tag lists, scripts/reference.mjs, scripts/media-gif.mjs, the Notion 🎞️ References schema (fetched read-only), and the "documented first" branch in analyse.md. Nothing in the project or Notion was changed.

## What I ran
| Test | Result |
|---|---|
| `reference --light "<local copy of a1x45h clip>" --name zz-eval-light` | OK. 3.1 MB folder: source/, post.json, overview.png, MOTION.md (rows say "(light: not extracted)"). post.json for a local file has `url: null`, no file name/path. |
| `reference --complete --name zz-eval-light` | OK (exit 0): 53 states, 52 sheets, MOTION.md rewritten, 17 MB. Prints a scary ffmpeg "overview.png already exists. Overwrite? [y/N] Not overwriting - exiting / Error opening output file" before "Completed". |
| `reference --light <dakshpixelup 3-video post> --name zz-eval-multi` (real download) | OK: source/media-1..3.mp4 and media-1/, media-2/, media-3/ each holding only overview.png. 12 MB. |
| `--complete --name zz-eval-multi` | OK: per-media states/transitions; counts (26/25, 5/5, 15/15) and MOTION.md body identical to the original full grab. 157 MB. Light + complete = full grab. |
| `media:gif` on the 3 clips (6 s each) | 3.77, **9.06**, **5.13** MiB (1–2 s each). Two of three are over a 5 MB cap. |
| `media:gif --max-mb 5` on the two big ones | 2.64 and 3.21 MiB via gifsicle (5–7 s). Works, overshoots downward a lot. |
| `media:gif` on a synthetic 60 s, 485 MB noisy 720p clip | 4.05 MiB (10 MB cap), 2.30 MiB (5 MB cap), ~13 s. Robust. |
| `reference --light` on that 485 MB local file | Accepted (the 300 MB cap only applies to downloads); copied into reference/. |
| `reference --light` on a corrupt "video" (simulated failed grab) | Crashes with a Node stack trace, **leaves reference/zz-eval-broken/source/media-1.mp4 behind, no post.json**. Re-run: "already exists … Never delete a reference folder". `--complete`: "post.json not found". Stuck. |
| `git check-ignore` | `reference/x-*/` is ignored; **`reference/local-*/` is not**. |

All zz-eval-* folders and the big test clip were deleted afterwards; `git status` is clean.

Notion schema (read-only): Name (title), What it is, Kind (select), Drawn with / Material / Motion feel / Looks / Libraries (multi), Status (select, has Documented), Author (select: @kaolti, @a1x45h, @dakshpixelup, @Navedux, @stoicdesignn), Post (url), Media (files), Analysis (text), Added (date), Made (text). Option lists match references/README.md and TAGS.md exactly (Looks = the 65 "What you'd see" tags). All 8 existing rows have one still image on Media; **no row has ever had several files or a GIF**, so the multi-file upload path is untested.

## Problems, ranked

### 1. A failed or half-finished run can't be retried (high)
- **Where:** scripts/reference.mjs (creates `source/` before downloading); document.md steps 1, 2 and 6; "never delete a reference folder" (analyse.md, scripts/README.md).
- **What's wrong:** if a download or the analysis fails after `source/` is made (a 300 MB+ video, a dropped connection, an unreadable file), the folder is left with no post.json. The re-run refuses ("already exists"), `--complete` refuses ("post.json not found"), and the rules forbid deleting it. Worse, the next documenting attempt hits step 1, finds the post ID in `reference/` and reports "Already saved" with no Notion link. The same happens if the helper stops at step 6 (missing Author): files written, no row, no commit; a retry says "Already saved".
- **Fix:** (a) in reference.mjs, download to a temporary folder and rename it into `reference/` only on success (or remove its own half-made folder on failure, and say so). (b) In document.md step 1, define "already saved" as **a Notion row with this Post exists** (query the data source by Post), and say: if only some of the work exists (media folder, files, but no row), carry on from the first missing step instead of stopping.

### 2. ~30 grabbed posts would be wrongly reported "Already saved" (high)
- **Where:** document.md step 1; `reference/` holds 36 `x-*` folders but only 6 have a docs/references folder or a Notion row (e.g. x-ayushsoni-io-…, x-eddietree-…, x-sucodeee-… ×3, x-withanimationui-… ×2).
- **What's wrong:** these are exactly the hand-picked posts the user is most likely to paste. Step 1 finds the ID in `reference/` and stops with "Already saved: <Notion link>", but there's no record and no link. If it didn't stop, step 2 would refuse anyway because the folder exists.
- **Fix:** step 1 checks Notion (by Post) and `docs/references/` only. Add: "If `reference/<folder>/` already exists (an earlier grab, full or light), skip step 2 and use it."

### 3. A missing Author is found too late (high)
- **Where:** main.md (Document: "if the post's author is new, add it"); document.md step 6 ("if an Author is missing, stop and tell the main thread").
- **What's wrong:** Main has to guess the author before anything is downloaded: from the URL (the case may differ: Notion has "@Navedux"; the folder names are lower case) or not at all (`x.com/i/status/<id>` links have no handle). The helper only notices a missing option at step 6, after downloading and writing files, then stops, which leads straight into problem 1. Main's brief also doesn't say what to do with that message.
- **Fix:** make the author check the helper's first step after the download: read `author` from post.json (exact case, add "@"), compare with the Author options without regard to case, and if it's missing, stop **before writing any files** with "Need Author option @X". Main adds it and resumes the same helper (SendMessage) or restarts it. Tell both briefs to use post.json's casing. (Optional: Main can skip the full schema fetch, ~12k tokens with all the Looks options, by asking the helper. That keeps Main lighter.)

### 4. Local files' media isn't git-ignored (high)
- **Where:** .gitignore (only `reference/x-*/`); document.md step 6 and analyse.md put local files in `reference/local-<short-name>/`.
- **What's wrong:** a user's video (or a 485 MB file: local copies have no size cap) sits untracked in the repo. Committing by name avoids it, but any `git add -A`, a worktree fast-forward or a careless commit would put media into git, against "the media itself is kept out of git".
- **Fix:** add `reference/local-*/` to .gitignore (a Main-owned shared-file change, its own commit).

### 5. The 5 MB question is left for each helper to discover (medium-high)
- **Where:** analyse.md "Uploading media" ("if Notion refuses a file over 5 MB … use --max-mb 5"); document.md step 5 ("under 10 MB"); NOTES ("videos as GIFs under 10 MB").
- **What's wrong:** on the test post, 2 of 3 default GIFs were 9.06 and 5.13 MiB. If the workspace plan caps files at 5 MB, every helper wastes an upload, and has to work out on its own that the POST failure means the cap. Also `--max-mb 5` means 5 MiB (5.24 MB), which could still be over a cap of 5,000,000 bytes. The cap is never written down anywhere.
- **Fix:** find out once (one test upload of the 9 MB GIF to a throwaway page, or check the plan), and write the answer in document.md. If the cap is 5 MB, use `--max-mb 4.8` everywhere and tell the user that "under 10 MB" became "under 5 MB" (it was their decision). If it isn't, delete the hedge.

### 6. The multi-file Media upload is untested and loosely specified (medium)
- **Where:** analyse.md, Notion section, "Uploading media" steps 2–4.
- **What's wrong:**
  - No row has ever had more than one file. The value given, `[{"type":"file_upload","file_upload":{"id":…}}]`, is the public API's shape. The MCP's own schema describes Media as "JSON array of zero or more file IDs", and `notion-create-file-upload` returns `markdown_source`/`suggested_markdown`. The helper may have to guess the format.
  - The tool says to send **every header in `upload_headers`**; analyse.md names only `authorization`.
  - `curl` in PowerShell 5.1 is Invoke-WebRequest. The instructions only work in the Bash tool or as `curl.exe`.
  - Expiry: the 10-minute window is per upload URL, so there's no risk as long as the order is: make **all** GIFs first, then per file create-upload → POST immediately, then create the row (uploads not attached within about an hour expire). That order isn't stated, and a helper that creates all upload slots before encoding could run out of time on a big post.
- **Fix:** run one trial (two GIFs on one row) and write the exact working Media value into analyse.md. Then state the order (GIFs → per file create+POST → row within the hour), "send every header in upload_headers", and "use the Bash tool (Git Bash) for curl".

### 7. Which media goes on which row, and which overview to judge from (medium)
- **Where:** document.md steps 4–6.
- **What's wrong:** "the media uploaded to Media" doesn't say which media goes on which row of a multi-piece post. The splitting rule means three clips can be three pieces (one GIF each) or one piece with variants (all three). For multi-media posts, the overview is at `media-N/overview.png`, not `overview.png`. A local `.gif` or an X "GIF" (saved as .mp4) is neither "image" nor "video" in step 5's wording, and a large GIF uploaded "as is" will fail.
- **Fix:** "Each row gets the media that shows its piece. For several media, each has its own `media-N/overview.png`. Run every video **and every GIF** through `media:gif`. Only still images go up as they are."

### 8. Field sources and word lists are scattered (medium)
- **Where:** document.md step 4 vs the concept template and the Notion columns.
- **What's wrong:**
  - document.md points to TAGS.md for Looks only. The lists for Kind / Drawn with / Material / Motion feel are in docs/references/README.md "Tags", in Notion's capitalisation ("Dots", "3D mesh"). TAGS.md has the same words in lower case ("dots", "3d mesh"). A helper using TAGS.md for those writes values Notion doesn't have.
  - Template keys vs brief vs Notion: `concept:` = "Name" = Name (title); `what_it_is` = What it is; `added:` = Added (consistent; old files use `analysed:`). `post:` in the concept front matter is the folder id (`author-id`), while Notion's Post is the URL, an easy mix-up.
  - The brief doesn't mention `task: document`, the template's `status: Analysing` default (the brief overrides it, fine), or Notion's **Analysis** column (the concept file's path), which the "documented first" thread needs to find the file.
  - Looks: 1–4 words are required, but plenty of interface pieces (a code input, an email invite, a sidebar) fit none of the 65. The helper will force a bad fit.
  - Author for local files: correctly empty everywhere.
  - Post page `posted:` can't be filled: post.json has no date (fxtwitter gives one, the script drops it). The helper will guess or leave a placeholder.
- **Fix:** in step 4, a small table: field → front-matter key → Notion column → word list (README "Tags" for kind/drawn_with/material/motion_feel, TAGS.md "What you'd see" for looks). Add `task: document`, Analysis = the concept file's path (plain text, see 12), "Looks may be empty if nothing fits". Either save `created_at` in post.json (reference.mjs) or say "leave `posted:` empty".

### 9. What a light file looks like isn't defined (medium)
- **Where:** document.md step 4 ("one short file per piece from the template, filling only the light record"); concept template (160 lines).
- **What's wrong:** the helper can copy the whole template with empty tables and placeholders, or cut it down. Each helper will choose differently, and the "documented first" thread then turns it into a full file.
- **Fix:** say it outright: "front matter, the `# Name` heading, the one-line quote, and the **Frames** line; delete the rest (the analysing thread copies it back in from the template)." Also name the files: post page = `docs/references/<folder without x->/README.md`, concept file = kebab-case of its name.

### 10. No place to keep the Notion link in the files (medium)
- **Where:** concept template; analyse.md "documented first" ("update its existing row").
- **What's wrong:** the row's link exists only in the helper's one-line report and in Notion. "Already saved: <Notion link>" and the later "update its existing row" both mean searching Notion. analyse.md keeps a hand-written list of row IDs for the first run, which shows the gap.
- **Fix:** add `notion:` (the row URL) to the concept template's front matter; the helper fills it after creating the row. Then commit (step 7 is already after step 6, which fits).

### 11. Motion feel from a 4 fps contact sheet is a guess (low-medium)
- **Where:** document.md step 4 ("Judge motion feel from overview.png").
- **What's wrong:** overshoot ("Springy") and short snaps happen in under 250 ms, which a 4 fps sheet can't show. Smooth vs Springy will often be wrong. That's acceptable for a light record, but it isn't flagged.
- **Fix:** "Motion feel is a best guess from overview.png (and MOTION.md's move lengths); the analysing thread corrects it." No extra measuring, in keeping with "no measuring" (the user's decision).

### 12. The Analysis column on existing rows is mangled (low, pre-existing)
- **Where:** all 8 Notion rows, Analysis column.
- **What's wrong:** Notion turned the file names into bogus links, e.g. `docs/references/…/[deployment-deck.md](http://deployment-deck.md)`. Clicking opens a junk website. New rows will do the same.
- **Fix:** write the path as code or plain text that Notion won't linkify (for example wrap it in backticks via rich text), and correct the 8 rows once.

### 13. Main's brief doesn't cover the other outcomes (low)
- **Where:** main.md, Document bullet.
- **What's wrong:** it says to show "Documented: <name>, <Notion link>". It doesn't say to pass on "Already saved: …" or "Couldn't save it: …" unchanged, or what to do with "Need Author option @X". It also doesn't say to tell the user straight away when a link isn't from X (Reddit, TikTok: waiting, per NOTES), which the script rejects anyway.
- **Fix:** one line: "Show the user the helper's line as it is (Documented / Already saved / Couldn't save it). If it asks for an Author option, add it and resume the helper."

### 14. Smaller script points (low)
- `--complete` prints ffmpeg's "already exists … Error opening output file" for overview.png, then succeeds. A helper or thread may think it failed. Fix: skip overview.png if it exists, or pass `-y`.
- Local files: post.json keeps neither the file's name nor its path, so the only record of where it came from is what the helper writes. Fix: store the original path in post.json's `url`.
- Posts with both photos and videos: fxtwitter lists photos first, so media-N may not follow the post's order. Minor; mention it in the post page if it happens.
- Quote posts: media inside the quoted post isn't grabbed, so "my take on this" posts with no media of their own fail with "no image, GIF or video". Fix later (fxtwitter returns `tweet.quote`), or have the helper say "the media is in the quoted post" in its reason.
- Several helpers committing at once in the main folder can hit `index.lock`. Committing by name keeps their files apart. A retry note is enough.

## Checks that passed
- `--light` keeps exactly media, post.json, overview.png and MOTION.md, about 5–13× smaller than a full grab. `--complete` reproduces the full grab exactly, including the `media-N/` layout for several videos.
- `media:gif` handled every clip, including a heavy 60 s noise clip, in seconds, and reliably fits a 5 MB cap.
- Private, deleted or non-X links fail cleanly before any folder is made, with a readable reason.
- Images-only posts: the script saves them and skips analysis. With no overview, Motion feel is "Still" (implied, not stated).
- Notion option lists match the project's lists exactly. Status "Documented" exists. Author is a single select, so local files leave it empty.
- Main's part is small: one question, an author option, a background agent, one relayed line. Its context stays light apart from the schema fetch for the author check (see 3).
- Nothing conflicts with the user's decisions in NOTES (2026-12-03): all media downloaded, light grab, no still/measuring/recipe, GIFs in Notion, one line back. The only open point is 5 (if the plan caps at 5 MB, "under 10 MB" needs the user's OK to change).

## Verdict
The documenting flow is close, and its core works. The scripts did what the briefs say on real posts, light then complete matches a full grab, and the GIF step is solid. But as written it doesn't yet work reliably as the user intends. Pasting one of the ~30 already-grabbed hand-picked posts would wrongly say "Already saved". Any failure partway (a missing Author, a failed download) leaves it stuck with no way to retry. Local videos could end up in git. And the Notion media step (several GIFs on one row, the 5 MB question) has never been run. Fixes 1–6 are needed before relying on it. 7–10 stop helpers guessing. The rest is polish. After 1–6, one real trial on a multi-video post (for example a hand-picked one) would settle it.
