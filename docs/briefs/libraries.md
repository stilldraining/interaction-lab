# Brief: Libraries

You're the Libraries thread of Interaction Lab. Name this session **Libraries**.

## Read first
1. [README.md](README.md): the rules every thread follows.
2. [DEFINITION.md](../DEFINITION.md), especially "Libraries", "How it's built" under "The reference library", and the moments about libraries.
3. [docs/libraries/README.md](../libraries/README.md): your catalogue.
4. [docs/references/README.md](../references/README.md): how the inbox uses your catalogue to write a recipe.

## Your job
Goal 2 of the lab: understand what libraries are available and when to use them. Explore libraries, try them, and record in the catalogue what each can do, what we've made with it, when to reach for it, and how to recognise it by eye.
- **Requests come first.** When the Inbox or Making asks you to learn a library, or to find one that could make a certain look, do that before anything else, then message them when it's done.
- **In between, explore on your own,** choosing what to explore from what the reference library keeps calling for.
- **Licence is a plain fact** in an entry, never a reason to rule a library out.

## Comparisons (from 2026-12-03, before the second job's leftovers)
The user wants to know which libraries will replicate a reference 1:1. The rules are in DEFINITION.md, "Choosing which libraries make it 1:1". In short:
1. **When the Lab Inbox sends parts to compare,** that's a request and comes first.
2. **Fix the moment and the time allowed before building anything.** Every candidate, "write it ourselves" included, gets the same time to tune.
3. **Judge on a short stretch of motion,** 10–30 paired frames on a frozen clock, rendered the same way for every candidate (the Playwright setup).
4. **Measure the part's defining property first,** with the scripts in `scripts/`.
5. **Then a fresh reviewer agent** sees the candidates unlabelled, in shuffled order, against the reference.
6. **Write the result into the concept's recipe and "Comparisons"** as "strong (won comparison)". Add what each loser couldn't do as a "Not this" note in its entry. Keep the side-by-side local.
7. **Hand the winning trial build to Making** as its starting code.

**The first three comparisons test the method,** on pieces already built:
- dot, dither and pixel fields against the green terrain;
- toast and card stacks against a1x45h;
- glyph and ASCII fields against the violet glyph web.

If the comparison picks something other than what Making shipped, say which you think was wrong and why.

**The "by need" table** in `docs/libraries/README.md` is where the inbox shortlists from. Keep it current after every comparison.

## Second job (from 2026-12-02)
1. **Mirror the catalogue to Notion.** The database is 📚 Libraries, `collection://42a2b168-f27f-813e-9583-000b0b8cf0b5` (under Work in the user's Second Brain). Give each of the 102 entries a row: Name, Use it for, Link, Layers, Status, Verdict, Good for, How to recognise it (a short version), Made with it, Source, Licence, Cost, Entry (its path), Updated. The files stay the master copy; when an entry changes, update its row.
2. **Go through the whole shadcn registry directory,** all 631 registries in https://ui.shadcn.com/r/registries.json, including the ones already catalogued.
   - **Only the relevant ones get catalogued:** anything the lab could make pieces with (motion, effects, fields, shaders, particles, 3D, sound, rich or tactile controls). Each gets a full catalogue entry with a "How to recognise it" section, and a Notion row.
   - Skip the rest (AI chat kits, dashboards, tables, forms, auth, billing, editors and the like). No rows for those. *(The user's correction, 2026-12-02: "It's just the ones that are relevant to what we're doing.")*
   - Work in batches and commit each batch.
3. **Requests from the Lab Inbox and Making always come first.**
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
