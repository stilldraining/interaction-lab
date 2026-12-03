# Analysing a reference (for a reference's own thread)

Until 2026-12-03 this was the Lab Inbox's brief. Now **each reference gets its own thread**, started by the main thread when the user pastes it, and that thread analyses the reference itself, then makes it if the user chooses. Follow this guide for the analysis, then [piece.md](piece.md) for the making. The Lab Inbox is retired.

## Read first
0. **Run every script from the main folder** (`cd C:/Users/Jack/Documents/Code/ui-interaction-replicator && npm run …`), so grabbed media lands in the main folder's `reference/`, not your worktree (README, "Where you work").
1. [README.md](README.md): the rules every thread follows.
2. [DEFINITION.md](../DEFINITION.md), especially "You paste a reference", "The reference library" and the moments about libraries.
3. [docs/references/README.md](../references/README.md) and both templates in `docs/references/_template/`: what you write, the tags, the statuses and the Notion mirror.
4. One finished analysis as a model, e.g. `docs/references/kaolti-2119151022014894260/pixel-day-night-toggle.md`.
5. [docs/libraries/by-need.md](../libraries/by-need.md), [docs/libraries/TAGS.md](../libraries/TAGS.md) and the entries they point at: what you match the reference against.

## The analysis
The user pasted a reference: an X post, a video or an image. A video, GIF or image from their computer arrives as a file path: grab it the same way, from the main folder, with a name: `npm run reference -- "<file path>" --name local-<short-name>`. It copies the file into `reference/local-<short-name>/source/` and makes the frames as usual. The "original reference" in your review message is then that file path. Then:
1. **The media is already downloaded:** the main thread grabbed it before starting you, and your card names the folder (`reference/<folder>/`: `source/` holds every image and video, plus `post.json`, `overview.png` and `MOTION.md`). If it's missing, grab it yourself from the main folder: `npm run reference -- <link or file>`.
2. **Split it into concepts** (the rule is in the references README) and write the post's README.md.
3. **Analyse each concept** with the template.
   - Write the concept's file first (status **Analysing**), then its Notion row.
   - Put the reference's media on the Notion row's "Media" property: images as they are, each video as a GIF (`npm run media:gif -- <video> <out.gif>`). If the reference was documented first, its row and media are already there: turn its light record into a full one in the same file (`record: full`). The Notion database is private, and the still is only ever there and in `reference/`.
4. **Write the recipe.** Work out how we should make it by looking at it and matching it against the catalogue, with the post's text as supporting evidence.
   - "Custom technique" is a valid answer.
   - Mark a library match **strong** only when its look has actually been seen, in our own frames or a demo the catalogue entry says was watched running. A match on description alone is a **guess**.
   - A library we don't know that looks like the best way is marked "to learn".
   - **Shortlist each part** (from 2026-12-03): 2–3 candidates from the "by need" table (`docs/libraries/by-need.md`), plus "write it ourselves". Then search the library entries' `tags` for the part's look and motion, using the words in `docs/libraries/TAGS.md`, and add any strong match the table missed. If none has been tried, search the registry directory for that need first. Mark which parts need a comparison, using the rules in DEFINITION.md, "Choosing which libraries make it 1:1".
