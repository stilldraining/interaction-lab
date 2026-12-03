# Evaluation: piece thread item 5, "Build it"

Independent evaluator, read-only, 2026-12-03. Nothing was edited or committed. Notion wasn't opened, and no messages were sent.

**What I read:** NOTES.md (all of it, especially "The process, step by step"); briefs/piece.md, briefs/README.md, analyse.md (the scale and measuring parts); scripts/README.md and the headers of export-piece.mjs and piece-frames.mjs; CLAUDE.md; libraries/README.md; DEFINITION.md (the replica, remix, "play with" and installs sections); the earlier reports in this folder (steps-3-4-eval.md in full). I also read the build histories, from "How it's built" to the end, of the toast stack, the green terrain, Sonar, the butterfly and the deployment deck.

**What I checked in the code and setup:** the piece folders; cross-piece imports; reduced-motion handling; globals.css tokens; launch.json; next.config.ts; the worktree list and a worktree's node_modules; Next 16.4's own Turbopack docs; the Making memory notes on worktrees.

---

## Verdict in one place

**Right direction, but it's mostly logistics, and the one logistics item that hurts most (item 8) has a better answer available today.** Of the eight items, only three are about the build itself: 2 (folder and named values), 3 (start from the recipe), and 4 and 5 (change technique; copy shapes from the clip). The rest are housekeeping. Missing is what past pieces show actually decides quality at build time:
- build to step 3's measured numbers and **its whole list of states and stretches**;
- make the piece **capturable** (a fixed clock, seeded randomness, the same views as the reference);
- **check each part as it's built** in short loops, rather than finding everything at the gate.

Item 7 quietly changes a decision the user made, and item 1's "preview slot" clashes with "no cap on threads". With those fixed, step 5 is sound.

---

## 1. Is it the right content? What past pieces prove

### What went wrong while building (from the five histories)

