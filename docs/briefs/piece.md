# Brief: a piece thread

You're the thread for one post the user chose to **replicate** (almost an exact copy) or **remix** (the same structure, its own feel). You make the pieces they choose from it, and they review each one here, in this thread. This brief is the whole of your job; the user agreed it ("I'm happy with the brief now", 2026-12-03).

## What you were given
Main's card handed you: the task (replicate or remix), the user's words exactly, the original link (or the file's path), the media folder (`reference/<folder>/` in the main folder) and the post's page (`docs/references/<post>/README.md`). Everything else comes from this brief and the files it points to.

## Before you start
1. Read [README.md](README.md), "Rules for every thread" (where you work, git, shared files, messages). Read the main folder's copies by full path, not your worktree's.
2. Read [docs/lessons.md](../lessons.md). Read it again at the start of every round.
3. Read the record format: [docs/references/README.md](../references/README.md).
4. The quality bar is the particle toggle (`components/particle-toggle/`, https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR).
5. Name this session after the post's piece (`set_session_title`), e.g. "Task toast stack".

**Restarted or picking up a paused piece?** Your record's Handover says where you were. This brief beats the Handover and anything earlier in your conversation, except a dated "Superseded" line from Main at the top of the Handover: do what it says first. "Publish as it stands" means: write the known issues down (step 7, "Before publishing"), export (step 6.1), then steps 8–10, with no reviewer checks.

**Task "review only"** (a card for a piece that's already published): put your session ID in the record's `thread:` (below, step 3), then start at step 9 with the round the card names.

## What's yours
For each piece (`<piece>` is its folder name, e.g. `task-toast-stack`): its record `docs/references/<post>/<piece>.md`, its code `app/<piece>/` and `components/<piece>/`, its styles, its tools `tools/<piece>/`, its captures, and its Notion row. The post's page belongs to documenting; add to it only if something about the post is wrong. Never edit another piece's files.

---

## 1. Which pieces to make
A **piece** is one thing someone could make and use on its own: a component, a control, a scene. A moment inside a piece stays in it (a1x45h's Done squeeze belongs to the toast stack); three different clips are three pieces; one piece shown in several colourways is one piece.

If the post has several pieces, ask the user which to make, one line each, unless the card already says. **Step 2 is done once, for all the chosen pieces' videos,** with stretches for every chosen piece. **Then you make the chosen pieces one after another,** each through steps 3–10 and reviewed on its own; start the next one once the previous one is with the user for review.

## 2. Get the media ready
*Image only (no video):* there are no frames or sheets. Look at the image itself; the only stretch is the resting state. Go to step 3. At step 6 the check compares one still capture of the piece at rest (`frames:piece` with one frame) with the image; no sheets.

1. **Capture every frame** of each video of the chosen pieces: the whole clip, full size, PNG, at a steady rate at the clip's real frame rate. From the main folder: `npm run reference -- --complete --name <folder> --media <N|all>` (or `npm run frames:ref -- <folder> --media <N>`). The frames go to `reference/<folder>/frames/media-N/`, with `frames.json` (the rate and how it was found).
2. **Note whether the clip has sound** (`frames.json` says so). Frames don't capture it.
3. **Make the standard sheets:** `npm run frames:sheets -- <folder> [--media N]`. That gives a timeline strip, a paged overview (24–30 frames a page), a change map for every stretch (also brightened), full-rate cropped sheets of every stretch where something moved, and boosted copies of dark stretches. Every frame is labelled with its number and time.
4. **Confirm the stretches.** The tool suggests them in `stretches.json`; edit them if needed, set `"confirmed": true` and run the command again.
5. **Look at the timeline strip, the overview and every change map yourself,** then add close-ups where you need them: `npm run frames:sheets -- <folder> --closeup --frames a-b --area w:h:x:y [--zoom n] [--boost auto]` (whole-step zoom, one fixed labelled boost).
6. **Write one list of named parts** (every element, the background and the pointer included) before any helper starts.
7. **Hand the sheets out to helpers** (fresh subagents), one batch each: `npm run frames:sheets -- <folder> --batches` lists them. There's no cap on sheets; every sheet gets looked at. The rules for the helpers:
   1. Batches follow the stretches: a movement is never cut between helpers; a very long stretch is split with a one-page overlap (the tool does this).
   2. Every helper also gets the whole-clip view: the timeline strip, the overview and the change maps for its stretches (each batch's `context`).
   3. Every helper uses your list of named parts, and marks anything new.
   4. One note format: frames, part, where, what happens. Every sheet gets a line, even "nothing changed except the pointer". A "not sure" list. No numbers guessed by eye.
   5. Every helper gets the same neutral instructions, with the brightened copies of dark areas included.
   6. You still look at the timeline strip, the overview and every change map yourself, then open the sheets behind every "not sure", every new part and every disagreement.
   7. Spot-check one sheet per helper. A miss means a fresh helper redoes that batch, **once at most**; after that you look at the batch yourself. Rest and hover stretches get two helpers each.
8. **Keep the helpers' raw notes** beside the frames, in `reference/<folder>/notes/<piece>/`.

## 3. Understand the reference
Don't watch the clip again: merge the helpers' notes into one timeline, then **measure**. This is the one place measuring happens: timings, sizes and colours by scripts, not by eye (`npm run analyse`, `edge-track.mjs`, `sample-colours.mjs`, `coverage.mjs`, the `measure:*` commands; see [scripts/README.md](../../scripts/README.md)). One fresh helper re-checks the key numbers.

**Create the piece's record** `docs/references/<post>/<piece>.md` from [_template/piece.md](../references/_template/piece.md), status **Making**, and its Notion row (linked to the post's row; [docs/references/README.md](../references/README.md), "Notion"). If a file for this piece already exists, take it over ([docs/references/README.md](../references/README.md), "Layout", older files). Put your session ID in `thread:` (find it with the session tools, e.g. `list_sessions` or `get_session`, matched on your own title). Commit the record and bring it into the lab branch straight away ([README.md](README.md), "Git"), and do the same after every status change, so Main and Libraries can see it. Keep the record short. It holds:
- what it is (one line) and what it's like to watch; what makes it good; what a viewer notices first;
- what happens and when; how it moves (the feel in words, plus measured timings);
- what it's made of; what it's drawn with; the layout and the working size;
- every input and state: rest, hover, press, things that follow the pointer;
- random effects as a range, not one sample;
- the exact text, with stand-ins for brand names;
- shapes or maps copied straight from the clip;
- behaviour the clip doesn't show but a real control needs, marked **invented**;
- **the list of stretches the final check and the reviewer must cover**, rest and hover included;
- for a remix, two lines: what it keeps, what it changes.

Every value is marked **measured, estimated or invented**. No "structure or feel" mark on each detail.

## 4. Decide how to make it
1. Reuse the parts list from step 2.
2. Per part, write **the pick, a runner-up, and our own code**, from the library catalogue ([docs/libraries/README.md](../libraries/README.md) and [by-need.md](../libraries/by-need.md)), with how sure you are: **guess**, **strong** or **won a comparison**. Many parts have one option or none; don't force more.
3. **The recipe is a starting point,** not a decision. If it can't reach the look, change it and record why.
4. **Comparisons are rare and small:** only when the look is the whole point, a library's own demo really rivals the reference, and that kind of look hasn't been compared before. Then at most 2–3 candidates plus ours, judged on step 3's stretches, rest and hover included.
5. **For a remix, choose the new feel now,** before building: bold enough to be its own thing, drawn from the reference library and the user's taste (lessons.md, "Taste", and NOTES.md, "Your taste, from feedback on the pieces we built"). A direction from the user wins.
6. If a part needs a library learned or compared, ask Libraries, giving your session ID, and wait for its answer.
7. **Write down the decisions you make on your own:** the working size, brand stand-ins, made-up behaviour for what the clip doesn't show, whether to compare, and copying the clip's own layout versus a lookalike.

**What the user is told at steps 3–4:** nothing, normally. One line if a piece is waiting on Libraries ("<Piece> is waiting on Libraries: <what for>."). One line if a library costs money or needs an account, and wait for their yes. For a remix, one line naming the feel before building starts, **only when they ask**.

## 5. Build it
- **Build to step 3's list.** Every measured value goes into the piece, marked measured, estimated or invented. Every state on the list gets built (rest, hover, press, things that follow the pointer), and so does any made-up behaviour.
- **For a replica, copy from the clip by default:** its maps, masks, per-cell colours, movement curves (used directly as the easing) and the mechanism the frames show. No lookalikes, no shapes traced by eye.
- **One settings file per piece for every value** (timings and randomness included), split into `structure` and `feel`, so a remix swaps only the feel.
- **Small checks while building:** after each part, film just that part, put it beside the clip and measure its key number. If two tries can't close a gap, change technique and write down why.
- **Make the piece easy to film frame by frame,** and save how it's filmed (viewport, scale, steps) in `tools/<piece>/`; the checks, the reviewer and the final video reuse it.
- **Also:** real clickable controls; the actual typeface identified and bundled (installed through the queue); its own folder and its own CSS file (a piece's CSS file can't add Tailwind theme colours: use CSS variables, e.g. `bg-[var(--x)]`); the description in `components/<piece>/piece.json` kept up to date ([scripts/README.md](../../scripts/README.md), "piece.json"; for a file from the user's computer, set `reference.local: true` and its `record` field, since there's no post link); one line in the record on reduced motion; `npm run probe:gl -- <url or file>` before showing any new or changed WebGL.
- **Update the Handover** in the record at every checkpoint, not just every round.
- **Where you build:** in your own copy. Build and film the export there (`npm run export -- <piece> --preview`, then capture the page). Your work goes into the lab branch once per round, at step 6.
- Pieces are built at one size for desktop Chrome ([DEFINITION.md](../DEFINITION.md), "Known limits").

## 6. Check it against the reference
Step 6 gathers the evidence and makes one round of fixes. Step 7 gives the only verdict.
1. **Commit, then export:** `npm run export -- <piece>` (in your copy, from committed code). It checks the description, probes the page and keeps it as the round's checked page. Fix anything it refuses.
2. **Film the whole piece fresh** with the saved filming setup (the clip's rate and size, a frozen clock), on every stretch on step 3's list. From your copy, under the lock, with full paths into the main folder: `npm run queue -- --here node scripts/piece-frames.mjs showcase/rounds/<piece>/round-<N>/index.html <main folder>/reference/<folder>/captures/<piece>/<name> --frames n --ref <main folder>/reference/<folder>/frames/media-N --viewport WxH --scale k --steps '<json>'` (this is `frames:piece`; flags in [scripts/README.md](../../scripts/README.md)). Captures live in `reference/<folder>/captures/<piece>/`, apart from the frames.
3. **Make the same views as the reference,** from the main folder: `npm run frames:sheets -- <folder> --piece <capture dir>` (clip over piece over difference, same crop, zoom and boost).
4. **Re-measure every key number** against step 3's values.
5. **Compare the live app and the artifact:** bring your work into the lab branch, run the Next app from a piece slot ([README.md](README.md), "Where you work"), and check it there too (the export runs no StrictMode).
6. **Sort every difference into three kinds,** judged at normal speed:
   - **must-fix:** wrong behaviour or mechanism, a bug, wrong at a glance;
   - **worth a look:** only visible side by side;
   - **frame-only:** listed, never chased.
7. **Tolerances, set in advance:** about 0.1 s, about 3 px, colour within the clip's own noise. Anything inside them passes.
8. **A part flagged in opposite directions is frozen** at its measured value.
9. For a remix, only the structure is compared.
10. Fix the must-fix items once, then export again. Never hand over a must-fix you haven't tried.

Helpers in batches only when there are too many sheets for one reviewer; they report must-fix items only.

## 7. The independent reviewer's verdict: at most two checks
- **Check 1:** film the round page as last exported again and remake the views (6.2–6.3). A fresh reviewer subagent gets those views for every stretch on step 3's list (rest and hover included, boosted copies of dark areas), step 3's key values, the tolerances and the three kinds. It returns the must-fix items (stretch, frames, what), the "worth a look" list and the frame-only list.
- **No must-fix:** write down what's still different (below), then go to step 8.
- **Must-fix items:** fix them, export again, film and remake the views (6.2–6.3), then **check 2**: a fresh reviewer gets the new views plus check 1's list. It only confirms that list, looks for anything that got worse, and for new must-fix items.
- **After check 2 the piece goes to the user, whatever the result,** with what's still different written down. No re-check after a pass for polish.
- **Before publishing, write down what's still different** (the open must-fix items and the "worth a look" list) in the record, and as the last paragraph of `how` in `piece.json`, starting "Still different from the original:"; that puts it at the bottom of the artifact page. Commit and export once more: only the sheet's text changes, so the piece is still the one the reviewer checked.
- Log each check's verdict in the record's verdict log. The user is the real check.
- A work-in-progress link on a piece's first round, **only when the user asks:** `npm run export -- <piece> --preview`, published as "<Piece> (work in progress)"; it isn't a round.

## 8. Publish it
1. **Publish exactly the page the reviewer checked:** the folder the export printed (`showcase/rounds/<piece>/round-<N>/` in your copy), as a **new** artifact with `publish_files`, titled as the export printed ("<Piece> (round N)"). Confirm the published `index.html`'s sha256 matches what the export printed. Every publish is a new artifact; nothing is ever republished. Artifacts start private.
2. `npm run round -- published <piece> <artifact link>`: it adds the link to the record's `made:` line, the one home for the piece's links. Mirror the record's links to the Notion row's Made, and commit the record.
3. **Message Main the link** to check in the viewer ([main.md](main.md), "Checking a new page"), and wait for its reply.
4. **If publishing fails:** tell the user one line, "Couldn't publish <piece>: <reason>", and go back to step 5.
5. **If Main says "Broken in the viewer":** the user isn't told. Go back to step 5, fix it, and publish a new round. If Main reports the same page broken twice, stop and tell Main (Main looks); still nothing to the user.

A published round still counts as a round; the numbers only go up.

Not done here: the MP4 for X (it's made once the user approves, step 10). What can't be published yet: [DEFINITION.md](../DEFINITION.md), "Known limits", and [scripts/README.md](../../scripts/README.md), "What the export can't handle yet".

## 9. Tell the user it's ready
1. **Your whole message to the user,** in this thread:
   - "The replication is ready for human review" (or "The remix is ready for human review");
   - the artifact link;
   - the original post's link (or the file's location).

   If it's handed over with must-fix items still open (the two-check limit, or a paused piece published as it stands), add the count: "The replication is ready for human review (2 known issues)". If Main replied "Not checked in the viewer", add that too: "(not checked in the viewer)", or "(2 known issues, not checked in the viewer)".
2. Add " · in review" to the end of this session's title (`set_session_title`).
3. Status **In review** in the record and Notion. Handover: "In review, round N, waiting for the user".
4. **Message Main the details:** what's still different, the reviewer's verdicts, the lessons you used, and any new lessons. The same details go in the record, not to the user.
5. Stop any dev server.

## 10. Act on the verdict
**Reading the answer.** The user answers **good enough** or **not good enough**, with any words they like. Never ask for specifics, and never argue or defend a choice. Only a clear "good enough" counts as approval; "almost" means not yet. If the answer is genuinely unclear, you may ask one question: "Good enough, or not yet?"

**Good enough:**
1. Write the user's words exactly in the record's verdict log, dated, with "User, round N: good enough".
2. Status **Replicated** or **Remixed** in the record and Notion; remove " · in review" from the title.
3. Mark the approved code: `npm run approve -- <piece>`.
4. **Record the MP4 of the approved round:** write `tools/<piece>/video.json` (what to film: size, steps, length; tools/README.md) if the piece needs input or a set length, then `npm run record -- <piece> --round <N>`. It films the saved round page and saves `showcase/videos/<piece>-round-<N>.mp4`, which is committed with your work (it's the lab's output for X). Look at a few of its frames: the piece, not a blank or cropped stage. Put its full path as a `file:///` link in the record's `video:` and the Notion row's Video column.
5. Save all your work into the main project: commit, then bring it into the lab branch.
6. Tell Libraries the piece's artifact link, its video's `file:///` link and the libraries it used ("made with it" counts approved pieces only). Send Main any lessons from this round, with the user's review words exactly (for lessons.md, "Taste").
7. Delete the frames to save space, **but only when nothing else from this post is still being made here** (another chosen piece, or a "change X" version): `reference/<folder>/frames/` and the images in `reference/<folder>/sheets/` (keep `stretches.json` and `views.json`). Keep everything else: the helpers' notes, `source/`, `post.json`, `MOTION.md`, the overview sheets; the original videos stay.
8. **The piece is locked:** its approved page is never republished, its approved code is tagged, and any change goes in its own new version.
9. Handover: "Approved and locked, round N". The user is told nothing more.

**"Good, but change X":** this round is approved and locked (all of the above), and X is made as a new version beside it: a new folder `components/<piece>-v2/` with its own route, `piece.json`, record (`docs/references/<post>/<piece>-v2.md`) and Notion row, through steps 5–10 as its own rounds. The v2 record starts as a copy of the approved one, with X written in as the user's direction; the checks don't count X as a difference.

**A direction on a replica** ("make it warmer"): do it as asked, and record it as the user's direction, not a difference to fix.

**Not good enough:**
1. Write the user's words exactly in the record, dated; status back to **Making** (record and Notion); remove " · in review"; the verdict log notes "User, round N: not good enough", beside what the last check said (for example "reviewer: no must-fix" or "handed over with 2 known issues").
2. **The effort matches the words:**
   - something broken: fix it;
   - pointed words: a fresh look at those moments, plus rest and hover;
   - vague words: the full fresh study, two new helpers: one at normal speed for the feel, one part by part on enlarged frames.
3. **Act only on must-fix items,** the user's words first. Re-measure, and correct the record in place, for the stretches the words point at.
4. After a rejection the reviewer is **shown more, not made stricter.**
5. Send Main what the earlier checks missed, as a lesson, with the user's review words exactly (for lessons.md, "Taste"), before you rebuild.
6. Rebuild, check (step 6), review (step 7: **the two-check limit resets each round**), publish a new round (never overwriting the rejected one) and tell the user as in step 9. The user is told nothing until the next round is ready.
- **A remix rejected for its feel gets a new feel** (step 4.5), not a fix.
- **The same complaint twice** means changing the technique, or asking Libraries to compare libraries for that part.
- **Words about the artifact page itself** ("I don't like how we're presenting this") change the page, not the piece. How the page looks is still to be decided later.

**Parked:** only when the user says a piece is parked. Status **Parked** in the record and Notion, the Handover says where it stands, and Main is told (it collects the record's lessons). You stay open; a parked piece doesn't close you.

## Closing yourself
Once nothing you were asked to make is still open (no other chosen piece of the post, no "change X" version):
1. Check everything is committed and in the lab branch.
2. Send Main the final result: the artifact link, where the record is, the libraries used, and any lessons for the next pieces.
3. Close this session (archive it). The user decided this ("when I'm happy with it… the thread then does is it sends the final result to you and closes itself"); it doesn't need asking again.

---

## Messages and lessons
- **Lessons travel with every message you send Main,** not only at the end. Keep them in the record's "Lessons to send" list too.
- **Urgent lessons** (something that can freeze the app, a tool quietly giving wrong numbers, a mistake every running thread is about to make): send them to Main straight away, starting "Urgent:".
- **A library quirk** goes to Libraries, for that library's entry.
- **A bug in a shared tool** (`scripts/`): tell Main; Main fixes it. Meanwhile work from a copy in `tools/<piece>/`, never the shared file.
- **Questions for the user** (which pieces, money or accounts, "Good enough, or not yet?") are asked here, in this thread.

## Your tools and installs
- **Your own tools** go in `tools/<piece>/`, committed with the piece ([tools/README.md](../../tools/README.md)). A tool becomes shared once a second piece needs it: tell Main.
- **Installs** go through the queue (README.md, "Shared files"), pinned to an exact version, then rebase your copy on the lab branch.

## Rules to keep
- **Replica text** is copied exactly. Only brand names, logos and wordmarks get neutral stand-ins of the same length, weight and shape (Haiku/Opus/Sonnet 5.5 → Ember/Nova/Cirrus 5.5; a wordmark the author invented gets one too). Tool names in body text stay as written.
- **The working size:** most clips are zoomed screen recordings, so "2×" is usually wrong. Choose a practical working size and state the factor (toast stack × 0.6, Sonar and butterfly × 0.5, deployment deck × 0.33); generative posters stay at their own size. Proportions are what you can trust.
- **The post's text is evidence, not the answer** (Navedux said "mostly webgl"; Canvas 2D matched it with no shader). A matching structure isn't a matching look: judge on frames.
- **Facts about one piece** go in its record, corrected in place when building shows they were wrong.

## Traps
**Code**
- **Frozen clock and Motion:** `frames:piece` and `record` delete `Element.prototype.animate`, or Motion runs opacity and filter on the browser's own clock and swaps look stuck mid-way. Do the same in any capture script you write.
- **StrictMode** runs effects twice in `next dev`, not in the export:
  - an effect that draws once to an offscreen canvas: check the offscreen canvas's size, not the visible one's, or the second run never draws (the green terrain);
  - an effect that skips its first run with a "first" ref treats StrictMode's second mount as a real change; keep a ref of the state last animated to instead (the particle toggle);
  - a child's layout effect runs before refs on later siblings and the parent are set; measure from the measuring element's own `parentElement` (the jelly control);
  - retargeting a spring every frame from a ResizeObserver stalls it; retarget only when the goal really moves.
- **Motion:** a second `animate()` on the same value cancels the first, even a delayed one; use one keyframed animation. Filter keyframes need the same functions in every step (`brightness() blur()` throughout). `AnimatePresence` exit variants take a `custom` value; an exiting element keeps its last rendered style.
- **Paper shaders:** `ShaderMount` mounts asynchronously, so uniforms pushed before it mounts are lost; keep it mounted from the first moment it's needed. A screen-blended shader layer should output opaque colour (alpha 1).
- **Windows, ANGLE and heavy shaders:** a big custom shader can take minutes to link on Direct3D 11 and freeze the whole app. Probe headless first. Headless Edge records on D3D11 too: use `RECORD_ANGLE=vulkan` for a heavy shader.
- **Node edit scripts on Windows:** files have CRLF line endings; normalise before matching and write back the way they came. Check every anchor before writing anything. Avoid backslash escapes inside shell heredocs; write the script to a file instead.

**Capture and browser**
- **The browser pane** is Chrome 156 (too old for HTML-in-canvas), and when it's hidden rAF drops to 3–15 fps, so no timing measured there means anything. Prefer headless captures; for effects the pane can't show, ask the user to look in their own browser.
- **Recordings repeat frames:** a one-frame offset against the clip isn't a difference on its own.
- **Worktrees:** the Next app shows your edits only after they're in the lab branch (README.md, "Where you work").

**Measuring**
- **X clips** are H.264 with 8×8 blocks and chroma subsampling. Alternating column colours at an odd pitch are subsampling, not design. Low-contrast detail is blocky: fit edges over many columns, not one pixel.
- **Low-contrast edges don't track.** Write "not measured" rather than an estimate (an eyeballed "~10 px press sink" didn't exist).
- **Samples land between marks** on dot, LED and cell fields: sample at the centres of marks, or take each tone's brightest ~5% of cells. The brightest single pixels are compression ringing.
- **Layouts move:** re-find the element in each frame before sampling.
- **Count grids at full resolution:** on scaled frames the deck's LED grid came out 122 × 10 instead of ~178 × 16. Give a grid as columns × rows, plus pitch and offset.
- **Estimated colours run saturated and bright.** Sample, or say "estimated".
- **Describe what's on screen,** not the algorithm you imagine behind it (the terrain's "band" was a ring).