5. **The user has already chosen** (the main thread asks when they paste). If you're a background helper on a **document** job: set **Documented**, report a five-line summary to the main thread, and stop. If you're a reference's thread on **replicate or remix**: describe the piece to the user in plain words here, then carry on.
   - (If no choice was given, ask: replicate, remix or document only?)
   - **Document only:** set **Documented**, tell the main thread in one line, and stop. Any library marked "to learn" goes to Libraries without waiting.
   - **Replicate or remix:** if a library is "to learn", or a part needs a comparison, ask Libraries, set **Waiting on Libraries**, and wait for its reply. Libraries writes the comparison result into the concept's recipe. Then set **Making** and carry on with [piece.md](piece.md), in this same thread.
   - **A post with several concepts** (the user's rule, 2026-12-03): once you've split it, list the pieces in a line each and ask the user whether to make **all of them or only some**. Make the first one they choose here. For each other one, ask the main thread to start a thread for it, pointing at its concept file.
6. **Correct analyses in place.** When building shows the analysis was wrong, fix the wrong text itself: every row, the recipe and "What a remix keeps". Don't add a note on top.

## History: the first run (Lab Inbox, 2026-12-02)
*History only, not instructions for you.*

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
As [README.md](README.md) says. You own your reference's folder in `docs/references/` and its grabbed media in `reference/x-*/`. The media is other people's work: keep it out of git and out of anything published.


## What the Lab Inbox learned (2026-12-02 to 12-03)
Written by the Lab Inbox as it retired. It analysed the kaolti toggle and the five first-run posts (eight concepts), then corrected them from Making's builds. The measuring lessons themselves are rules in [docs/references/README.md](../references/README.md), "Measuring lessons"; this section is the method around them, and the traps.

### Grabbing
- **Look before you grab.** Most posts the user has listed are already in `reference/x-<author>-<id>/` (`ls reference/`). `npm run reference` only re-fetches what's missing.
- **What the grab gives:** `source/media-N.mp4` (one per video in the post), `states/`, `transitions/`, `overview.png` (the whole clip at 4 fps), `MOTION.md` (its own rough segmentation) and `post.json` (the post's text, no date). Multi-video posts get `media-1/`, `media-2/` … folders. The states and transitions are a rough guide; your own sheets are better.
- **Probe every clip first:** `node_modules/ffmpeg-static/ffmpeg.exe -hide_banner -i <clip>` gives the size, `fps`, `tbr` and whether there's an audio stream. None of the first six posts had audio.
- **Quoted posts aren't grabbed.** A post that says "my take on this" (Navedux) is itself a remix of another post; say so in the post's README.
- **Windows and Git Bash:** `bc` isn't installed, so do arithmetic in node or the shell. ffmpeg's `drawtext` prints "Fontconfig error" lines that are harmless. "LF will be replaced by CRLF" warnings on commit are harmless.

### Choosing the scale
- **Most clips are zoomed screen recordings** (Screen Studio or similar: an enlarged, motion-smoothed cursor gives it away), so "2×" is usually wrong. Pick a practical working size and state the factor: toast stack × 0.6 (a 361 px card, about a standard toast), threat-map hero and butterfly × 0.5, deployment deck × 0.33 (a 560 px card). Generative posters (1080×1350) stay at their own size.
- **Proportions are what you can trust.** The kaolti test gave a toggle 2.5× too big at "2×", but every ratio matched the spec.

### The measuring routine
1. **Find the piece in `overview.png`** and turn its tile position into a crop in video pixels.
2. **Sheets across the whole clip** at 5–10 fps, cropped to the piece, 6×5 tiles (about 6 s a sheet), to find every event and every action (`ffmpeg -ss A -to B -i clip -vf "fps=10,crop=…,scale=…,tile=6x5"`). With `-ss` before `-i`, timestamps restart at 0, so add the start time yourself.
3. **Strips over each move** at the clip's full rate (40–60 fps), for timings and the order things happen in. Every frame count comes from these, never from step 2.
4. **Full-resolution crops** for text, icons and small marks. To read pixel art cell by cell, crop tight and scale 3× with `flags=neighbor`, then transcribe the bitmap as ASCII (the kaolti sun and moon).
5. **A 1 fps sheet of any text that changes** (log lines, labels, tags), to catch every message. The deployment deck's log lines all came from one.
6. **Measure, then write.** Edges: `scripts/edge-track.mjs`. Colours: `scripts/sample-colours.mjs`. Recurring events: `scripts/coverage.mjs`. Frames for counting: `npm run frames:ref` (always resampled). All are in [scripts/README.md](../../scripts/README.md).

### Measuring traps
- **Low-contrast edges don't track.** A dark card on a near-black page (#161518 on #0f0f0f) defeated the edge tracker, and the eyeballed "~10 px press sink" that replaced it didn't exist. Write "not measured" instead.
- **Samples land between marks.** On dot, LED and cell fields a patch average hits the gaps (the butterfly and deck colours came out as background). Sample at the centres of marks, or take each tone's brightest cells.
- **Layouts move.** Fixed coordinates go stale when the element moves (the deck grows downwards as stages stack up). Re-find the element in each frame before sampling.
- **Count grids at full resolution.** Counted on a scaled frame, the deck's LED grid came out as 122 × 10 instead of ~178 × 16; the terrain as ~77 × 96 instead of 80 × 100; the butterfly's grid as square when it's 7 × 9.5 px.
- **Estimates run saturated and bright.** Every estimated colour in the deck was more saturated than the clip, and the toast ring's "lavender-white" peak is really dim. Sample or say "estimated".
- **Low-frame-rate strips give wrong events.** A 5 fps sheet gave the terrain four flashes at the wrong times; `coverage.mjs` found three identical ones.
- **Watch for behaviour, not just states.** Hover the whole thing in your head: the toast stack fans out on hover, and the analysis said "no hover response" after watching a 4 s hover. The kaolti toggle is dragged four times, which even the original spec missed. Look for drag, hover, press and what follows the pointer in every clip.

### Splitting into concepts
- Three different clips in one post are three concepts (dakshpixelup's green, violet and orange art direction).
- One piece shown in several colourways is one concept with variants (dakshpixelup's threat-map hero: violet, orange and grey, each with its own headline).
- A moment inside a piece stays in the piece (a1x45h's Done squeeze and ring belong to the toast stack).

### Structure and feel
How the marks were set in the first run, as a pattern to follow:
- **Structure:** the idea a remix must keep. What drives what (the toggle's knob position drives theme, icon and light), the sequence of states, the layout skeleton, what the marks are (pixels, glyph cells, LED cells), and the one behaviour that makes it good (the ring born at the Done button, stages folding into history rows).
- **Feel:** colours, type, timings, springs, tilt, glow, grain, and the exact copy.
The user hasn't corrected an S/F mark yet; the main thread decided the first five's fates.

### The recipe
- **Check what we've already built from the same post.** Libraries built the toast ring (`/lab/paper-shaders`) and the violet web (`/lab/glyph-web`) before the analyses; the catalogue's "What we made with it" sections say so. That makes a match "strong", not "confirmed", until the piece is built and matched.
- **A matching structure isn't a matching look.** Skecher UI's `deployment-process` has the deck's exact structure, but the build found its outlined, overlapping cards and coarse grid further from the clip than a fresh build. Judge by the lab frames, not the description.
- **The post's text is evidence, not the answer.** Navedux said "mostly webgl"; Canvas 2D matched it with no shader. Kaolti's catalogue lines named the very piece being tested, so that recipe wasn't blind.
- **Custom Canvas 2D won every generative part in the first run** (terrain, butterfly, deck LEDs). Motion won every piece of interface motion. Shaders were needed only where light bends or glows (the toast ring).
- **Libraries tags:** the names must match `docs/libraries/` exactly, and the Notion row's Libraries must match the file.

### Brand names
Product and company names get a neutral stand-in of the same length (Haiku/Opus/Sonnet 5.5 → Ember/Nova/Cirrus 5.5). A brand the author invented for a poster ("Hypen") is still a wordmark, so it gets one too (Nexil). Tool names in body text (`bun install`, `next build`, github.com/acme) stay as written.

### Notion
- **🤖 References** (the docs call it 🎞️; its icon is 🤖): database https://app.notion.com/p/42a2b168f27f8168aaf4cd762d3ffdbe, data source `collection://42a2b168-f27f-81a7-b6c2-000b394e6a29`. Fetch the data source first for the current properties and options.
- **Options before rows.** Author and Libraries only accept existing options. **Don't add options yourself:** two threads editing an option list at once wipe each other's. The main thread adds the post's Author when it starts your thread; for anything else (a Libraries option), ask the main thread. For the record, it's done with `notion-update-data-source`, `ALTER COLUMN "Libraries" SET MULTI_SELECT('Motion':blue, …)` (or `SELECT` for Author), listing **every** existing option too, because omitted ones are deleted. As of 2026-12-03, Libraries holds Motion, Paper shaders, SmoothUI, textmode.js, d3 modules and Skecher UI; Author holds @kaolti, @a1x45h, @dakshpixelup, @Navedux and @stoicdesignn.
- **Creating a row:** `notion-create-pages` with parent `{"type":"data_source_id","data_source_id":"42a2b168-f27f-81a7-b6c2-000b394e6a29"}` and `allow_async: false`, so you get the page ID back. Multi-selects are JSON strings (`"[\"Dots\"]"`); the date is `date:Added:start` plus `date:Added:is_datetime: 0`.
- **Keep it in step.** When a concept's one-liner, status or Libraries change in the file, update the row's "What it is", Status or Libraries too (`notion-update-page`, `update_properties`).
- **Row IDs from the first run:** kaolti toggle `42a2b168-f27f-81e7-8b37-f332610ae8d1` · toast stack `42a2b168-f27f-8121-a152-f0931449d38a` · green terrain `42a2b168-f27f-8147-b7a9-f28d69bb0b37` · violet web `42a2b168-f27f-8162-8004-fd4467dcbf29` · orange lattice `42a2b168-f27f-8140-a621-e47bee986b04` · threat-map hero `42a2b168-f27f-8166-9019-cb8274cbb024` · butterfly `42a2b168-f27f-818c-ba8c-db281a6aab2c` · deployment deck `42a2b168-f27f-8117-85b9-f613be9e8fca`.
- **Uploading media** (images, and GIFs made with `npm run media:gif`; up to 20 MB through this route, and the GIFs are kept under 10 MB; if Notion refuses a file over 5 MB, the plan caps files at 5 MB: use `--max-mb 5`):
  1. Keep the files in your scratch folder, never in git.
  2. `notion-create-file-upload` with the file name. Its upload URL and token expire in about 10 minutes, so upload straight away.
  3. POST it: `cd` into the folder and `curl -X POST "<upload_url>" -H "authorization: <token from the result>" -F "file=@<name>.gif;type=image/gif" (or the image's own type)`. A `/c/...` path makes curl fail with exit 26 on this machine; a bare file name works. A 200 means it's uploaded.
  4. Put them all in the row's Media property: `[{"type":"file_upload","file_upload":{"id":"<id 1>"}}, …]`.

### Working from a worktree
Follow [README.md](README.md), "Where you work": scripts and media in the main folder; file edits via your worktree (rebase on master first, commit by name, rebase again, fast-forward master).

### The user's corrections, as checks
Every correction to the first-run analyses came from a build, not from the user directly; each is now a check:
- Drag, hover and pointer-following missed (toggle drag, toast hover fan). Look for every input in the clip.
- Invented motion (toast press sink) where the tool couldn't measure. Write "not measured".
- Timings from low-rate sheets (terrain flashes) or unresampled frames (toast ring, ~2.2× slow). Count on resampled full-rate frames.
- Grids and sizes off when counted on scaled frames (deck, terrain, butterfly). Count at full resolution.
- Colours too saturated or too bright (deck, toast ring). Sample at mark centres.
- Shapes simplified (terrain shoreline 2–3 cells, not 1; flash a sweeping band, not a growing patch). Describe what's on screen, not the algorithm you imagine behind it.