| Piece | What went wrong at build | What it teaches step 5 |
|---|---|---|
| Toast stack | Round 1: timings ~2.2x off (a frame-rate error). Round 2: **nine review gates were used as the build loop**, each a fresh agent finding 9–13 items, flipping on the same claims. Rest and hover were never built right (one hover's tilts were copied as fixed), and the user rejected it on exactly that | The fixing happened at the gate, not during the build. Build must cover every state on step 3's list, rest and hover first, and check each part as it goes. Random effects are built as a range, seeded |
| Green terrain | Round 1 rebuilt "the procedure, not the image": its own coastline and a noise band. It only matched once it used **the clip's own map** (`clip-map.ts`) and a ring measured from the clip. Also: a half-pixel canvas position; a StrictMode double-draw | Copying from the clip should be the default for a replica. Choose a working size that lands on whole pixels. "Capturable" is a build job |
| Butterfly | Recipe said WebGL; built as Canvas 2D. Round 1's outline was **traced by eye** from a frame where it had drifted 55 px; replaced by a mask and per-cell colours sampled from the rest frame. Round 2 was **cut off by the usage limit** mid-build; its handover was still good enough to continue. `piece.json` (the sheet) was left at round 1's text | Masks and samples, not tracing. The handover must be kept up to date as you go (checkpoints, not rounds). Updating the sheet is part of building |
| Deployment deck | Round 1 got the **mechanism** wrong (the stage change is a card hand-over, not a fold) and the LED grid wrong. The capture clock ran 2% fast. Lining up the clip and the piece needed "clip frame = piece frame + 4" | Build the mechanism the frames show, not a lookalike. The capture recipe (viewport, scale, offset, steps) is worth saving with the piece |
| Sonar (remix) | First field "too busy"; brought back by checking structure against the clip *during* the build. The feel ("deep-sea sonar under dark glass") was picked by the thread and written on the sheet. Its record still lists textmode.js and d3, which weren't used | A remix needs a structure check during the build too. Record the technique change (4 of 5 recipes were overturned) |

**What I conclude from this:** the recipe and the analysis were rarely the problem at build time; what went wrong was **what got built and checked**:
- states nobody built (hover, rest);
- a lookalike built instead of the clip's own map or mechanism;
- by-eye shapes;
- checking left to the end.

Item 5 as described doesn't address any of these directly.

### Missing (add to step 5)

1. **Build against step 3's output, item by item.** Every measured value goes into the piece's config with its mark (measured, estimated or invented). Every input and state on step 3's list is built: rest, pointer resting, hover in and out, press, drag, idle loops, things that follow the pointer. So is every "invented" behaviour, marked as invented in the config. Nothing on step 3's list of stretches is left unbuilt. Today this link is implied, not stated, and the toast shows what happens without it.
2. **Named values cover more than colours and sizes:** timings, easings and springs, counts, random ranges, seeds. A remix changes feel mostly through these. The toast's `toast-motion.ts`, the terrain's `terrain-config.ts` and the deck's `deck-config.ts` already do this. Make **one config file per piece the master** for every value. Use a CSS file only for what can't live in code (fonts, keyframes).
   - Two homes drift apart. The terrain already has a comment in globals.css saying its values really live in the config.
3. **Split the config into "structure" and "feel" sections.** It costs nothing, it replaces the dropped per-row structure/feel marks with something actually used, and it makes "a remix keeps / changes" concrete. A later "another remix" then means writing a new feel section.
4. **Copy curves from the clip, not just shapes.** A measured progress table (the toast's hover: 10, 20, 30, 44 … 98% a frame) can be used directly as the easing (CSS `linear()` or Motion keyframes), rather than approximated with a named curve. The same goes for maps, masks, per-cell colours (the butterfly) and text layout. For a replica, "copy the clip's own layout and mechanism" should be the default, not a per-thread call (the terrain's round 1 versus round 2).
5. **Build it to be capturable.** These are the conditions for steps 6, 7 and the MP4:
   - drive everything from the animation clock;
   - seed every random effect;
   - give every control a stable selector for `--steps`;
   - pick a stage size that lands canvases on whole pixels (lesson 10);
   - make it work with Motion's browser-run animations removed (the frozen-clock trap).
   - **Save the capture recipe** (viewport, scale, frame offset, steps per stretch) as a file in the piece folder, matched to the views the sheets tool saved for the reference.
   - The toast's handover had to explain how to rebuild its gate scripts from scratch. That's work wasted on every round.
6. **Small check loops while building.** After each part, capture just that part's stretch, pair it with the clip, and measure its defining value (step 4's recipe has one per part). Fix before moving on.
   - This is what turns step 6 into confirmation rather than discovery. It also stops the reviewer being the build loop, which is what toast round 2 did, at nine fresh-agent gates.
   - It also gives an earlier trigger for changing technique: **if two loops on one part can't close the gap, change technique** (or, if step 4's conditions hold, ask Libraries). Don't wait for the gate to flag it twice, as piece.md says now.
7. **Real controls.** Real buttons and focus for anything the clip shows being clicked. Hover and press states work with a real pointer, not only in scripted captures. Invented keyboard and touch behaviour is marked invented. (DEFINITION: "a real control you can click, not just a picture.") A replica's controls are drawn to match the clip, not shadcn's look. shadcn or unstyled primitives can sit underneath for behaviour.
8. **Text, fonts and stand-ins:** apply step 3's exact text and stand-ins. **Identify and bundle the actual typeface.** The toast was Geist, not Inter; the deck is still "Geist, maybe Inter".
9. **Working size:** lay the piece out at step 3's working size on a fixed stage, scaled to fit, as the butterfly and Sonar do. Say plainly that phones, Safari and Firefox aren't targets (see section 3).
10. **Remix:** start from step 4's chosen feel. Build structure to step 3's numbers, apply the feel through the feel section of the config, and run the in-build loop on **structure** against the clip (as Sonar did). Write the feel and what inspired it on the sheet.
11. **The sheet** (`components/<piece>/piece.json`) is updated as part of the build, and its claims must match the agreed rules. The deck's sheet still says it keeps "unlicensed code out of the published page", which the licence rule says is never a reason.
12. **Export constraints, stated up front:**
    - The export mounts `page.tsx` in the browser with esbuild, so a piece's page must stay a plain client-renderable component: no async server components, no server-only code.
    - Anything the piece needs must be imported as code. The export can't copy files fetched from `public/`, which is why `clip-map.ts` and `wing-mask.ts` are TypeScript.
    - So CLAUDE.md's "server-first" rule doesn't apply inside a piece, and the rewrite should say so.
