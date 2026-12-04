# The reference library

What a saved post and a piece's record look like, and how they're mirrored in Notion. Who writes them, and when, is in the briefs: documenting writes the post's page ([briefs/document.md](../briefs/document.md)); a piece thread writes each piece's record ([briefs/piece.md](../briefs/piece.md), step 3).

## Layout

```
docs/references/
  README.md               this file
  hand-picked.md          your hand-picked set, the first to go in
  _template/post.md       the post's page
  _template/piece.md      a piece's record
  <post>/                 one folder per post
    README.md             the post's page (written by documenting)
    <piece>.md            one record per piece made from it (written by its piece thread)
```

- **Folder names.** The grabber names an X post's media folder `reference/x-<author>-<post id>/`: lowercase, anything that isn't a letter or digit turned into a hyphen (@disarto_max → `x-disarto-max-<id>`). The post's folder here, `<post>`, is the same name without `x-`. A file from the user's computer uses `local-<short-name>` in both places, and has no author.
- **A new piece's record is named after its code folder:** `<piece>.md` for `components/<piece>/`. That's how the export finds it. Older records keep their names (`tracked-pixel-butterfly.md`, `ascii-threat-map-hero.md`, `pixel-day-night-toggle.md`); the `record` field in the piece's `piece.json` links them.
- **The media stays local.** Everything in `reference/<folder>/` is other people's work: kept out of git and out of anything published. The records point to it by path.
- **Older files.** Records written before 2026-12-04 have older front matter (`concept:`, `slot:`, `looks:`, S/F marks). A piece thread that takes one over brings it to the template's shape. Two older piece files with status Documented (orange lattice, violet glyph web) are reused, not duplicated, if those pieces are made.

## The post's page
[_template/post.md](_template/post.md): the link (or the file's path), the author, the post's text word for word, and the list of media. Its title, "@author: a few words" (or "<a few words> (local file)"), is also its Notion row's Name.

## A piece's record
[_template/piece.md](_template/piece.md). Short. Front matter:

| Field | Holds |
|---|---|
| `piece` | The piece's name, in a few plain words (Notion's Name) |
| `post` | The post's folder name here |
| `task` | replicate or remix |
| `status` | Making, In review, Replicated, Remixed or Parked (below) |
| `thread` | The piece thread's session ID |
| `notion` | The piece's Notion row link |
| `libraries` | Library names exactly as in `docs/libraries/` |
| `made` | Every published round's artifact link, on one line: `made: [link, link]`. Filled by `npm run round -- published`; the one home for a piece's links |
| `video` | Once approved: the approved round's MP4 as a `file:///` link, `file:///C:/Users/Jack/Documents/Code/ui-interaction-replicator/showcase/videos/<piece>-round-<N>.mp4` (piece.md, step 10) |
| `added` | The date the record was made |

**Every value is marked how it's known:**
- **measured:** by a script, or counted from frames;
- **estimated:** judged by eye;
- **invented:** the clip doesn't show it, so it was made up (behaviour a real control needs).

**How sure a recipe pick is:** **guess** (plausible, or matched on a description alone), **strong** (its look has actually been seen, in our own frames or a demo watched running), **won a comparison** (it beat the other candidates against this reference).

## Statuses
| Status | Meaning |
|---|---|
| Making | The piece thread is working on it (analysing, waiting on Libraries, building or checking) |
| In review | Published and waiting for your verdict in the piece's thread |
| Replicated / Remixed | You approved it |
| Parked | You said to park it |

Whoever changes a status changes the record first, then the Notion row. Other statuses in Notion are from before 2026-12-04; don't use them.

## Notion
Two databases under Work in the Second Brain. The project's files are the master; Notion mirrors them, and nothing is edited in Notion first. Only Main edits option lists (Author and any other select): ask it.

**📮 Posts** (`collection://42b2b168-f27f-81ba-adcd-000ba36dad38`): one row per saved post, added by documenting.

| Column | Holds |
|---|---|
| Name | "@author: a few words" (or "<a few words> (local file)"), the post page's title |
| Post | The link (blank for a file from the user's computer) |
| Author | The X handle with @ (an existing option; empty for a local file) |
| Folder | The full path of the media folder, e.g. `C:\Users\Jack\Documents\Code\ui-interaction-replicator\reference\x-<author>-<id>` |
| Page | The post page's path, `docs/references/<post>/README.md` |
| Added | The date |
| Pieces | The pieces made from it (the other end of Post row; fills itself) |

**🤖 References** (`collection://42a2b168-f27f-81a7-b6c2-000b394e6a29`): one row per piece, added by its piece thread when it writes the record.

| Column | Holds |
|---|---|
| Name | The piece's name |
| What it is | The record's one line |
| Post row | The post's row in 📮 Posts (find it by Post, or by Folder for a local file) |
| Status | As in the record |
| Made | The record's `made:` links, updated every round |
| Analysis | The record's path, `docs/references/<post>/<piece>.md` |
| Video | The record's `video:` link, once approved. The MP4 itself stays in the project (`showcase/videos/`), never uploaded: Notion has a file limit |
| Added | The date |

Other columns (Looks, Media, Kind and the rest) are from before 2026-12-04: leave them as they are.

**Writing a row:** fetch the data source first for the current columns and options. Create with `notion-create-pages`, parent `{"type":"data_source_id","data_source_id":"<the collection ID>"}` and `allow_async: false`, so you get the page link back; update with `notion-update-page`. A relation takes a JSON list of page links (`"[\"https://www.notion.so/…\"]"`). A date is `date:Added:start` plus `date:Added:is_datetime: 0`. Write a path ending in "/" or as plain text so Notion doesn't turn it into a link.
