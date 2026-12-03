# The reference library

Every reference you paste (in the main thread) ends up here: documented ones as a light record, and ones being made fully analysed, so that Claude can replicate or remix them. The definition is in [DEFINITION.md](../DEFINITION.md) under "The reference library".

## Layout

```
docs/references/
  README.md                 this file: how the library works, and the tag lists
  hand-picked.md            your hand-picked set, the first to go in
  _template/post.md         the template for a post
  _template/concept.md      the template for a concept
  <author>-<post id>/       one folder per post, named like the grabber names it: lowercase, with anything that isn't a letter or digit turned into a hyphen (@disarto_max → disarto-max-2030687616652193795)
    README.md               the post: where it came from, and its concepts
    <concept>.md            one analysis per concept
```

- **One analysis per concept, grouped under its post.** A post can hold several concepts (several clips, or several ideas in one clip). Each concept is a row in the library, and in the Notion mirror.
- **The media stays local.** Each post's video, frames and timings live in `reference/x-<author>-<post id>/`, made by `npm run reference`. They're other people's work, so they're kept out of git and out of anything published. The analyses link to them by path.
- **The front matter is what Notion shows.** Each concept's front matter holds the fields the Notion database mirrors and filters by.

## How a reference goes in

1. **You paste it in the main thread, which asks: document, replicate or remix?**
2. **Document:** a background helper saves it as a light record ([briefs/document.md](../briefs/document.md)): all its media, the post's page, one short file per piece and a Notion row. No measuring, no recipe. Stop there.
3. **Replicate or remix:** the main thread grabs it (`npm run reference -- <link or file>` saves the media, frames and timings in `reference/`) and starts the reference's own thread, which does the rest ([briefs/analyse.md](../briefs/analyse.md)). It **splits it into concepts** and writes the post's README.md; for several concepts it asks you straight away whether to make all of them or only some.
4. **Analyse the concept being made** with [_template/concept.md](_template/concept.md) (a full record).
5. **Shortlist, then work out how we should make it** (the recipe). For each part, list 2–3 candidates from the "by need" table in `docs/libraries/by-need.md`, then a search of the entries' `tags` (words in `docs/libraries/TAGS.md`), plus "write it ourselves". If none of them has been tried, search the registry directory for that need first. Note which parts need a comparison (rules in DEFINITION.md, "Choosing which libraries make it 1:1"); Libraries runs those before building starts. Look at it and match it against the library catalogue (`docs/libraries/`), using the post's text as supporting evidence. "Custom technique" is a valid answer and doesn't wait on anyone. When a library we don't know looks like the best way (the post names one, or the look clearly comes from a library rather than custom code), note it in the recipe as "to learn".
6. **Ask the Libraries thread** to learn any library marked "to learn", or run any comparison, and wait for it (status: Waiting on Libraries). Then the same thread builds it (status: Making) and you review it there.

**A file from the user's computer** has no post: its folders are `reference/local-<short-name>/` and `docs/references/local-<short-name>/`, Author stays empty, and the post link is the file's path.

## Splitting a post into concepts

A **concept** is one thing someone could make and use on its own: a component, a control, a scene.
- Everything that belongs to that thing stays in its concept, even when it's a separate little moment (a1x45h's Done button squishing is part of the card deck, not a concept of its own).
- A post gets a second concept only when it shows a second independent thing: another clip of something different, or one clip showing two things that don't depend on each other.
- When in doubt, keep it as one concept and say so in the post's notes.

## Rules for every analysis

- **Structure or feel.** Every property is marked **S** (structure: a remix keeps it) or **F** (feel: a remix changes it). Your corrections to these marks are how we find where your line sits.
- **Words, then values.** Every property has its feel in plain words, then its exact values.
- **Measured, estimated or invented.** Every value says how it's known:
  - **measured:** from the analyser, picked from a frame, or counted from frames;
  - **estimated:** judged by eye;
  - **invented:** the clip doesn't show it, so it was made up (behaviour a real control needs, for example).
