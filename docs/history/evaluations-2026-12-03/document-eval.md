# Evaluation: making "document" light

Independent read, 2026-12-03. Read: DEFINITION.md, NOTES.md (to the end, including today's "Documenting" entry), docs/references/README.md, both templates, briefs/analyse.md, main.md, piece.md, docs/libraries/TAGS.md and by-need.md, the violet glyph web, orange lattice, kaolti and dakshpixelup post files, scripts/reference.mjs, and the live Notion 🤖 References schema and views.

Includes the user's two additions, received mid-review:
- "documentation should fully download whatever the assets are, whether that's a video, an image, multiple videos, or multiple images";
- "I don't think we capture a still."

---

## 1. Should documenting be this light?

**Yes, mostly.** The full analysis is a build spec: frame counts, sampled colours, springs, structure and feel marks, a library shortlist and comparison flags. It only pays off when someone builds from it.

- **It goes stale.** Every lesson in piece.md says the same thing: "The frames beat the analysis." Every first-run analysis was corrected once a build measured it properly (wrong timings, wrong grid counts, colours too bright, hover missed). A piece thread re-measures everything anyway. So a full analysis written at document time gets partly redone later, or misleads.
- **Its cost lands at the wrong moment.** Measuring a concept takes tens of minutes of agent work and a lot of tokens. Paying that for every reference saved "for later", when most will never be made, is the waste the user spotted.
- **Goal 1 doesn't need it up front.** Replicate and remix start in their own thread, which analyses from the clip anyway. That thread can't start from nothing, though: it needs the media on disk. The user's "fully download" rule covers that.

**Where I disagree, or would add something:**

1. **Goal 2 needs one more tag field, or the light records stop feeding the library work.** DEFINITION says Libraries chooses what to explore "from what the reference library keeps calling for". Today that signal comes from the recipe. Remove the recipe and the reference library tells Libraries nothing beyond "dots" or "glass". The cheap fix is a **"Looks" tag** taken from the "What you'd see" list in `docs/libraries/TAGS.md` (contour, halftone, dither, ripple, toast stack, hud, rolling digits…).
   - It's a description of what's on screen, not a guess at a library, so it stays honest and cheap.
   - It's the same word list the library entries use, so later "references that call for X" and "libraries tagged X" match automatically. See section 2.
2. **Dropping the still makes browsing by look weaker. Say so and offer a cheap replacement.** Browsing "by look" was the reason the still was added (second review, point 12). Without a picture, a Notion row is words and tags. That's fine for filtering ("all Glass + Springy") but poor for scanning. You have to click through to X to see anything, and that fails for local files and deleted posts. The user decides, and I'd go along with it. But I'd test one free alternative: an **embed of the X post in the row's page body**. It copies no media into Notion, and you see the post when you open the row. If the embed doesn't render, accept words and tags only.
3. **"Kind" isn't one of the user's tags, but keep it.** It's already a filter, and nobody will mind it.

## 2. What a documented record holds

### On disk (the master copy)

1. **All of the post's media, downloaded** (user's rule). `npm run reference` already saves every photo, GIF and video in a post into `reference/x-<author>-<id>/source/`, plus `post.json` (link, author, the post's text).
   - **A gap:** a local file input takes one file. Several images or videos from the user's computer need one run per file into the same folder, or a small change to accept several. Check this before saying it "works for those two" (NOTES, step 1).
2. **`docs/references/<author>-<id>/README.md`** (the post template as it is: link, author, the post's text verbatim, the media table, the concepts table). It's cheap, and the post's text is free evidence for goal 2.
3. **One concept file per concept, light.** Front matter plus a heading and one line. Nothing else.

```yaml
---
concept: Violet glyph web
post: dakshpixelup-2122713964056637514
author: "@dakshpixelup"
what_it_is: <one plain line>
kind: Generative
drawn_with: [Glyphs, Pixels]
material: [Flat]
motion_feel: [Smooth, Stepped]
looks: [noise field, glitch]      # NEW: 1–4 words from TAGS.md "What you'd see"
post_mentions: []                 # NEW, optional: tools or libraries the post's text names, as written
libraries: []                     # empty until a piece thread chooses them
status: Documented
depth: light                      # NEW: light | full
made: []
added: YYYY-MM-DD                 # was "analysed"
thread:
slot:
task: document
---
```

- **Splitting into concepts:** by eye, with the existing rule (separate clips of different things become separate concepts; when in doubt, one). It costs nothing and keeps one Notion row per concept.

### In Notion (one row per concept)
Name, What it is, Post, Author, Kind, Drawn with, Material, Motion feel, **Looks (new)**, Status = Documented, Analysis (the file path), Added date.

### What it does NOT contain
- No measuring: no frame counts, timings, sampled colours, grids or springs.
- No structure or feel marks. This settles the open question in DEFINITION ("decide whether document-only analyses need them"): no.
- No template body: no states table, properties, content table or source assets.
- No recipe, no shortlist, no comparison flags, no "strong" or "guess" marks, no Libraries tags.
- No message to Libraries and no "to learn".
- **No still** (user's call). See below for the Notion property.
- No "what it's like to watch" or "what makes it good" sections. If one phrase about what makes it special fits in the one line, put it there.

### Is a "how it's probably made" note worth it for goal 2?
**Not as a library guess.** A library guess made without measuring is exactly the "guess" grade the rules already distrust, and it would put noise into Notion's Libraries filter. These two give goal 2 nearly all the value for seconds of work:
- **Looks**, from the shared TAGS.md word list;
- **post_mentions**, the author's own words.

Libraries can then query "documented references needing *halftone* / *ripple* / *contour*" against by-need.md and pick what to explore next.

### Same word list as the libraries?
**Yes, and it mostly already is.** TAGS.md says its first three groups (drawn with, material, motion feel) are the reference library's own words, lower-cased. Add the "What you'd see" group as the reference's **Looks** field and the match is complete. Leave out "Runs on" (css, webgl, three.js): that's a guess at how it's made. Two practical rules:
- Looks takes words from TAGS.md only, written in Notion as the tag is (lower-case), and nothing else. Only Libraries adds a word, in TAGS.md first.
- Notion caps a property at 100 options. "What you'd see" has 65 today, so the Looks options are set once by Main. Main keeps them in step when Libraries adds a word, because only Main edits option lists.

### The Still property in Notion
**Keep the property and leave it empty on new rows.** Don't delete it. Eight existing rows carry stills, and deleting the property deletes them. If the user wants it gone completely, Main can delete it later on their yes. Hide it in the default view if empty cells bother them. Change the docs (references README "Each row has a Still", analyse.md step 3) to say stills are no longer captured.

### Frame extraction, contact sheets and MOTION.md: now or later?
What the grab makes today, per clip: `states/` (full-size frames), `transitions/` (sheets), `overview.png` (4 fps contact sheet) and `MOTION.md`. On the dakshpixelup post, the media itself is 6.4 MB, but these folders are 38–73 MB per clip, about 15× the media.

- **Keep at document time:** `source/` (all media), `post.json`, `MOTION.md` (a few lines: size, length, fps) and `overview.png`.
  - `overview.png` is what the helper looks at to pick Motion feel and Looks. You can't tag motion from a single frame, and the helper shouldn't watch the raw clip.
  - All of these are made in seconds.
- **Wait until a piece is made:**
  - **`states/` and `transitions/`**: bulky, and only a rough guide (analyse.md calls them that);
  - everything a piece thread does by hand: resampled full-rate frames (`frames:ref`), strips, crops, colour samples, edge tracking.
- **This needs a small change to `scripts/reference.mjs`** (Main owns scripts/):
  - a `--light` flag that writes only source, post.json, overview.png and MOTION.md;
  - and a way to finish an existing folder later (`--complete`), because today the script refuses to run into a folder that already exists.

  If nobody makes that change, running the full grab at document time is acceptable. It's the same speed, just more disk. Don't block on it.

## 3. Who does it, how long, what the user sees

- **Who: a background helper launched from Main, as now, with a much shorter brief.** Don't do it inline in Main: looking at the overview sheet would put images into Main's conversation and block it. A separate thread is overkill, which is the user's own point. Write the brief as a new short section, or a `briefs/document.md` of about 15 lines, not "analyse.md steps 1–4".
- **The helper's steps:**
  1. **Check it's new.** Look for the post id in `reference/` and the Notion Post column. If it's already saved, stop and report "Already saved" with the link.
  2. Grab (light) from the main folder.
  3. Look at `overview.png`, and at each image.
  4. Split into concepts by eye.
  5. Write the post README and the light concept files.
  6. Create the Notion rows (file first, then row).
  7. Commit by name.
  8. Report back.
- **Main's job:** before launching, add the author to the Author options if it's new. Only Main edits option lists, and the helper can't. The same goes for Looks options.
- **How long:** about 2–5 minutes, roughly 15–25 tool calls. Today it's tens of minutes per concept.
- **Model:** a smaller model would very likely tag well from fixed lists. That's the user's or Main's call, not required.
- **What the user sees:** one line per post.
  - `Documented: Violet glyph web, <Notion link>`
  - Several concepts: `Documented 3 pieces from @dakshpixelup: <Notion link to the first, or the database>`.
  - Failure, also one line: `Couldn't save it: the post is private or deleted.` or `Already saved: <link>`.
  - No summary, no recipe. That replaces main.md's "five-line summary".

## 4. When a documented reference is later made

- **Trigger:** the user says "make that one" (or "remix the violet web") in Main.
  - Main sets the file and row to **To replicate** or **To remix** (`task:` in front matter) and puts up the card pointing at the existing concept file, not the link.
  - If the user only says "make it", Main asks once: replicate or remix?
- **What the piece thread adds:**
  - It runs the rest of the grab (`--complete`) and does the full analyse.md work in the same concept file: template body, measuring, S/F marks, the recipe, shortlist and comparison flags, Libraries.
  - It sets **Analysing** → (Waiting on Libraries) → Making, and `depth: full`.
  - It corrects the light tags if they were wrong (correct in place).
  - Nothing else changes: same file, same row, same statuses. Analysing is now only ever used by a piece thread.
- **Borrowing a feel** ("give this the feel of that one"): the remix thread opens the borrowed reference's media and measures only the feel it takes (colours, material, motion timing). It doesn't do a full analysis of that reference.
  - Add one line to piece.md saying so, and that it records what it measured in the borrowed reference's file under "What we made from it". That way the second borrow is cheaper.
- **Existing fully analysed Documented ones** (violet glyph web, orange lattice; the kaolti toggle is Documented with a Made link): **leave them as they are** and set `depth: full`. Don't strip them, because they're paid for and harmless. When one is made, piece.md lesson 1 already makes the thread re-measure rather than trust it.
  - Also add Looks tags to all existing rows, a 10-minute job for Main or a helper, so the filter covers the whole library from day one.
- **Notion changes:**
  - add **Looks** (multi-select, from TAGS.md);
  - rename **Analysed** to **Added**;
  - Still stays empty on new rows;
  - optionally add a **Depth** select (Light / Full) if the user wants to see which ones are only saved (Status already mostly tells them).
- **Doc changes (Main's):**
  - DEFINITION "You paste a reference" (the Document bullet: "saved, not analysed");
  - "The reference library" (every saved reference goes in; analysis happens when made);
  - the open question on S/F marks (answered: no);
  - references README "How a reference goes in" and "Each row has a Still";
  - analyse.md step 5 (the helper branch moves to the new short brief);
  - main.md (the Document bullet and the one-line report).

## 5. Risks, and what the user may be getting wrong

- **Without a still, "browse by look" becomes "filter by words".** It's the user's call, but they should know it. Test the X-post embed in the row page. Local files will show nothing in Notion.
- **Tag quality is the whole record now.** A wrong Motion feel or Looks tag hides a reference from the filter that would find it. Keep the lists fixed, and let the helper pick 1–4 Looks words, not many.
- **The library signal weakens without Looks.** Goal 2 loses its "what the references keep calling for" input. That's why Looks is my first recommendation, not an extra.
- **Posts disappear.** This is why "fully download" is right, and it must happen at document time, not later. The script also refuses files over 300 MB and anything not on X's media server, so the rare oversized post will fail. Say so in one line rather than failing silently.
- **Duplicates.** Without a check, the same post pasted twice gets two rows (the grab will refuse the folder, but the helper might work around it with `--name`).
- **Two depths in one library.** Some Documented rows are full, some light. `depth:` makes that visible. A piece thread must not assume a Documented file holds measurements.
- **Disk.** Fine at today's scale. At hundreds of references, the states and transitions folders are what add up, which is another reason for `--light`.
- **The user isn't wrong about the core idea.** The full analysis really was a build step in the wrong place. The only thing they may be underestimating is that documenting also has to keep feeding goal 2. The Looks tag does that for almost nothing.

## Recommendations, ranked

1. **Adopt the light record.** All media downloaded, post README with the post's text, one line, Kind / Drawn with / Material / Motion feel / Author tags, status Documented, no still, no measuring, no recipe, no S/F marks. Write it as a ~15-line brief for the background helper.
2. **Add a "Looks" tag (1–4 words) from TAGS.md "What you'd see"**, in the file and as a Notion multi-select, so references and libraries share one vocabulary. Backfill the eight existing rows.
3. **Report in one line:** "Documented: <name>, <Notion link>". Check for duplicates first.
4. **Make it later from the same file:** Main sets To replicate / To remix and cards the existing concept file; the thread does the full analysis there and sets `depth: full`.
5. **Keep the overview sheet and MOTION.md at document time; defer `states/` and `transitions/`** with a `--light` grab and a later `--complete`. Optional; don't block on it.
6. **The Still property:** keep it, leave it empty on new rows, hide it if wanted; don't delete it (that would wipe eight stills). Test an embedded X post in the row's page as the free way to see the look.
7. **Leave existing full analyses as they are** (`depth: full`).
8. **Optional:** `post_mentions` for tools the post names; a smaller model for the helper; a Depth select in Notion.
9. **Fix the one-file limit** for several local images or videos (one run per file, or accept several).
10. **Update DEFINITION, the references README, analyse.md and main.md to match,** and record the answer to the S/F open question.

---

## Addendum: showing the real media in Notion (Video Grabber approach)

**This replaces recommendation 6 and the "still" parts of sections 1, 2 and 5.** The X-post embed test and "leave Still empty" no longer apply.

### Is the proposal sound?
The proposal: images upload as they are; each video becomes a GIF under 10 MB; everything goes on the row in a Media files property.

**Yes, and it's better than a still.** It brings back browsing by look, now with the real motion, which a still could never show. It also follows the user's rule that the media itself is what's kept.
- **Why GIF and not MP4:** Notion plays an animated GIF inline, on the row's page and as a gallery card's preview. An MP4 in a files property shows only as a file to click. So GIF is the right format for browsing.
- **The GIF is only a preview.** Video Grabber's settings (480 px wide, 12 fps, Bayer dither) are fine for that. Nobody measures from it: piece threads always work from `reference/.../source/`. Say so in the brief.

### Notion's limit and how the file gets there
- **The route is the one analyse.md already uses for stills:** `notion-create-file-upload`, one POST with curl (a bare file name, not a `/c/...` path), then set the files property to `[{"type":"file_upload","file_upload":{"id":"…"}}]`. A files property can hold several files, so a post with several images or videos gets them all on its row.
- **The tool's own limit is 20 MiB per file** (one upload, no splitting), "and workspace file-size limits still apply". A GIF capped at 10 MB fits.
- **One check before relying on it:** Notion's **Free plan caps files at 5 MiB**. Paid plans allow far more. I couldn't see the workspace's plan from here (read-only). The first real document run will show it: if a GIF of 5–10 MB is refused, lower the GIF cap to under 5 MB. That's one number in the fitting step.
- **Images:** X serves JPEGs well under these limits; upload them as they are. If an image is ever over the limit, shrink only the Notion copy.
- **Long videos:** fitting a long clip under 10 MB shrinks it a lot (Video Grabber drops to as little as 160 px and 8 fps). For a preview, cut long clips to the first ~15–20 s before fitting, so the GIF stays sharp. The full clip stays local.
- **Several concepts in one post:** each row gets only its own concept's media (the green, violet and orange clips each on their own row).

### Copy Video Grabber's code into the lab?
- **The GIF part: yes, now.** Port `lib/gif.ts` (palette, then encode) and `lib/gif-fit.ts` (fit under 10 MB) into one small `scripts/` file (`.mjs`, like the lab's other scripts), and drop the progress-bar code.
  - The lab already has `ffmpeg-static`.
  - `gifsicle` is a new free install. Main approves it and pins it, as the install rule says.
  - About 150 lines; it runs on every document job.
  - Copy, don't import from the other project: a link between two projects breaks when either changes.
- **Reddit, TikTok and the GIF sites: not yet.**
  - Every reference so far is an X post, and the lab's grab already handles X, including several images, videos or GIFs in one post.
  - The resolvers are around 800 lines of Next.js-flavoured TypeScript. TikTok goes through a third-party resolver (tikwm) that rate-limits. Reddit video needs its sound track muxed in, which a reference doesn't need.
  - Port each one when the first reference from that site is pasted.
  - Until then there's a no-code fallback: the user downloads it with the Video Grabber app and pastes the file. The lab already accepts local files.

### Does this replace the Still column?
**Yes. Rename Still to Media; don't delete it.**
- Renaming a Notion property keeps its contents, so the 8 existing stills stay, as the first item in Media on their rows.
- Change its description to "The reference's own media: images as they are, each video as a GIF preview (private)".
- Optionally, add the full GIFs to those 8 rows later (a 10-minute backfill).
- **Add a Gallery view** with the card preview set to Media, so the database actually shows the moving pictures when browsing. Today it has only one table view.
- **Docs to change:**
  - references README ("Each row has a Still" becomes "Media");
  - analyse.md's Notion section (the still steps become the media steps);
  - the earlier rule "the still is only ever in Notion and `reference/`" becomes "the media is only ever in the private Notion row and `reference/`, never in anything published".

### Revised recommendation 6
On a document job, upload every image as it is and every video as a GIF of up to 10 MB (or up to 5 MB if the workspace turns out to be on the Free plan; the first run will show it) to a **Media** property, renamed from Still with the 8 stills kept. Add a Gallery view with Media as the card preview. Port only the GIF conversion and fitting code now; add Reddit, TikTok and the GIF sites when a first reference from each arrives.
