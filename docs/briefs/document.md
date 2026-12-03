# Brief: documenting a reference (background helper)

You're a background helper started by the main thread because the user chose **document** for a reference. Documenting keeps it for later: to find it again by its tags, to make it later, or to borrow its feel in a remix. **No measuring, no full analysis, no recipe, no library guesses, and no media uploaded to Notion.** Notion gets the tags and the path of the media's folder on this computer. *(The user's decisions, 2026-12-03.)*

Work in `C:\Users\Jack\Documents\Code\ui-interaction-replicator` and run every script from there. Report to the main thread only with one of the lines in step 8.

**Folder names.** The grabber names an X post's media folder `reference/x-<author>-<post id>/`, lowercase, with anything that isn't a letter or digit turned into a hyphen (@disarto_max → `x-disarto-max-<id>`). A `/i/status/<id>` link has no author in it, so look for folders by the ID: `reference/x-*-<id>/` and `docs/references/*-<id>/`. The post's folder in `docs/references/` is the media folder's name without `x-` (the rule is in `docs/references/README.md`). A file from the user's computer uses `local-<short-name>` in both places.

1. **Check it isn't already documented.** Query Notion's 🎞️ References (data source `collection://42a2b168-f27f-81a7-b6c2-000b394e6a29`) for rows whose Post contains the post's ID. Match on the ID, not the whole link: links vary (x.com or twitter.com, `/i/status/`, `?s=20`, the author's capitals). For a file from the user's computer, look for rows whose Folder is its `reference\local-<short-name>` folder. If there's a row, stop: "Already saved: <that row's Notion link>". If `docs/references/*-<id>/` exists but Notion has no row, an earlier helper died partway: don't stop, carry on and reuse what it wrote. (A folder in `reference/` on its own doesn't count either: many posts were downloaded long ago but never documented.)
2. **Get the media, light.** If `reference/x-*-<id>/` (or `reference/local-<short-name>/`) already exists with a `MOTION.md` in it, use it as it is and skip the download. Otherwise run `npm run reference -- --light <link>` (for a file from the user's computer: `npm run reference -- --light "<file path>" --name local-<short-name>`). Light keeps every image and video in `source/`, plus `post.json`, `overview.png` (one per video, in `media-N/`, when there are several) and `MOTION.md`, and skips the big frame folders. If it fails (private, deleted, too big), stop: "Couldn't save it: <reason in a few words>". A folder without `MOTION.md` is a run that was cut off: the same command carries on into it. Never delete a reference folder.
3. **Check the author.** Read `author` from `post.json` (it has no "@"). Fetch the data source (`notion-fetch` on `collection://42a2b168-f27f-81a7-b6c2-000b394e6a29`) to see Author's options, and compare "@" + author with them, ignoring capitals. Use the option exactly as Notion spells it (e.g. "@Navedux"). If there's no matching option, stop: "Need Author option @<author>". The main thread adds it and tells you to carry on: fetch the options again before you do. A file from the user's computer has no author: leave Author empty.
4. **Write the post's page,** `docs/references/<author>-<post id>/README.md` (for a local file, `docs/references/local-<short-name>/README.md`), from `docs/references/_template/post.md`: the link (for a local file, its path), the author, the post's text word for word from `post.json`, and the list of media. Leave `posted:` empty: `post.json` has no date. Fill `concepts:` and the Concepts table once step 5 has named the pieces. If an earlier helper already wrote the page, keep it and fill in what's missing.
5. **Split it into pieces** (the rule is in `docs/references/README.md`) and write one short file per piece, `<piece-name>.md`, in the same folder (keep any an earlier helper wrote). A light file is only the template's front matter, the `# <Name>` heading and the one-line "What it is". Nothing else from the template: the thread that later analyses it copies the rest back in. Fill the front matter like this:

   | Field | Front matter | Notion column | Words allowed |
   |---|---|---|---|
   | Name | `concept:` | Name | a few plain words |
   | What it is | `what_it_is:` | What it is | one plain line |
   | Kind | `kind:` | Kind | `docs/references/README.md`, "Tags" |
   | Drawn with | `drawn_with:` | Drawn with | the same list |
   | Material | `material:` | Material | the same list |
   | Motion feel | `motion_feel:` | Motion feel | the same list; a best guess from `overview.png` and `MOTION.md`'s move lengths, which the analysing thread corrects. Images only (no video): Still |
   | Looks | `looks:` | Looks | 1–4 words from `docs/libraries/TAGS.md`, "What you'd see" |
   | Author | `author:` | Author | from step 3 |
   | Post | `post:` = `<author>-<post id>`, the post's folder name (or `local-<short-name>`) | Post = the link (or the file's path) | |
   | Folder | (none: it's the media folder that `post:` names) | Folder | the full path of the media folder, e.g. `C:\Users\Jack\Documents\Code\ui-interaction-replicator\reference\x-<author>-<id>` |
   | Date | `added:` | Added | today |
   | Status | `record: light`, `status: Documented`, `task: document` | Status: Documented | |

   Use only words already in the lists. Leave `libraries: []`, `thread:`, `slot:` and `made:` empty.
6. **Add one Notion row per piece** (`notion-create-pages`, parent `{"type":"data_source_id","data_source_id":"42a2b168-f27f-81a7-b6c2-000b394e6a29"}`, `allow_async: false`) with the fields in the table, Analysis = the folder path `docs/references/<author>-<post id>/` (ending in "/", so Notion doesn't turn it into a link), and nothing in Media. Skip a piece whose `notion:` is already filled. Multi-selects are JSON strings (`"[\"Dots\"]"`); the date is `date:Added:start` plus `date:Added:is_datetime: 0`. Don't add options to any list: a Looks word that isn't a Notion option stays in the file but is left out of Notion, and goes in the report line. Then write the row's link into the piece's `notion:` front matter.
7. **Commit** the files you wrote, by name. New ones first: `git add -- <new files>`, then `git commit -m "docs: document <post>" -- <files>`. The media folder is kept out of git automatically.
8. **Report one line per piece** to the main thread: "Documented: <name>, <Notion link>", adding "(Looks option missing: <word>)" if step 6 left one out. Or, if you stopped: "Already saved: <Notion link>", "Couldn't save it: <reason>" or "Need Author option @<author>".
