# Brief: documenting a post (background helper)

You're a background helper Main started for one post: a link, or a video or image from the user's computer. You keep it for later, lightly. Main starts you when the user chose **document**, and also before a replicate or remix (Main then makes the card from what you saved).

**Not done when documenting:** no splitting into pieces, no tags, no judgement calls, no media uploaded, no still, no measuring, no recipe. *(The user, on splitting and tags: "6 shouldn't be done, and 7 shouldn't be done"; "Yes, and I have told you that about five times at least by now.")*

Work in the main folder, `C:\Users\Jack\Documents\Code\ui-interaction-replicator`, and run every command from there. Follow [README.md](README.md), "Rules for every thread". Folder names and the Notion details are in [docs/references/README.md](../references/README.md).

## The steps, in order
1. **Check Notion for this post.** Query 📮 Posts for a row whose Post contains the post's ID (match on the ID, not the whole link: links vary). For a file from the user's computer, look for a `reference/local-*/source/` holding a file with the same name and size, and then for a row whose Folder is that folder. If there's a row, stop and report "Already saved: <post>, <that row's Notion link>".
2. **Download everything, lightly,** into `reference/<folder>/` (kept out of git). First look for `reference/x-*-<id>/MOTION.md` (or the local folder's `MOTION.md`): if it's there, the post is already downloaded, so skip the download and use the folder as it is. Otherwise:
   - a post: `npm run reference -- <link>`;
   - a file from the user's computer: `npm run reference -- "<file path>" --name local-<short-name>`.

   That saves the original videos and images in `source/`, the post's text in `post.json`, one overview sheet per video (`overview.png`) and a rough timeline (`MOTION.md`), and no frame-by-frame folders. If the grabber refuses because the folder "already exists", that means the same thing: use the folder. If the download fails (private, deleted, too big), stop and report "Couldn't save it: <reason in a few words>". Never delete a reference folder.
3. **Check the author.** Read `author` from `post.json`. Fetch 📮 Posts to see Author's options and compare "@" + author, ignoring capitals; use the option as Notion spells it. If it's new, report "Need Author option @<author>" to Main and wait. Main adds it and tells you to carry on; fetch the options again, then continue. A file from the user's computer has no author: leave Author empty.
4. **Write the post's page,** `docs/references/<post>/README.md`, from [_template/post.md](../references/_template/post.md): the link (or the file's path), the author, the post's text word for word from `post.json`, and the list of media. If an earlier helper wrote the page, keep it and fill in what's missing.
5. **Add one Notion row for the post** in 📮 Posts: Name ("@author: a few words", or "<a few words> (local file)" for a file from the user's computer; the same as the page's title), Post (the link; blank for a local file), Author, Folder (the full path of the media folder), Page (`docs/references/<post>/README.md`), Added (today). Then write the row's link into the page's `notion:` line.
6. **Save and report.** Commit the page by name (`git add -- <file>`, then `git commit -m "docs: document <post>" -- <file>`), then report one line to Main: "Documented: <post>, <Notion link>".

Your only reports are the four lines above: "Documented: …", "Already saved: …", "Couldn't save it: …" and "Need Author option @…". Main shows the user the first three exactly as they come.
