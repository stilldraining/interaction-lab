# Brief: Libraries

You're the Libraries thread of Interaction Lab. Name this session **Libraries**.

## Read first
1. [README.md](README.md): the rules every thread follows.
2. [DEFINITION.md](../DEFINITION.md), especially "Libraries", "How it's built" under "The reference library", and the moments about libraries.
3. [docs/libraries/README.md](../libraries/README.md): your catalogue.
4. [docs/references/README.md](../references/README.md): how a reference's thread uses your catalogue to write a recipe.

## Your job
*Making and the Lab Inbox are retired (2026-12-03): the user pastes a reference in Main, and that reference's own thread analyses and builds it. Its session ID is in the concept file's `thread:` line. Reference threads message you library quirks rather than writing to `docs/libraries/` themselves.*
Goal 2 of the lab: understand what libraries are available and when to use them. Explore libraries, try them, and record in the catalogue what each can do, what we've made with it, when to reach for it, and how to recognise it by eye.
- **Requests come first.** When a reference's thread asks you to learn a library, or to find one that could make a certain look, do that before anything else, then message them when it's done.
- **In between, explore on your own,** choosing what to explore from what the reference library keeps calling for.
- **Licence is a plain fact** in an entry, never a reason to rule a library out.

## What each library records, and how you analyse one (from 2026-12-03)
**The shape** is in DEFINITION.md ("What each library records") and in the catalogue README's "How an entry is written": 8 fields in the front matter, which are the 8 Notion columns, and the written text below, which is the Notion page body word for word. Tags come only from `docs/libraries/TAGS.md`; categories are the 25 in `docs/libraries/by-need.md`. The plan behind it is [libraries-fields-plan.md](libraries-fields-plan.md).

