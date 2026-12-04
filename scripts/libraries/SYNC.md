# Copying library entries to Notion

The files in `docs/libraries/` are the master copy. Each entry is one row in the Notion database 📚 Libraries
(data source `collection://42a2b168-f27f-813e-9583-000b0b8cf0b5`): the 8 front-matter fields are its properties,
and the text below them is its page body, word for word. "📌 By need" mirrors `by-need.md`.

## Steps

1. **Check the entries.** `node scripts/libraries/check.cjs` (or name the files). Fix anything it reports first.
2. **Make the rows.** `node scripts/libraries/to-notion.cjs <out folder> <file.md ...>`, or `--since <git ref>` for
   everything changed since a commit. Use a scratch folder outside the project. It writes one `<name>.json` per row
   and `list.txt`.
3. **A new entry has no row yet.** The script lists it at the end. Create the row in 📚 Libraries with the Notion
   `create-pages` tool (parent: the data source above), add `"<name>.md": "<its page URL>"` to
   `scripts/libraries/notion-pages.json`, and run step 2 again.
4. **Send each row.** Two calls with the Notion `notion-update-page` tool, both with `allow_async: false`:
   - `command: "update_properties"`, `page_id: <page>`, `properties: <properties exactly as in the file>`.
     Category and Tags are already JSON strings; pass them unchanged.
   - `command: "replace_content"`, `page_id: <page>`, `new_str: <content exactly as in the file>`.

   For more than about ten rows, split `list.txt` and give each agent a part with the brief below.
5. **Check Notion.** With SQL through `notion-query-data-sources`: the row count should equal the number of entries,
   and no row should have empty Tags or Category.
6. **by-need.md changed?** Copy it into the "📌 By need" page by hand (its URL is in `notion-pages.json`).

## Things that are fine

- A `markdown_parser_warning` about `<name>` or another placeholder: Notion keeps it as plain text.
- Page IDs starting `42b2…` instead of `42a2…`: those are rows added later.

## Brief for a sync agent

> Copy a batch of library rows into Notion. Your batch is `<list file>`; each line is `<name>.md`, and its row is
> `<out folder>/<name>.json` with `page`, `properties` and `content`. For each row, read the file just before you
> send it, then make the two `notion-update-page` calls in step 4 of `scripts/libraries/SYNC.md`, passing the
> properties and content exactly as in the file. Don't fetch pages unless a call fails. If a call fails, retry
> once. If `replace_content` says child pages would be deleted, don't set `allow_deleting_content`: skip that body
> and report it. Don't touch git or project files, don't delete or create anything in Notion, and don't change the
> schema or views. Report how many rows you did, and each failure with its file, the call and the exact error.

## Why the Notion side looks the way it does

- Notion takes at most 100 options on one property, and option names can't contain commas. That's why TAGS.md stays
  under 100 and no category has a comma.
- `ALTER COLUMN ... SET MULTI_SELECT(...)` removes every option you leave out, and its values on every row.
- The Rank property isn't one of the 8 fields: it holds the Try next order from `docs/libraries/README.md` for the
  "Try next" view. Change it there by hand when the README's Try next list changes.
- The views are All, one per category in by-need order, then Try next. Each category view filters on Category,
  sorts tried first then by name, and shows the 8 columns. There's no tool to delete a view; reuse one instead.
- Notion can't store a `file:///` link: it turns it into a broken `app.notion.com` link. So a piece's video in
  `made_with` (a real link in the file) goes to Notion as code text, which can be copied into a browser.
