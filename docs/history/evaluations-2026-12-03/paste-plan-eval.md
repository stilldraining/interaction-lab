# Evaluation: "paste in Main, each reference gets its own thread" (2026-12-03)

Independent, read-only check. I read NOTES (end), DEFINITION, OVERVIEW, briefs README/main/analyse/piece/libraries, scripts/README, references README and both templates, the kaolti and toast-stack concept files, every script header analyse.md names, package.json, .gitignore, launch.json, the live Notion References schema, the git worktrees, and the Lab Inbox transcript (all pages list_events would return; the earliest part was compacted away, so the kaolti known-answer run itself wasn't visible).

## Short answer to the user's question
Mostly yes. The Lab Inbox's handover ("What the Lab Inbox learned") is thorough: the measuring routine, the traps, scale choice, concept splitting, structure/feel, brand stand-ins, Notion IDs and still uploads, and the corrections turned into checks are all written down, and every script it names exists. But there is **one gap that would break the first analysis**: a thread opened from a card sits in its own copy of the project (a worktree), and the reference media isn't in that copy. The grab script and the frame commands use short paths, so they'd look in, and save into, the wrong folder. There are also contradictions between the docs that a fresh thread would trip on.

## Ranked fixes

1. **Run every script from the main folder (critical).** `reference.mjs` saves to `reference/<name>` relative to wherever it's run. The clips in `reference/x-*` are kept out of git, so a worktree has none of them. A card-opened thread that follows analyse.md ("`ls reference/`", "`npm run reference -- <link>`") finds nothing, downloads again into its own copy, and every path written into the concept file (`reference/x-…/source/media-1.mp4`) then points at media that isn't in the main folder. Other threads and the blind study can't find it, and it's lost when the worktree is cleaned up. piece.md's `frames:ref` example has the same problem.
   - **docs/briefs/README.md, "Where you work":** add "Run every script and every ffmpeg command from the main folder: `cd C:/Users/Jack/Documents/Code/ui-interaction-replicator && npm run …`. Reference media, frames, stills and contact sheets always go under the main folder's `reference/x-*/` (Bash writes there work), never in your worktree. Only tracked files you commit go through the worktree route."
   - **analyse.md, "Grabbing" and step 1:** say "`ls` the main folder's `reference/`" and use the same `cd … &&` form.
   - **piece.md, step 2 and the tools table:** the same note.

2. **Fix the card prompt so it doesn't start the build steps (main.md).** The prompt says "Do piece.md's first step, then analyse". piece.md's method step 1 ("Start") says to reply that you've taken it and set the status to **Making**, before any analysis or concept file exists. Change it to: "Do the first bullet of piece.md's 'How you fit in' (detach yourself, name yourself), then analyse with analyse.md; begin piece.md's method only after the user chooses replicate or remix." Also add how a thread learns its own session ID: `get_session("self")`.

3. **Settle who adds Notion options (contradiction, and a race).** analyse.md's Notion section tells the thread to add a new Author or Libraries option itself, re-listing all of them. The README says to ask Main, and that only one thread at a time may do it. Almost every new post has a new author (the Author list has only the first five), so this comes up every time, and two threads re-listing at once can delete each other's options. **Fix:** when Main puts up the card, it adds the author's handle to Author first (it knows the handle from the link). New Libraries options go through Main. Rewrite analyse.md's "Options before rows" bullet to say so.

4. **Keep the user's choice through "Waiting on Libraries".** Status is a single value. Once a concept goes to Waiting on Libraries, nothing records whether the user chose replicate or remix, so a replacement thread can't tell. **analyse.md step 5:** "Before anything else, write the user's answer verbatim into the concept file (a `task: replicate|remix` front-matter line, added to the template)." Also **references README, status table:** "To replicate / To remix" still says "its thread card is waiting for your click", which no longer happens. Either drop the two statuses or redefine them as "the user chose; the thread is starting or waiting". And change the template's default `status: Documented` to `status: Analysing`.

5. **Make the blind study really blind now that one thread does both jobs (piece.md step 2).** The blind subagent is still independent: it's a fresh context that sees only the media. What's gone is the second independent eye. "Your table" used to be Making's, written by a different agent from the analyst; now it's the analyst's own view again, and the merge step lets the thread "argue against in writing" findings that contradict its own analysis. Changes:
   - when the same thread wrote the analysis, skip "your table" and run **two blind subagents in parallel**, one watching at normal speed for feel and one going element by element (as round 3 of the toast stack did);
   - put a **fixed prompt** for them in piece.md that the thread pastes as is, adding only the clip path and crop: no event names, timings, counts or "look for X" from the analysis. It should still tell them to cover rest, hover, drag and the idle stretches;
   - **settle disagreements only by a measurement** (a script or a frame count), never by argument, and note "analysis wrong" in place.
   - Also replace "Send corrections to the Lab Inbox" with "correct your analysis in place (analyse.md step 6)".

6. **Check usage before building (main.md, analyse.md).** Right now (get_usage, 2026-12-03 ~17:15): **Pro plan, 5-hour window 86% used, weekly 70% used with 5 days left.** main.md says to check usage "before a building thread opens", but the thread now opens at paste time and building starts later, inside the thread. **Move the check to analyse.md step 5:** before building, the thread runs `get_usage` and tells the user if the 5-hour window is above 70% or the week above 85%. With five piece threads open and Libraries reshaping ~270 files, the weekly limit is the real cap on how many threads can run.

7. **Write a Handover checkpoint, so compaction or a lost thread costs nothing.** One thread now does a full analysis (the Inbox read dozens of large contact sheets per post) and then 1–3 build rounds with review gates. That's a lot of images in one context. **analyse.md step 5:** when the user picks replicate or remix, write a short "Handover" section in the concept file (choice, slot, what to do next, open questions) and commit it; piece.md: update it at the end of every round. Bonus: hand bulk frame-viewing to subagents and keep their written results.

8. **Remove the contradictions a fresh thread would follow:**
   - **analyse.md, "Working from a worktree":** it says to "ask the main thread to bring the commit across". The README says to rebase and fast-forward master yourself. Replace the section with "follow README.md, Where you work".
   - **analyse.md, "History: the first run":** it's written as orders ("Start with a known-answer test", "Report each one to the main thread"). Move it to NOTES or cut it to one line. Keep its useful part, the summary checklist (what it is, what makes it good, the recipe, S/F marks, anything guessed or invented), and move that into step 5 as what to tell the user.
   - **analyse.md step 4:** "(by-need.md once Libraries has moved it; until then the README)" is stale; it has moved.
   - **references README, "Sizes are at 1×… (most are 2×)":** this contradicts the Inbox's lesson that "2×" is usually wrong for zoomed screen recordings. Make it match the template's Scale line (choose a working size and state the factor).
   - **references README step 4:** "Libraries runs those before the piece's thread starts" should say "while this thread waits".
   - **libraries.md:** says "opened from a Lab Inbox card", "when the Lab Inbox sends parts to compare", "requests from the Lab Inbox", "the inbox shortlists". All of these should name the reference's thread. Its "Where you work: main folder, not a worktree" is also untrue: the Libraries session's folder is `distracted-fermi-eb27e2`, 188 commits behind master.
   - **DEFINITION.md:** "Every thread works in the main project folder, not in a copy" should be "reads and previews from the main folder; commits via its worktree". "Requests from the Lab Inbox…" and "through the inbox" (What goes in first) are stale. (Main is editing this file right now, so check again.)
   - **piece.md:** the title says "(draft, replacing making.md)". The shared-files table lists `next-dev-making (3020)`, and launch.json still has `next-dev-making` and `next-dev-inbox` configs. Mark them retired or remove them, so nobody takes their ports by mistake.

9. **Several concepts in one post (analyse.md step 5, README ownership).** The flow is sound: analyse every concept, then make the one the user picks, and Main opens a card for each other one. Add:
   - ask the question **per concept**;
   - ownership is **per concept file**: the analysing thread keeps the post README and the concepts it builds or documents, and a later thread owns its own concept file and fills its own `thread:`;
   - `thread:` stays empty in a concept that nobody is building;
   - the card for a sibling concept says "analysis exists; start at piece.md". That second thread's blind study is really independent, which is a plus.

10. **Give the fresh thread a model to copy (analyse.md, Read first).** The Inbox had every earlier analysis and correction in its head. A fresh thread doesn't. Add: "Read one finished analysis end to end as a model (deployment-deck.md or the toast stack's analysis half), and skim its 'What we made from it' to see what building corrected."

