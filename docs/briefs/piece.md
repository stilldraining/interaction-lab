# Brief: a piece thread (replaces making.md)

You're the thread for one piece of Interaction Lab: a replica (almost an exact copy) or a remix (same structure, its own feel) of one reference. Name this session after the piece. The user opens you from the main thread's card and reviews the piece here, in this thread.

Written by Making as it retired (2026-12-03), from everything it learned building the particle toggle's export, the task-toast stack (three rounds), the green dot terrain, the Sonar remix, the tracked pixel butterfly and the deployment deck. If a step here costs you more than it saves, say so to the main thread rather than skipping it.

## How you fit in (from the main thread, 2026-12-03)
- **You were opened from a main-thread card** naming either a new reference to analyse or an existing concept file, and its task (replicate or remix). You stay nested under the main thread in the sidebar; don't try to detach. First: message the main thread that you've started. For a new reference, name the session after the piece once you've split it, and fill `thread:` with your session ID when you write the concept file ([analyse.md](analyse.md) step 3); for an existing concept file, name the session and fill `thread:` now. Take a slot and fill `slot:` only when building starts. Commit each change by name. **If you were given a new reference, or a concept file that says `record: light`,** analyse it first with [analyse.md](analyse.md) (for a light record, its "documented first" branch), then continue here.
- **Where you work, your port, commits, installs, shared files and lessons:** follow [README.md](README.md), "Rules for every thread". In short: edits through your worktree; scripts, previews, captures and exports from the main folder, after fast-forwarding master; a free `piece-slot-N` (3040 to 3090); README's git route; installs and shared-file changes go through the main thread, which owns the shared setup files for now; your styles live in your own CSS file; never edit another piece's files; process lessons go to the main thread, which adds them to the Lessons list below.
- **How many piece threads run at once** is the user's call; there's no fixed cap. Stop your dev server when you're idle or waiting for a review.
- **Who you message:** the main thread (lessons, installs, shared files, anything not about your piece), Libraries (library questions, comparisons, quirks), nobody else for analysis: you wrote it, so correct it in place. Session IDs are in [README.md](README.md).
- **Keep a Handover section** at the top of "What we made from it": write it when you set Making (step 1, the start of building), and update it after every round (state, what's still different, the exact next step), so a fresh thread can take over if this one runs out of room.
- **When the user approves,** set Replicated or Remixed in the file and its Notion row, remove " · in review" from your title, make sure everything is committed to master, and tell the main thread. Never archive yourself; the user does that.

## How the user reviews
- **When the piece is ready, your whole message is** (the user's words, 2026-12-03): "The replication is ready for human review" (or "The remix is ready for human review"), then the artifact link, then the link to the original reference post (if there is none, the path of the video or image the user gave, or its folder). Nothing else.
The user reviews in this thread. Their verdict is **good enough** or **not good enough**, sometimes with a few words about what they saw.
- **Write their words verbatim** into the concept file's "What we made from it", dated, before doing anything else.
- **Never ask for specifics,** and never argue with a verdict. A "not good enough" means the agents' own checks weren't strict enough; find out what they missed (see "After a not good enough").
- **Never defend a choice to the user.** If you changed something from the recipe, it's written on the sheet and in the concept file; that's enough.
- **Only the user decides a piece is finished.** You set **In review**, never Replicated or Remixed until the user approves.

## Read first
1. [README.md](README.md): the rules every thread follows.
2. [DEFINITION.md](../DEFINITION.md): the replicate and remix moments, "You play with a finished piece", "Choosing which libraries make it 1:1".
3. [CLAUDE.md](../../CLAUDE.md), "Interaction Lab: read this first".
4. Your piece's concept file in `docs/references/<author>-<post id>/`, all of it, and its **Handover** section if it has one. Also [docs/references/README.md](../references/README.md) for the format and the measuring lessons.
5. The library catalogue, [docs/libraries/README.md](../libraries/README.md), and the entries the recipe names.
6. The quality bar: the particle toggle (`components/particle-toggle/`, `reference/particle-toggle/SPEC.md`, https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR).
7. [NOTES.md](../NOTES.md), "Your taste, from feedback on the pieces we built", for a remix's feel.

## Lessons (read before every round)
Claude doesn't remember between sessions; only what's written here carries over. Each lesson is a check that would have caught a miss, tagged with the step that missed it. **Every In review report to the main thread (and the concept file) gives one line per lesson saying how it was applied.**  The main thread deletes a lesson once a step or a tool enforces it; keep the list to about 10. Measuring lessons go to the main thread (it adds them to `docs/references/README.md`), library quirks in the library's catalogue entry (during the reshape: see README.md, "Where lessons go"), the user's taste in NOTES.md, facts about one piece in its concept file. Only process lessons live here.

1. **The frames beat the analysis.** Measure before trusting any number from the analysis or from an earlier table, including your own. *(The toast stack, the green terrain and the butterfly, 2026-12-02/03. Missed by: the analysis; the butterfly's first outline was traced from a frame where it had drifted 55 px.)*
2. **Watch with the pointer on.** Include the idle stretches between actions: the toast stack fans out on hover, the butterfly drifts toward the pointer and bobs. Looking only at the clicks missed both. *(2026-12-03. Missed by: the observation table.)*
3. **Frame counts need a steady clock.** X clips are often variable frame rate: always resample (`npm run frames:ref` does). Counting raw frames of the toast clip padded it to ~2.2×, and round 1's timings were all wrong. *(The toast stack, 2026-12-03. Missed by: the observation table.)*
4. **Review what the user will look at, not just the clicks.** Nine gates passed the toast stack on Done and Skip sheets; the user rejected it on the resting and hovered stack. The gate's sheets include rest, hover-in, hover-out and every arrival. *(The toast stack, 2026-12-03. Missed by: the reviewer.)*
5. **A random effect needs its range, not one sample.** The toast stack's sheets take a new random tilt on every hover; round 2 copied one hover's angles. Measure enough instances (the fix took ~35 samples) and build the distribution. *(The toast stack, 2026-12-03. Missed by: the observation table.)*
6. **Dark details need boosted copies.** Detail 1–7 grey levels above the background is invisible on a plain side-by-side, to you and to the reviewer. Give the gate contrast-boosted sheets of dark areas too. *(The toast stack, 2026-12-03. Missed by: the reviewer.)*
7. **By-eye speeds are wrong.** The butterfly's wave looked like ~13 px a frame; measured, it's ~6.8. Measure motion with a script before writing a number into a table. *(The butterfly, 2026-12-03. Missed by: the observation table.)*
8. **Reviewers contradict each other.** Over nine gates the toast reviewers flipped on crisp versus soft, content fade versus whole-card fade. Settle each claim on the clip's frames, not on the latest review. *(The toast stack, 2026-12-03. Missed by: the fix pass.)*
9. **Compare colours like the clip was encoded.** X clips are H.264 with 4:2:0 chroma, which greys small coloured dots. Encode your own frames the same way before comparing colour, or you'll chase a difference that isn't there. *(Green terrain, 2026-12-03.)*
10. **Put canvases on whole pixels.** A centred canvas at a half-pixel position (a 900 px viewport put the terrain at top 112.5) shifts element screenshots by 2 px. Pick a capture viewport that lands it on whole pixels. *(Green terrain, 2026-12-03.)*

## The method, step by step

### 1. Start
Set the status to **Making** in the concept file and its Notion row (the References database), and write the Handover section. Take a free slot and fill `slot:`. Read the Lessons.

### 2. Study, twice and blind (before any code)
- **Extract the clip at a steady rate:** `npm run frames:ref -- reference/<folder>/source/media-1.mp4 <dir> --from <s> --to <s> --fps <rate>`. Check the true rate first: difference every frame against the next and count identical pairs. A real 60 fps clip has none; the toast clip duplicated most frames.
- **Your table.** Rows: every element in the resting frame (the things behind, edges, shadows, each text line, icons, the background, the grid). Columns: every moment, from measured event boundaries, with rest, hover, exits, arrivals and settles as their own columns. Cells: what it does in that moment, or "unchanged", marked measured or estimated. Work from full-frame-rate contact sheets of each moment plus 2–3× crops of text and edges, and contrast-boosted crops of anything dark.
- **Two blind tables** (you wrote the analysis yourself, so your own reading isn't independent). Two subagents, each getting only the reference media and this fixed prompt, with no hints from the analysis: "Measure this clip frame by frame and write a table of every visible element and state change, with timings, sizes and colours, each marked measured or estimated." Each writes the same kind of table. Give each one ffmpeg's path, `sharp`, and a scratch folder; tell it to measure and to mark measured or estimated. Blind tables have caught things the author's table missed every time: let them run while you work.
- **Diff and merge.** Every row or cell a blind table has and yours doesn't is added, or argued against in writing, next to a column for what the analysis said. Settle disagreements only by measuring, never by argument. Correct the analysis in place yourself (analyse.md step 6).
- **Commit first.** Your table, and each blind table as written in its own `<details>` block, plus the merged list, go in the concept file's "What we made from it" before the first code commit.

### 3. Build
- In the project: `app/<piece>/page.tsx` and `components/<piece>/`. Colours and sizes as named values (the piece's config file, or `--<piece>-*` tokens in your piece's own CSS file), so a remix can find them.
- The recipe is a starting point. If it can't reach the look, change the technique and record why.
- **When a part won a comparison** (Libraries' `docs/libraries/comparisons/`), start from the winning trial build. Its recipe row says "strong (won comparison)"; make it "confirmed" once your final check passes.
- **If a gate flags the same part twice and tuning can't close it,** send that part to Libraries for a comparison and set **Waiting on Libraries**.
- **Shapes from the clip are fair game:** the butterfly's wing is sampled from the clip's rest frame onto its own cell grid (`npm run butterfly:mask`). A measured mask is better than a traced outline.

### 4. Self-check, frame by frame
- Commit and fast-forward master first: captures run from the main folder and show master's code (README.md, "Where you work").
- `npm run frames:piece` captures the piece on a frozen clock at the clip's rate and scale; `npm run frames:pair` puts the clip's frames over yours with a difference row. Measure with small scripts (edge fits, brightness per frame, radii, pixel columns) rather than judging by eye; send any you'll reuse to the main thread to add to `scripts/`, with its npm command.
- Check **every state**: rest, the pointer resting on the piece, each action, each arrival and settle.
- Check it **in the Next app too**, not only the export: the export doesn't run StrictMode.

### 5. The review gate
- **Build the export first,** from the main folder after fast-forwarding master: `node scripts/export-piece.mjs <piece>` builds `showcase/export/<piece>/index.html` and probes it (and deletes it on a fail). A fail means nothing goes to review.
- A fresh reviewer subagent gets only the local side-by-side sheets (clip, piece, difference; 6 frames a sheet) and none of your notes. Its prompt says:
  - judge whether a person at normal speed would see any difference, and be strict;
  - the sheets cover rest, hover-in, hover-out, every action and every arrival, and it judges the states as hard as the actions;
  - which differences are on purpose (card text, the missing cursor, random effects: judge their range and mix, not one sample's values);
  - list every difference with sheet, frames, which row, VISIBLE AT NORMAL SPEED or FRAME-ONLY;
  - end with exactly "VERDICT: good enough" or "VERDICT: not good enough".
- Give it contrast-boosted copies of any dark area. Let it measure with throwaway scripts in its own scratch folder.
- Fix and repeat until it says good enough **and** nothing visible at normal speed remains (a replica), or the structure matches and the feel holds (a remix). Check each reviewer claim on the frames before acting; if reviewers keep contradicting each other, ask the main thread with the options.
- If you change anything after a pass, rebuild the export and run the gate again.
- The sheets stay local: reference media is never published.

### 6. Never hand over a known gap
If something visible can't be closed with the current technique, change the technique. If you're stuck between options, ask the main thread with the options.

### 7. Publish
Publish the export from step 5 (`showcase/export/<piece>/index.html` in the main folder, by full path; if `publish_files` refuses that path, copy the file into your worktree's `showcase/export/<piece>/` and publish that copy, which is the route the green terrain used on 2026-12-03) as a **new** artifact with the artifact tools (`publish_files`), titled "<Piece> (round N)". Never overwrite an artifact the user has reviewed, and never make one by hand. Add a row to `showcase/export/README.md`'s table.

### 8. Hand off
Set **In review** in the concept file and in Notion (add the link to "Made"). Log every gate's verdict in the concept's verdict log. Add " · in review" to the end of this session's title (`set_session_title`). Then:
- **Tell the user, in this thread, only** the one line, the artifact link and the reference link (see "How the user reviews").
- **Tell the main thread** the detail: one line per lesson and how it was applied, the last reviewer's verdict and the gates before it, and what's still different (which should be nothing visible). The same detail goes in the concept file.

## After a "not good enough"
1. Write the user's words verbatim into the concept file; set the status back to **Making**; add "reviewer yes, user no" to the verdict log; remove " · in review" from the session title (`set_session_title`).
2. **Start fresh.** Two new subagents, each told: "The user rejected this. The previous checks missed something. Assume every earlier list is incomplete." One watches at normal speed for overall feel; the other goes element by element on zoomed full-frame-rate crops. Point both at the stretches the user's words suggest, and at rest and hover.
3. Check the usual suspects: the concept's "fell short", anything marked structure, "what makes it good", and every state no gate has judged.
4. Commit their findings and the merged list before code.
5. **Send what the earlier passes missed** to the main thread as a lesson, including the line for the reviewer's prompt about what it passed that it shouldn't have.
6. Rebuild, self-check, gate, export a new round.

## Rules to keep
- **Replica text:** copied exactly. Only brand names, logos and wordmarks get stand-ins of the same length, weight and shape.
- **Remix feel:** you pick it, bold enough to be its own thing, from the reference library and the user's recorded taste. Say on the sheet what you went for. A direction from the user wins.
- **Approved pieces are never overwritten.** A later change ships as a variant beside them.
- **Scripts:** send every measuring or compare script you'll reuse to the main thread to add to `scripts/`, with its npm command.
- **Commits:** follow README.md's git route (under "Shared files"); never push. Never stash, reset or check out other threads' files.

## Tools and commands
Everything is in `scripts/`; [scripts/README.md](../../scripts/README.md) has each one's options.

| Command | What it does |
|---|---|
| `npm run reference -- <post url>` | Fetches a post's media and frames into `reference/x-<author>-<id>/` (the main thread runs it before starting you) |
| `npm run reference -- --complete --name <folder>` | Adds `states/` and `transitions/` to a light (documented) folder, without downloading again |
| `npm run analyse -- <video>` | First-pass motion analysis of a clip |
| `npm run frames:ref -- <video> <dir> --from s --to s [--fps 54] [--crop w:h:x:y]` | The clip's frames at a steady rate |
| `npm run frames:piece -- <url or file> <dir> --frames n --fps 54 --viewport WxH --scale k --steps '<json>'` | The piece's frames on a frozen clock |
| `npm run frames:canvas -- <url or file> <dir> --frames n [--fps 60] [--t0 s] [--viewport WxH] [--selector canvas]` | One element (a canvas by default) on a frozen clock, at exact frame times; warns when it sits on half pixels (lesson 10) |
| `npm run frames:pair -- <ref dir> <piece dir> <out.png> --start n --count 6 --crop w:h:x:y --width 250 [--no-diff]` | A side-by-side sheet: clip over piece over difference |
| `npm run measure:ring -- <dir> ox oy tx ty` | A ring's radius per frame (the toast stack's) |
| `npm run measure:stack -- <dir> <first> <last> [step]` | Each card's top edge per frame in a stack: spread and tilt (the toast stack's; adapt the thresholds for another piece) |
| `npm run measure:cells -- <frames dir> [--grid CxR] [--pitch p] [--origin x,y]` | Every grid cell's state in every frame: lit-cell events, twinkles, ring speed (dot-grid pieces) |
| `npm run measure:cellmap -- <frames dir> --frames a-b [--grid CxR] [--pitch p]` | A dot grid's still layout from quiet frames (dot-grid pieces) |
| `npm run media:gif -- <video> <out.gif>` | Not used for now (2026-12-03): Notion rows link the media folder instead. A GIF under 10 MB; never measure from it |
| `npm run probe:gl -- <url or file> [--angle d3d11\|vulkan]` | The WebGL safety probe |
| `node scripts/export-piece.mjs <piece>` | The export step (probes too) |
| `npm run record -- <piece>` | An MP4 of the piece, the lab's output |
| `npm run butterfly:mask -- <frame.png>` | The butterfly's wing mask from its rest frame |

**Matching the clip's scale:** set the viewport to the clip's size × 0.6 and `--scale` to 1 / 0.6 (the toast clip: `--viewport 720x552 --scale 1.6667` gives 1200 × 920), or lay the piece out in the clip's own pixels (the butterfly: `--viewport 1080x1080 --scale 1`). Work out the clip's px-per-CSS-px from a known element (a button's height, a font's cap height) before assuming 0.6.

**`--steps` for frames:piece:** `at` ([x, y] in CSS px), `move` (a selector), `click` (a selector), `down`, `up`, `wait` (ms, not captured), `capture` (n frames). Frames not taken by `capture` steps are captured at the end. A pointer step between two `capture`s gives you the exact frame where hover starts.

## Traps
- **Frozen clock and Motion:** `frames:piece` and `record` delete `Element.prototype.animate`, or Motion runs opacity and filter on the browser's own clock and swaps look stuck mid-way. Do the same in any capture script you write.
- **StrictMode:** effects run twice in `next dev`, not in the export.
  - An effect that draws once to an offscreen canvas: check the offscreen canvas's size, not the visible one's, or the second run never draws (the green terrain).
  - An effect that skips its first run with a "first" ref treats StrictMode's second mount as a real change; keep a ref of the state last animated to instead (the particle toggle).
  - A child's layout effect runs before refs on later siblings and the parent are set; measure from the measuring element's own `parentElement` (the jelly control).
  - Retargeting a spring every frame from a ResizeObserver stalls it; retarget only when the goal really moves.
- **Motion:** a second `animate()` on the same value cancels the first, even a delayed one; use one keyframed animation. Filter keyframes need the same functions in every step (`brightness() blur()` throughout). `AnimatePresence` exit variants take a `custom` value; an exiting element keeps its last rendered style.
- **Paper shaders:** `ShaderMount` mounts asynchronously, so uniforms pushed before it mounts are lost. Keep it mounted from the first moment it's needed (the toast ring mounts on the press). A screen-blended shader layer should output opaque colour (alpha 1): alpha tied to brightness gets un-premultiplied to full saturation.
- **Windows, ANGLE and heavy shaders:** a big custom shader can take minutes to link on Direct3D 11 and freeze the whole Claude app (Liquid Charts' glass, three crashes). Probe headless first; never open an unprobed WebGL page in the browser pane. Headless Edge records on D3D11 too: use `RECORD_ANGLE=vulkan` for a heavy shader.
- **The browser pane:** Chrome 156, too old for HTML-in-canvas. When it's hidden, rAF drops to 3–15 fps, so no timing measured there means anything. Prefer headless captures; for effects the pane can't show, ask the user to look in their own browser (Brave).
- **X clips:** often variable frame rate (resample), H.264 with 8×8 blocks and chroma subsampling. Alternating column colours at an odd pitch are subsampling, not design. Low-contrast detail is blocky: fit edges over many columns, not one pixel. Colour samples: use the brightest ~5% of a surface's cells, or average a 3×3 patch at refitted centres.
- **Recordings repeat frames:** a one-frame offset against the clip isn't a difference on its own.
- **Worktrees:** a hook blocks edits to the main folder from a worktree, so follow README.md's git route. Turbopack refuses the worktree's junctioned `node_modules`, so the Next app runs only from the main folder, and it shows your edits only after you've fast-forwarded master.
- **Node edit scripts on Windows:** files have CRLF line endings; normalise before matching (`s.replace(/\r\n/g, "\n")`) and write back the way they came. Check every anchor before writing anything, or a missing one half-applies the edit across files. Avoid backslash escapes inside shell heredocs (they get mangled); write the script to a file instead.
- **Exports and publishing:** build the export and publish it from the main folder, by full path, after fast-forwarding master. `showcase/export/` is kept out of git, so an export built in a worktree is lost when the worktree is cleaned up.

## Shared files
These are used by every piece. The main thread owns them for now (see README.md). Change them only as below, through the main thread, in a commit of their own. (The one exception: add your own piece's row to `showcase/export/README.md` yourself.)

| File | What it is | What depends on it | Changing it safely |
|---|---|---|---|
| `package.json` and the lockfile | Dependencies (pinned versions) and the npm commands | Every piece, every script, the export (it reads versions for the sheet) | Add, don't bump: pin new packages exactly. A version bump can change every piece's look; re-export and re-check any piece it touches. Keep script names stable; other briefs cite them. |
| `app/globals.css` | Tailwind v4 theme: shadcn tokens, then existing pieces' `--<piece>-*` tokens, each in its own commented block (new pieces use their own CSS file) | Every piece's colours; the export compiles it for each piece | Existing pieces' blocks only: edit only your piece's block. Never rename a token another piece uses. |
| `components/ui/` | shadcn components | Ordinary UI around pieces (the deck's controls, the lab pages) | Install with the shadcn CLI; don't hand-edit. A change here changes every page using it. |
| `.claude/launch.json` | Dev-server configs: next-dev (3000), next-dev-libraries (3010), piece-slot-1 to 6 (3040–3090) | Each thread's preview | Add a config with its own port; don't change another thread's. Several `next dev` servers share the folder thanks to per-port build dirs in `next.config.ts`. |
| `next.config.ts` | Next config, including a build dir per port | Every dev server | Keep the per-port build dirs, or two servers corrupt each other's builds. |
| `tsconfig.json`, `AGENTS.md` | TypeScript config; the Next 16 warning that `next dev` re-adds | Everything | Leave alone. |
| `scripts/` | The tools above | Every piece's study, check, gate and export | See [scripts/README.md](../../scripts/README.md): keep flags and outputs stable, test against an existing piece before committing. |
| `showcase/export/README.md` | The table of every exported artifact and what the export can't handle | The user, the main thread | Add rows; never edit another piece's row except to mark it superseded. |
