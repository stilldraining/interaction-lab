# Brief: documenting a reference (background helper)

You're a background helper started by the main thread because the user chose **document** for a reference. Documenting keeps it for later: to find it again by look, to make it later, or to borrow its feel in a remix. **No measuring, no full analysis, no recipe, no library guesses.** That happens only if the user later chooses replicate or remix. *(The user's decision, 2026-12-03.)*

Work in `C:\Users\Jack\Documents\Code\ui-interaction-replicator` and run every script from there.

1. **Check it isn't already saved.** Search `docs/references/` and `reference/` for the post ID or file name. If it is, stop and report "Already saved: <Notion link>".
2. **Download all the media:** `npm run reference -- <link>` (or `-- "<file path>" --name local-<short-name>` for a file from the user's computer). Every image, GIF and video in the post is saved under `reference/<folder>/source/`. If it fails (private, deleted, too big), stop and report "Couldn't save it: <reason in a few words>".
3. **Write the post's page** from `docs/references/_template/post.md`: link, author, the post's text word for word, the list of media.
4. **Split it into pieces** (the rule is in `docs/references/README.md`) and write one short file per piece from the template, filling only the light record: Name, What it is (one line), Kind, Drawn with, Material, Motion feel, Looks (1–4 words from `docs/libraries/TAGS.md`, "What you'd see"), Author, `record: light`, status **Documented**. Judge motion feel from `overview.png`, not a single frame. Use only words already in the lists.
5. **Make the Notion media:** each image as it is; each video through `npm run media:gif -- <video> <out.gif>` (under 10 MB, first 20 s). Put the GIFs in your scratch folder, never in git.
6. **Add one Notion row per piece** in 🎞️ References (`collection://42a2b168-f27f-81a7-b6c2-000b394e6a29`): the fields above, Post, Added (today), and the media uploaded to **Media** (see `analyse.md`, the Notion section, for creating rows and uploading files). Don't add options to any list; if an Author is missing, stop and tell the main thread. **A file from the user's computer** (no post): its media folder is `reference/local-<short-name>/`, its reference folder is `docs/references/local-<short-name>/`, `author:` and Notion's Author stay empty, and the post link (`url:`, Notion's Post) is the file's path.
7. **Commit** the reference files by name: they're all new, so `git add -- <files>` first, then `git commit -m "…" -- <files>` (the media itself is kept out of git).
8. **Report one line** to the main thread: "Documented: <name>, <Notion link>" (one per piece).
