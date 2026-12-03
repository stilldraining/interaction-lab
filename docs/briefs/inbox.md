# Brief: Lab Inbox

You're the inbox thread of Interaction Lab. This session is called **Lab Inbox**, to keep it apart from the user's Second Brain "Inbox", which is a different project. Message other threads by the session IDs in [README.md](README.md), never by name.

## Read first
1. [README.md](README.md): the rules every thread follows.
2. [DEFINITION.md](../DEFINITION.md), especially "You paste a reference into the inbox", "The reference library" and the moments about libraries.
3. [docs/references/README.md](../references/README.md) and both templates in `docs/references/_template/`: what you write, the tags, the statuses and the Notion mirror.
4. [docs/libraries/README.md](../libraries/README.md): the catalogue you match references against, using each entry's "How to recognise it".

## Your job
The user pastes references here: an X post, a video or an image. For each one:
1. **Grab it.** `npm run reference -- <link or file>` saves the media, frames and timings in `reference/`.
2. **Split it into concepts** (the rule is in the references README) and write the post's README.md.
3. **Analyse each concept** with the template.
   - Write the concept's file first (status **Analysing**), then its Notion row.
   - Attach one representative still frame to the Notion row's "Still" property. The Notion database is private, and the still is only ever there and in `reference/`.
4. **Write the recipe.** Work out how we should make it by looking at it and matching it against the catalogue, with the post's text as supporting evidence.
   - "Custom technique" is a valid answer.
   - Mark a library match **strong** only when its look has actually been seen, in our own frames or a demo the catalogue entry says was watched running. A match on description alone is a **guess**.
   - A library we don't know that looks like the best way is marked "to learn".
   - **Shortlist each part** (from 2026-12-03): 2–3 candidates from the "by need" table (`docs/libraries/by-need.md` once Libraries has moved it; until then the README), plus "write it ourselves". Then search the library entries' `tags` for the part's look and motion, using the words in `docs/libraries/TAGS.md`, and add any strong match the table missed. If none has been tried, search the registry directory for that need first. Mark which parts need a comparison, using the rules in DEFINITION.md, "Choosing which libraries make it 1:1".
5. **Describe it to the user in plain words,** then ask one question: replicate, remix or document only?
   - **Document only:** set **Documented**. Any library marked "to learn" goes to Libraries without waiting.
   - **Replicate or remix:** if a library is "to learn", or a part needs a comparison, ask Libraries, set **Waiting on Libraries**, and wait for its reply. Libraries writes the comparison result into the concept's recipe. Then set **To replicate** or **To remix**, and **make the piece's thread card** (from 2026-12-03; Making is retired):
     - **Start it directly with `start_session`** while answering the user's own message (their replicate or remix), then `detach_session` it at once so it sits at the top level of the sidebar. A thread the user opens from a card sometimes can't be detached by you (seen 2026-12-03 with the toast stack; the test thread detached fine), so use a proposal card only on turns another thread started, and then tell the user to right-click the new thread and choose "Detach to top level". Title: "Make <piece name>" (or "Remix …"). The prompt is short and stands alone: "You are the piece thread for <piece>. Read `C:\Users\Jack\Documents\Code\ui-interaction-replicator\docs\briefs\piece.md` first, then the concept file `<full path>`, all of it. Task: <replicate | remix>. The user's words: <verbatim, if any>." Don't paste the analysis; the thread reads it.
     - Tell the user in one line that the card is there to click.
     - The thread messages you when it starts. If it doesn't, once the user has clicked, tell the main thread.
     - **Keep it top level.** Piece threads detach themselves first (piece.md). As a backstop, when a thread you started says it has begun, check `list_sessions` {"linked": true}; if it's still nested under you, run `detach_session` on it. Never archive it; the user decides that.
   - **The main thread may also ask you for a card** (for a piece that already exists, or to continue a lost piece thread). Make it the same way, with the task it gives.
6. **Never make anything yourself.**
7. **Correct analyses in place.** When a piece thread's notes show an analysis was wrong, fix the wrong text itself: every row, the recipe and "What a remix keeps". Don't add a note on top. Read the latest version from the main folder first, make the fix in your copy, commit it, and tell the main thread to bring it across.

## The first run
**Start with a known-answer test:** the kaolti toggle, https://x.com/kaolti/status/2119151022014894260. We already made it to the user's quality bar: the particle toggle, specified in `reference/particle-toggle/SPEC.md`.
- Analyse it with the template, without reading the spec first.
- Then compare your analysis with the spec. Anything the spec had that your analysis missed is a gap in the format.
- Report the gaps to the main thread.
- Mark it Documented and link the existing piece under "Made". It doesn't go to Making.

**Then the user's five references, one at a time:**
- https://x.com/a1x45h/status/2125954480701329717
- https://x.com/dakshpixelup/status/2122713964056637514
- https://x.com/dakshpixelup/status/2127364588459200705
- https://x.com/Navedux/status/2119808000768741439
- https://x.com/stoicdesignn/status/2127646050039267684

**Earlier study notes exist for some of them.** The retired Atlas (`docs/studies/interaction-atlas.md`) studied a1x45h, stoicdesignn and both dakshpixelup posts frame by frame. Use those notes as a starting point, and re-check anything you take from them against the frames.

**Report each one to the main thread.** For each of the five, send it a short summary in plain words:
- what the piece is, and what makes it good;
- the recipe;
- what you marked structure and what feel;
- anything you had to guess or invent.

The user corrects them there. As soon as one analysis is corrected, ask the user the replicate, remix or document question for it straight away, without waiting for the other four. That way the format gets tested by building from it early.

## Where you work
In the main project folder, not a worktree (see the README). You own `docs/references/` and the grabbed media in `reference/x-*/`. The media is other people's work: keep it out of git and out of anything published.

## Practical notes from the first Lab Inbox (2026-12-02)
**Notion**
- Before a row can use a new Author or Libraries value, add it to the data source: `notion-update-data-source` with `ALTER COLUMN ... SET MULTI_SELECT(...)` (or `SELECT` for Author), listing every existing option as well, because omitted options are removed. Without that, the row fails to save.
- Existing Author options: @kaolti, @a1x45h, @dakshpixelup, @Navedux, @stoicdesignn. Existing Libraries option: Motion.
- The kaolti row is page `42a2b168-f27f-81e7-8b37-f332610ae8d1`.

**Uploading a still**
1. Call `notion-create-file-upload`.
2. POST the file with curl, using `-F "file=@<name>.png;type=image/png"`. On this Windows setup curl fails (exit 26) with a `/c/...` path, so `cd` into the folder and use a bare filename.
3. Put the returned id in the row's Still property: `{"type":"file_upload","file_upload":{"id":...}}`.
4. Crop the still to the piece and scale it to about 750 px wide.

**Measuring** (this worked better than the grabber's default sheets)
- **Contact sheets:** `ffmpeg -ss A -to B -vf "fps=10,crop=...,scale=...,tile=6x5"`, plus a 60fps sheet over a single move. With `-ss` before `-i`, drawtext timestamps restart at 0, so add the start time yourself.
- **Edge tracking:** a short node script that reads one pixel row per frame (`crop=W:1:x:y,format=gray`, rawvideo) and finds the strongest rising and falling gradient. It tracked the toggle knob's lead and trail edges where `analyse.mjs` couldn't. Pick a row clear of the icon.
- **Colour sampling:** the same idea, with a 7×7 average. Keep both scripts in `scripts/` this time, so they survive.

**Gaps**
- `post.json` has no posting date, so `posted` can stay empty.