- **Sizes are at 1×.** Note the clip's scale first (don't assume 2×: most clips are zoomed screen recordings; see analyse.md, "Choosing the scale"), then give every size as CSS pixels at 1×.
- **Measuring lessons from the first replica** (a1x45h, 2026-12-02):
  - **Count short events in frames.** Count them at the clip's full frame rate, never as a guess in milliseconds. A one-frame pop is one frame.
  - **Measure displacements, don't eyeball them.** If the tools can't track something (a low-contrast edge, for example), write "not measured" rather than an estimate.
  - **Fit expansions to a law.** If a ring or wave grows like √t, or linearly, give the law, not an easing curve.
  - **Check bright colours against samples.** Estimates of glowing colours tend to come out too bright.
  - **Note layering and how things dim.** Say which element stays on top during a move, and whether things behind darken or fade.
  - **Time recurring events by measuring them.** Track a quantity frame by frame (white coverage, for example), never time events from a low-frame-rate strip.
  - **Sample marks at their centres, and count grids exactly.** The brightest pixels are compression ringing and read about 10% too bright. Give a grid as columns × rows, plus its pitch and offset.
  - **Resample X clips to a steady frame rate before counting frames.** X's MP4s are variable frame rate. Extracting frames without an `fps=` filter pads them to the 120 timebase, and every timing comes out about 2.2× too slow. Use `npm run frames:ref`, which always resamples. Only clips whose `fps` differs from their `tbr` in ffmpeg's probe line are affected, but resampling every time is the safe habit. *(Found by Making on the toast stack, 2026-12-03. The Lab Inbox re-checked all five first-run analyses: only a1x45h was affected, and it's re-timed.)*
- **How sure the build is.** Each library or technique is one of:
  - **confirmed:** we've made it ourselves with that library and it matched;
  - **strong (won comparison):** it beat the other candidates in a comparison against this reference (see "Choosing which libraries make it 1:1" in DEFINITION.md). It becomes confirmed once the piece thread's final frame-by-frame check passes;
  - **strong:** it carries that library's visual signature, and that look has actually been seen, in our own frames or a demo the catalogue entry says was watched running;
  - **guess:** a plausible way to make it, including a match on the catalogue's description alone.

  The match is made mainly by looking at the piece. The post's text is supporting evidence, never the only evidence.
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
| Analysing | The reference's thread is breaking it down | That thread |
| Waiting on Libraries | The reference's thread needs a library learned or found first | Libraries |
| Documented | Saved for later (a light record, or a full one nobody is making) | no one |
| To replicate / To remix | You chose to make it, but its thread hasn't started yet (a queued piece from a post with several) | The main thread, which starts its thread |
| Making | The piece's own thread is working on it | The piece's thread |
| In review | The piece's thread thinks it's ready; you're judging it in the piece's own thread | You |
| Replicated / Remixed | You approved it; "Made" links to the artifact | no one |

- **Only you move a piece out of review.** Approved → Replicated or Remixed. Not good enough → the piece's thread keeps working, with your notes written into the concept's "What we made from it" section. The piece's thread makes the change, on your word.
- **The file comes first.** The reference's thread writes the concept's file (status Analysing), then creates its Notion row. Whichever thread changes a status updates the file and the Notion row together. Status isn't kept anywhere else.
- **One status per concept, showing the latest.** If a concept is replicated and also remixed, or remixed again, every piece made from it is listed under "Made" and in "What we made from it".

## The Notion mirror

- **Database:** 🎞️ References, under Work in your Second Brain: https://app.notion.com/p/42a2b168f27f8168aaf4cd762d3ffdbe
- **Data source:** `collection://42a2b168-f27f-81a7-b6c2-000b394e6a29`
- **A row per concept.** The row's other fields are What it is (the one-line description), Post (the link), Made (links to what was made from it), Analysis (the post's folder here, `docs/references/<author>-<id>/`, ending in "/" so Notion doesn't turn it into a link), Folder (below), Added (the date) and Looks (1–4 words from `docs/libraries/TAGS.md`, "What you'd see").
- **The project is the master copy; Notion is a view.** When a concept's file changes, its Notion row is updated to match. Nothing is edited in Notion first.
- **Each row has "Folder":** the full path of the reference's media folder on this computer (`reference/<folder>/`), to copy into File Explorer. Media isn't uploaded to Notion (the user's decision, 2026-12-03); the media is never in git or anything published. (Rows from before 2026-12-03 also have one still frame in "Media".)
- **Two kinds of record** (`record:` in the file): **light** for a documented reference (what it is, tags, media; [briefs/document.md](../briefs/document.md)) and **full** once it's analysed for making ([briefs/analyse.md](../briefs/analyse.md)). A light record becomes full in the same file when the user chooses to make it.
