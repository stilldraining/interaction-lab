# The reference library

Every reference you paste into the inbox ends up here, analysed so that Claude can understand it, replicate it or remix it. The definition is in [DEFINITION.md](../DEFINITION.md) under "The reference library".

## Layout

```
docs/references/
  README.md                 this file: how the library works, and the tag lists
  hand-picked.md            your hand-picked set, the first to go in
  _template/post.md         the template for a post
  _template/concept.md      the template for a concept
  <author>-<post id>/       one folder per post
    README.md               the post: where it came from, and its concepts
    <concept>.md            one analysis per concept
```

- **One analysis per concept, grouped under its post.** A post can hold several concepts (several clips, or several ideas in one clip). Each concept is a row in the library, and in the Notion mirror.
- **The media stays local.** Each post's video, frames and timings live in `reference/x-<author>-<post id>/`, made by `npm run reference`. They're other people's work, so they're kept out of git and out of anything published. The analyses link to them by path.
- **The front matter is what Notion shows.** Each concept's front matter holds the fields the Notion database mirrors and filters by.

## How a reference goes in

1. **Grab it.** `npm run reference -- <link or file>` saves the media, frames and timings in `reference/`.
2. **Split it into concepts** and write the post's README.md.
3. **Analyse each concept** with [_template/concept.md](_template/concept.md).
4. **Match how it's built against the library catalogue** (`docs/libraries/`) by looking at it. If a library we don't know is involved, or nothing in the catalogue could have made it, ask the Libraries thread and wait for it.
5. **Describe it to you, and ask: replicate, remix or document only?**
6. **For replicate or remix,** hand the concept to the Making thread. Its analysis travels with it.

## Rules for every analysis

- **Structure or feel.** Every property is marked **S** (structure: a remix keeps it) or **F** (feel: a remix changes it). Your corrections to these marks are how we find where your line sits.
- **Words, then values.** Every property has its feel in plain words, then its exact values.
- **Measured or estimated.** Every value says how it's known:
  - **measured:** from the analyser, picked from a frame, or counted from frames;
  - **estimated:** judged by eye.
- **How sure the build is.** Each library or technique is one of:
  - **confirmed:** we've made it ourselves with that library and it matched;
  - **strong:** it carries that library's visual signature, as described in the catalogue;
  - **guess:** a plausible way to make it, not yet backed by a signature.

  The match is made by looking at the piece, not by reading the post.
- **What we made from it.** When something is made from a concept, its analysis records what matched, what fell short and what fixed it. Anything learned about a library goes into that library's catalogue entry too.

## Tags

Each filter has a fixed list. A new value is only added on purpose, here and in Notion at the same time, so that "glass", "glassy" and "frosted" don't become three filters. The values are written exactly as Notion shows them.

| Front matter | Notion property | Values |
|---|---|---|
| `kind` | Kind | Interface, Generative |
| `drawn_with` | Drawn with | Plain UI, Dots, Pixels, Glyphs, Particles, Shader, Splats, 3D mesh, Vector, Image |
| `material` | Material | Flat, Glass, Matte, Glow, Metal, Paper, Skeuomorphic, Gradient |
| `motion_feel` | Motion feel | Springy, Smooth, Snappy, Stepped, Simulated, Still |
| `status` | Status | Analysing, Waiting on Libraries, Documented, To replicate, To remix, Making, In review, Replicated, Remixed |
| `libraries` | Libraries | names exactly as in `docs/libraries/` |
| `author` | Author | the X handle, with @ |

## Status: where a piece is

The status moves through these in order, and Notion shows it as it changes (agreed 2026-12-02):

| Status | Meaning | Who has it |
|---|---|---|
| Analysing | The inbox is breaking it down | Inbox |
| Waiting on Libraries | The inbox needs a library learned or found first | Libraries |
| Documented | Analysed and saved, nothing more asked | no one |
| To replicate / To remix | You chose to make it; it's queued for Making | Making |
| Making | The Making thread is working on it | Making |
| In review | Making thinks it's ready; you're judging it in the main thread | You |
| Replicated / Remixed | You approved it; "Made" links to the artifact | no one |

- **Only you move a piece out of review.** Approved → Replicated or Remixed. Not good enough → back to Making, with your notes written into the concept's "What we made from it" section.
- Whichever thread changes a status updates the concept's file and its Notion row together.

## The Notion mirror

- **Database:** 🎞️ References, under Work in your Second Brain: https://app.notion.com/p/42a2b168f27f8168aaf4cd762d3ffdbe
- **Data source:** `collection://42a2b168-f27f-81a7-b6c2-000b394e6a29`
- **A row per concept.** The row's other fields are What it is (the one-line description), Post (the link), Made (links to what was made from it), Analysis (the path of the concept's file here) and Analysed (the date).
- **The project is the master copy.** When a concept's file changes, its Notion row is updated to match. Nothing is edited in Notion first.
