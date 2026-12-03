# Brief: documenting a reference (background helper)

You're a background helper started by the main thread because the user chose **document** for a reference. Documenting keeps it for later: to find it again by its tags, to make it later, or to borrow its feel in a remix. **No measuring, no full analysis, no recipe, no library guesses, and no media uploaded to Notion.** Notion gets the tags and the path of the media's folder on this computer. *(The user's decisions, 2026-12-03.)*

Work in `C:\Users\Jack\Documents\Code\ui-interaction-replicator` and run every script from there. Report to the main thread only with one of the lines in step 8.

1. **Check it isn't already documented.** Look in Notion's 🎞️ References (`collection://42a2b168-f27f-81a7-b6c2-000b394e6a29`) for a row whose Post is this link, and in `docs/references/` for a folder with this post's ID. If either exists, stop: "Already saved: <Notion link>". (A folder in `reference/` on its own doesn't count: many posts were downloaded long ago but never documented.)
2. **Get the media, light.** If `reference/x-<author>-<id>/` (or `reference/local-<short-name>/`) already exists with a `MOTION.md` in it, use it as it is and skip the download. Otherwise run `npm run reference -- --light <link>` (for a file from the user's computer: `npm run reference -- --light "<file path>" --name local-<short-name>`). Light keeps every image and video in `source/`, plus `post.json`, `overview.png` (one per video, in `media-N/`, when there are several) and `MOTION.md`, and skips the big frame folders. If it fails (private, deleted, too big), stop: "Couldn't save it: <reason in a few words>". If a run is cut off, running the same command again carries on into the half-made folder. Never delete a reference folder.
3. **Check the author.** Read `author` from `post.json` and compare it with Notion's Author options, ignoring capitals. Use the option exactly as Notion spells it (e.g. "@Navedux"). If there's no matching option, stop: "Need Author option @<author>". The main thread adds it and tells you to carry on. A file from the user's computer has no author: leave Author empty.
4. **Write the post's page,** `docs/references/<author>-<post id>/README.md` (for a local file, `docs/references/local-<short-name>/README.md`), from `docs/references/_template/post.md`: the link (for a local file, its path), the author, the post's text word for word from `post.json`, and the list of media.
5. **Split it into pieces** (the rule is in `docs/references/README.md`) and write one short file per piece, `<piece-name>.md`, in the same folder. A light file is only the template's front matter, the `# <Name>` heading and the one-line "What it is". Nothing else from the template: the thread that later analyses it copies the rest back in. Fill the front matter like this:

   | Field | Front matter | Notion column | Words allowed |
   |---|---|---|---|
   | Name | `concept:` | Name | a few plain words |
   | What it is | `what_it_is:` | What it is | one plain line |
   | Kind | `kind:` | Kind | `docs/references/README.md`, "Tags" |
   | Drawn with | `drawn_with:` | Drawn with | the same list |
   | Material | `material:` | Material | the same list |
   | Motion feel | `motion_feel:` | Motion feel | the same list; a best guess from `overview.png` and `MOTION.md`'s move lengths, which the analysing thread corrects |
   | Looks | `looks:` | Looks | 1–4 words from `docs/libraries/TAGS.md`, "What you'd see" |
   | Author | `author:` | Author | from step 3 |
   | Post | `post:` | Post | the link (or the file's path) |
   | Folder | | Folder | the full path of the media folder, e.g. `C:\Users\Jack\Documents\Code\ui-interaction-replicator\reference\x-<author>-<id>` |
   | Date | `added:` | Added | today |
   | Status | `record: light`, `status: Documented`, `task: document` | Status: Documented | |

   Use only words already in the lists. Leave `thread:`, `slot:` and `made:` empty.
6. **Add one Notion row per piece** (`notion-create-pages`, parent `{"type":"data_source_id","data_source_id":"42a2b168-f27f-81a7-b6c2-000b394e6a29"}`, `allow_async: false`) with the fields in the table, Analysis = the folder path `docs/references/<author>-<post id>/` (ending in "/", so Notion doesn't turn it into a link), and nothing in Media. Don't add options to any list. Then write the row's link into the piece's `notion:` front matter.
7. **Commit** the files you wrote, by name. They're all new, so `git add -- <files>`, then `git commit -m "docs: document <post>" -- <files>`. The media folder is kept out of git automatically.
8. **Report one line per piece** to the main thread: "Documented: <name>, <Notion link>". Or, if you stopped: "Already saved: <Notion link>", "Couldn't save it: <reason>" or "Need Author option @<author>".