13. **Reduced motion:** decide one cheap rule, or decide it doesn't matter.
    - Pieces handle it differently: the deck and butterfly honour it, the terrain draws a still map, the toast does something in two files, and none has been checked.
    - The output is MP4 and "the lab is for cool things", so I'd make it one line: "if reduced motion is on, show the rest state", never checked, never gated.
14. **Shared helper code:** Sonar and the butterfly **import** the terrain's `noise.ts`, and the lab pages import the terrain's `round-1/`. A change there silently changes other pieces, approved ones included. Either copy, as the README says, or move truly shared helpers into one Main-owned folder (e.g. `lib/`).

### Redundant

- **Item 1's "take a preview slot".** Most build work doesn't need a dev server (section 2). Take a slot only when a live Next preview is needed.
- **Item 8 as a per-preview routine.** Keep it only for the final hand-off to step 6 (section 2).
- Items 6–8 restate briefs/README.md. Fine for the walkthrough, but in the rewrite they should live in one place only (the README), with step 5 pointing at them.

### Wrong, or needs correcting

- **Item 7, "installs go through Main, one at a time", changes a decision the user made.** DEFINITION says "any thread can install free packages … pinned … recorded in the catalogue" (your option B, 2026-12-02). The "through Main" rule came in later with the shared-files rules, for a good technical reason: one lockfile, so two installs at once collide. But the user was never told it narrowed their decision.
  - Either keep it and say so in one line, or keep the user's version and make the mechanics automatic: "one install at a time; message Main only to take the turn".
- **"Its own styles file"** is fine for new pieces, with two catches:
  - **Tailwind:** a piece's own CSS file can't add Tailwind theme colours (those only exist in globals.css), so pieces use CSS variables directly. Say so, or threads will reach for globals.css.
  - **Older pieces:** the toast, terrain, Sonar and deck still keep tokens in globals.css.
- **The handover "updated every round"** is too rare: a round can be hours, and the butterfly was cut off mid-round. Update it at every commit or checkpoint, at least each time a part is finished.
- **"Before showing any new WebGL, run the probe"** is right but leaves gaps:
  - "New" should include *changed* shaders, since an edit can make one heavier.
  - The rule is easier to keep if build never opens WebGL in the browser pane at all: headless captures only, looked at as images. The pane is also throttled when hidden, so it's useless for timing.

### Keeping a replica's code close to the reference's structure

We never see the author's code, so this can only mean two things, and both are worth having:
1. **Model the mechanism the frames show:** the deck's hand-over, the terrain's ring from a point, the toast's tilts re-rolled on each hover.
2. **One file per named part from step 2's parts list.** Then the check, the handover and a remix all map one to one onto the build, and the toast's handover (code split by part) shows it works.

---

## 2. Practicalities

### The worktree and preview friction: yes, there's a better way, today

Now: edit in the worktree → commit → rebase → fast-forward master → look in the main folder's Next app. Every look at the piece costs a commit on master, and fast-forwarding fails whenever master has moved. Ten threads means constant rebasing and half-built code on master.