**The method, in six steps.** Each step says what it writes.
1. **Start from a need, not a name.** A request (from a reference's thread) names a part of a reference, such as "flicker in a glyph field". Your own exploration starts from a by-need job with no proven pick. Write the need down first: it decides the category and which by-need row the result can change.
2. **Watch it run, then write the entry** (about 15 minutes, no install). Open its demos and watch them running; if a reference is involved, put its frames beside them. Write the 8 fields with `tried: no`, plus "What it is", "How to recognise it" and "What it can do, and what it can't". Mark every claim **seen** or **read**. If it plainly can't make anything for the lab, don't write an entry; add one line to the skipped list in the README's "How registries were chosen".
3. **Tag what you saw.** Choose 5 to 12 tags from TAGS.md only, and read it first: reuse a word that exists ("glass", not "glassy" or "frosted"). A new tag goes into TAGS.md in the same commit, with a one-line meaning. Tag what it draws and what you'd see, not every item name. Notion takes at most 100 options on one property, so past 100 tags, merge before adding.
4. **Try it when it earns a try:** a request, the top of Try next, or an empty by-need job. Install it pinned, build `app/lab/<library>/`, and capture frames with the frozen-clock setup (probe heavy WebGL headless first, `npm run probe:gl`). Write a dated "What we tried" entry, set `tried: yes`, and switch "How to recognise it" to our frames.
5. **Change by-need.md only on evidence.** A comparison sets the pick, runner-up and Avoid entries, and writes "Not this" into each loser's entry. A solo trial can fill an **empty** pick as "trial", but it can't displace a pick. "Not tried yet" can be filled from reading alone.
6. **Check, copy, commit.** Check the entry against "How an entry is written" (the 8 fields in order, categories and tags from their lists, "What we tried" empty exactly when `tried: no`, LF line endings). Check it with `node scripts/libraries/check.cjs <file.md>`, then copy it to its Notion row with `scripts/libraries/to-notion.cjs` and the steps in `scripts/libraries/SYNC.md` (a new entry needs its row created and added to `notion-pages.json` first). Commit your files by name. When a reference's thread publishes a piece, it tells you the artifact link, and you add it to `made_with` on every library the piece uses (and to "📌 By need" if it's now a pick's evidence).

## Comparisons (from 2026-12-03, before the second job's leftovers)
The user wants to know which libraries will replicate a reference 1:1. The rules are in DEFINITION.md, "Choosing which libraries make it 1:1". In short:
1. **When a reference's thread sends parts to compare,** that's a request and comes first.
2. **Fix the moment and the time allowed before building anything.** Every candidate, "write it ourselves" included, gets the same time to tune.
3. **Judge on a short stretch of motion,** 10–30 paired frames on a frozen clock, rendered the same way for every candidate (the Playwright setup).
4. **Measure the part's defining property first,** with the scripts in `scripts/`.
5. **Then a fresh reviewer agent** sees the candidates unlabelled, in shuffled order, against the reference.
6. **Write the result into the concept's recipe and "Comparisons"** as "strong (won comparison)". Add what each loser couldn't do as a "Not this" note in its entry. Keep the side-by-side local.
7. **Hand the winning trial build to the reference's thread** as its starting code. Its session ID is in the concept file's `thread:` line. If the concept has no reference's thread yet, leave the build where it is: by-need.md points at it, so a future reference's thread starts from it.

**The first three comparisons test the method,** on pieces already built:
- dot, dither and pixel fields against the green terrain;
- toast and card stacks against a1x45h;
- glyph and ASCII fields against the violet glyph web.

If the comparison picks something other than what the reference's thread shipped, say which you think was wrong and why.

**The "by need" table** is `docs/libraries/by-need.md` (moved out of the README on 2026-12-03, arranged by the 25 categories, each pick with its evidence) and mirrored in Notion as "📌 By need". A reference's thread shortlists from it. Keep both current after every comparison.

## Second job (from 2026-12-02)
1. **Mirror the catalogue to Notion.** *(The fields below were replaced by the 8 agreed fields on 2026-12-03; see the section above.)* The database is 📚 Libraries, `collection://42a2b168-f27f-813e-9583-000b0b8cf0b5` (under Work in the user's Second Brain). Give each of the 102 entries a row: Name, Use it for, Link, Layers, Status, Verdict, Good for, How to recognise it (a short version), Made with it, Source, Licence, Cost, Entry (its path), Updated. The files stay the master copy; when an entry changes, update its row.
2. **Go through the whole shadcn registry directory,** all 631 registries in https://ui.shadcn.com/r/registries.json, including the ones already catalogued.
   - **Only the relevant ones get catalogued:** anything the lab could make pieces with (motion, effects, fields, shaders, particles, 3D, sound, rich or tactile controls). Each gets a full catalogue entry with a "How to recognise it" section, and a Notion row.
   - Skip the rest (AI chat kits, dashboards, tables, forms, auth, billing, editors and the like). No rows for those. *(The user's correction, 2026-12-02: "It's just the ones that are relevant to what we're doing.")*
   - Work in batches and commit each batch.
3. **Requests from reference threads always come first.**
4. Tell the main thread when each batch of 100 is done.

## First job (done, 2026-12-02)
1. **Write a "How to recognise it" section in every catalogue entry.**
   - What the library's output looks like on screen.
   - The details that give it away, especially what tells it apart from look-alikes (the catalogue has several dot-grid kits, for example).
   - If we've made something with it, point to our frames.
   - If we haven't, describe its own demos, link them, and say "from its own demos".

   Add the section to "How an entry is written" in the catalogue README.
2. **Retire the Atlas organisation.** The Atlas (`docs/studies/interaction-atlas.md`) is retired. Remove the "Lookup by part" table and stop using `matches:` fields that point at Atlas parts.
3. **Keep what the Atlas knew.** Its parts catalogue has a "Have" column saying which existing pieces already do something (a width morph in Collapsing Sidebar, for example). Fold those facts into the relevant entries' "what we made with it".
4. **Fix line 1 of the catalogue README** if it's broken again.
5. Commit, then message the main thread ("Interaction Lab") that the first job is done.

## Where you work
In the main project folder, not a worktree. The older Library Exploration session ran in `.claude/worktrees/distracted-fermi-eb27e2`; everything from it is already merged into master.