11. **Small ones:**
    - Lessons about measuring go to the references README, which Main owns. Say in README "Where lessons go" that they're **sent to Main**, which adds them.
    - piece.md tells blind subagents to use `sharp`. It's only there because Next installs it (0.35.5), not in package.json. Main should pin it as a devDependency.
    - `edge-track`, `sample-colours` and `coverage` have no npm command, though piece.md's rule says reusable scripts get one. Add `measure:edges`, `measure:colours` and `measure:coverage`, or relax the rule.
    - README step 3 says to fill in `slot:` at the start. An analysis needs no dev server, so say "`slot: none` until building".
    - The Notion database is called 🎞️ in the docs, but its icon is 🤖. The analyse brief already says so; it's harmless.

## What the Inbox used that isn't in the files (from the transcript)
- Nothing major beyond fix 1 and the model-analysis habit in fix 10. It viewed contact sheets as images, wrote two measuring scripts on the spot (now in scripts/), grepped the catalogue for look-alikes and "What we made with it", checked the Atlas studies, made a Notion row with a still per concept, committed each analysis as soon as it was written, and corrected analyses in place when builds disagreed. All of that is now written down. Its own early handover habit (a summary to Main per analysis) becomes the in-thread description; make sure the checklist travels (fix 8).
- **Scripts named in analyse.md and piece.md:** all present. `reference`, `analyse`, `frames:ref/piece/pair`, `measure:ring/stack`, `probe:gl`, `record` and `butterfly:mask` are npm commands in package.json. `edge-track.mjs`, `sample-colours.mjs`, `coverage.mjs`, `export-piece.mjs` and `serve-export.mjs` are run with `node`. The ffmpeg path `node_modules/ffmpeg-static/ffmpeg.exe` exists.

## Is the analysis-to-building hand-off sound?
Yes, the order is: analyse, ask, (wait on Libraries), set Making, build, gate, In review, the user's verdict in the same thread. Keeping one thread is a net gain: no relaying, and the builder knows the analysis's doubts. The costs are a bigger context (fix 7), less independence (fix 5) and a lost replicate/remix choice while waiting (fix 4).

## Verdict
**Nearly ready.** Before the user pastes the first new reference, make fixes 1–4. They're short text edits to README, analyse.md, main.md, piece.md, the template and the references README. Without fix 1 the first analysis will save its media in the wrong place. Without fix 2 the thread may mark the piece Making before analysing it. Fixes 5–8 can follow the same day. Given usage (86% of the 5-hour window, 70% of the week), start with **one** new reference end to end as the test, rather than several at once.