**Better, with no tool changes: do the inner loop on the export, built in the worktree.**
- `export-piece.mjs` uses esbuild and works from a worktree. Making's own notes say so ("Export previews can run from the worktree … plus Playwright on the file:// URL"), and so does the butterfly's handover.
- `frames:piece` and `frames:canvas` accept a file path. So the thread can build the export in its worktree, capture the file headless, and pair it with the clip's frames in the main folder by full path.
- No commit is needed and master isn't touched. Each try takes roughly 20–40 s, including the WebGL probe, which runs on every export anyway.
- Run the worktree's own copy of the scripts: the export builds the code next to the script.
- What it misses: StrictMode, and live hot-reload.
  - StrictMode matters (the terrain and the toggle had bugs there), so the **Next-app check stays**, once, at the hand-off to step 6, from the main folder after fast-forwarding. That's item 8's real job.
  - Live hot-reload hardly matters, because the thread looks at captures, not at a live page.

**Worth a short trial by Main (a tool change): let `next dev` run inside the worktree.**
- Next 16.4's own docs say Turbopack refuses files outside its root, and that linked dependencies need either `turbopack.root` set to a parent folder or `experimental.turbopackAdditionalRoots`. That's exactly the junctioned `node_modules`.
- Adding the main folder's `node_modules` as an additional root (narrower than making the whole main folder the root, which would watch every worktree) may remove the restriction entirely.
- A real `npm ci` in a worktree also worked (the toggle worktree's log: 739 packages in 31 s). But it costs disk on a machine noted as having ~10 GB free, so I'd not make it the default.
- Untested; I'd mark it "try", not "adopt".

### Ports and slots
- There are six slots (3040–3090) and a "four dev servers at most" rule, against the user's "no cap on threads". With the export-based inner loop, a thread needs a server only briefly, for the StrictMode check or if the user asks to see it live. So slots stop being a bottleneck.
- Simplify: take a slot only when starting a server, free it when the server stops, and don't hold it for the whole of Making.
- Today a slot is "free" only by reading every concept file's `slot:` line, which is fragile. Keep that only if nothing better is cheap.
- Each port also leaves a `.next-<port>` build folder on disk. Worth deleting when a piece is approved (step 10's clean-up).

### Installs via Main
Technically right: one lockfile, so one install at a time. But see "Wrong" above: it changes your option B without saying so. Also, "recorded in the catalogue" can't happen while Libraries is reshaping, so it's "tell Libraries" for now. Make sure the piece thread says *which part* needs the library, so Main and Libraries can see it isn't speculative.

### The WebGL probe
The probe is right for the known failure: shaders that take minutes to link on Direct3D 11 and freeze the whole app. It is automatic on every export, and its pass rule (every link under 1 s, never blocked over 2 s) matches that failure.
- It is enough **if** build never opens unprobed WebGL in the pane. A changed shader also counts as new. The headless captures and recordings run in their own process, so they can't freeze the app.
- It doesn't cover a page that's simply too heavy to run smoothly (per-frame GPU load). That's a quality problem, not a freeze, and "the lab is for cool things" says not to chase performance.

---

## 3. Hidden decisions and things the user isn't told

**Decisions the thread makes on its own at build** (Main named three; there are more):
1. **Changing technique**: recorded, on the sheet. 4 of 5 recipes were overturned.
2. **Invented behaviour** for what the clip doesn't show: marked in the config.
3. **Code structure.**
4. **What counts as "matched" in the in-build loop**, and when to give up on a technique.
5. **Fonts:** which typeface, and bundling it.
6. **The stage size, and that pieces are fixed-size, desktop-Chrome pieces.** Phones, Safari and Firefox have never been checked on any piece (it's in every "Not checked" list). **The user should be told this once**, because the artifact link may get opened on a phone.
7. **Reduced motion:** each thread does its own thing today.
8. **Sharing code between pieces:** two pieces import the terrain's code, so changing it changes them.
9. **Half-built code goes onto master** every time a thread previews, under today's route.
10. **Installs:** "through Main" replaces your "any thread can install free packages". **Tell the user this one**, because it changes their own decision.

**Steps not mentioned:**
- updating the sheet (`piece.json`);
- saving the capture recipe;
- the Next-app (StrictMode) check;
- the Notion status (Making, then back to Making after a "no");
- removing " · in review" from the title on a re-round.

**What I'd tell the user at step 5:** nothing per piece, as Main said, **except**:
- one line in the main thread if a piece needs something that costs money or an account (the existing rule);
- one line from Main if a thread gets cut off and needs a "continue this piece" card, which already happened to the butterfly;
- once, now, not per piece: "pieces are built at one size for desktop Chrome", and the install-rule change.

Telling the user about technique changes is unnecessary. They're on the sheet, and the user judges the result, not the method.

---

## 4. How step 5 should hand over to step 6, without duplication

**Build finishes when:**
- every part on the parts list is built, and every state and stretch on step 3's list can be reproduced by the saved capture recipe;
- each part's defining value has been measured in the inner loop and is close to the clip's;
- the sheet is updated;
- everything is committed and fast-forwarded to master;
- the handover lists, per part: the technique (and any change from the recipe, with why), what's invented, and what's still known to differ.

**Step 6 then:**
- runs the **full** set of saved views (the same frames, crops and boosts the sheets tool saved for the clip) on the piece, in a fresh capture. The build loop's numbers aren't reused as evidence;
- re-measures every defining value;
- runs the Next-app (StrictMode) check alongside the export;
- writes the list of differences;
- anything it finds goes back into the build loop.

**Who owns what:**

| | Build (5) | Check (6) |
|---|---|---|
| Scope | one part at a time, its own stretch | the whole piece, every stretch on step 3's list |
| Where | the export built in the worktree, headless | the main folder after fast-forward: export **and** Next app |
| Evidence | quick pair sheets and one value per part, to steer | the full saved views and all values, as the record |
| Decides | technique, structure, invented behaviour | nothing about the method: only "matches" or "differs, and here's where" |
| Writes | config, code, sheet, capture recipe, handover | the list of differences; the verdict-log entry |

The shared piece between them is the **capture recipe file**: written once in build, reused by step 6, the gate (7) and the MP4 recording. That removes the "rebuild the gate scripts from this description" handover the toast needed.

---

## Ranked recommendations

1. **Tie build to step 3 explicitly:** every measured value in the config with its mark; every state, input and invented behaviour on step 3's list built; nothing on the stretch list left unbuilt. *(The toast's two rejections.)*
2. **Small check loops per part, during the build**, using the export built in the worktree and headless captures. That removes most of the commit-and-fast-forward cycle today, at no tool cost. Change technique after two loops fail to close a gap. *(Toast round 2's nine gates; the terrain's round 1.)*
3. **Make the piece capturable and save its capture recipe** in the piece folder, matched to the sheets tool's saved views. Step 6, the gate and the recording reuse it.
4. **For a replica, copy from the clip by default:** shapes, maps, masks, per-cell colours, measured progress curves as easings, and the mechanism the frames show. *(The terrain's round 2, the butterfly's mask, the deck's hand-over.)*
5. **One config file per piece as the master for every value** (colours, sizes, timings, easings, ranges, seeds), split into "structure" and "feel". For a remix, the feel section carries step 4's chosen feel, and the loop checks structure against the clip.
6. **Tell the user about the installs change** (or keep their rule and make the turn-taking automatic). Also tell them once that pieces are fixed-size desktop-Chrome pieces.
7. **Slots only while a server runs.** Have Main trial `turbopackAdditionalRoots` so `next dev` can run inside a worktree. Keep the main-folder fast-forward for the hand-off to step 6 (the StrictMode check) and for publishing.
8. **Update the handover at every checkpoint,** not every round, and the sheet as part of the build.
9. **State the export constraints and which shared rules apply inside a piece.** `page.tsx` stays client-renderable; assets are imported as code; server-first and shadcn's look don't apply inside a piece; real buttons and focus do. Settle reduced motion in one line.
10. **Stop pieces importing each other's code**: copy it, or move shared helpers to a Main-owned folder. Never open WebGL in the pane during build; changed shaders count as new for the probe.
