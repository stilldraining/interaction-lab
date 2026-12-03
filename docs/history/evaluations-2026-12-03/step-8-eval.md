# Step 8, "Publish it": independent check

Evaluator, 2026-12-03. Read-only: nothing was edited, committed, published or changed in Notion.

**Read:** docs/NOTES.md (the process, items 1–10, and the tool-changes list); docs/DEFINITION.md; scripts/export-piece.mjs (all of it); scripts/probe-gl.cjs (all of it); the header of scripts/record.mjs; scripts/README.md; showcase/export/README.md; docs/briefs/piece.md (steps 5–8, traps, shared files) and docs/briefs/README.md; every `components/*/piece.json`; the concept files' `made:` lines and handover sections; the memory notes (showcase-artifact-per-component, keep-approved-baseline, output-is-video-not-code, browser-pane-limits, making-worktree-workflow, lab-is-for-cool-things); the artifact server's own "pages" rules; the list of artifacts on the account; and transcripts (Green dot terrain, Making, searches across the piece threads).

---

## Verdict

**Right in outline, but not complete enough to agree as written.** The five points are correct, and the machinery behind them works: the export, the automatic probe, new-artifact-per-round. Five pieces went through it. But six things will go wrong in practice:

1. **The published page may not be the page that was checked.** Step 8 rebuilds from master, after other threads' merges, and nothing compares that rebuild with what steps 6–7 judged.
2. **"The probe passed" does not mean "the page works".** The probe only checks for slow shaders. A page that crashes, shows nothing, or can't find its 3D files passes it, and gets published.
3. **No one has ever looked at a published page in the real viewer.** The user may be looking on an iPhone, in dark mode, or in a 720 px pane. Every concept file lists "the artifact viewer itself" under "Not checked".
4. **The description is never checked.** It's hand-written in `piece.json`. One has a licensing reason the user has ruled out. One threw "(round 2)" into the piece's title. Nobody reads it against the record before it's published.
5. **Steps 7 and 9 contradict each other on "what's still different".** Step 7 says it "comes to you… with what's still different written down". Step 9 says those details go "to Main and the record, not to you". Step 8 is where that gets settled, because the page is the only thing the user opens.
6. **A failed publish is silent.** "The user is told nothing at this step" plus "on a fail nothing is published" means a piece can stall with nobody told. Step 7's "it comes to you whatever the result" is then broken.

Fix those (ranked list at the end) and step 8 becomes the mechanical, judgement-free step Main intends.

---

## 1. Is it right and complete?

### What's right
- **One page from the piece's own code** (DEFINITION, Option B). `export-piece.mjs` bundles the route, compiles only the piece's own classes, and inlines fonts. It stamps the commit and lists the files. It adds "(with uncommitted changes)" when any input file wasn't committed.
- **The probe is built into the export and deletes the page on a fail.** It also deletes on exit 1 ("couldn't run") and exit 2 ("time limit"). That's the safe default, so a probe that didn't run can't pass by accident.
- **A new artifact every round, private by default.** The account's artifact list matches. Toast rounds 1–3 and terrain rounds 1–2 sit side by side, and none was overwritten.
- **No reference media on the page.** This is safe by design: the export only bundles the piece's own files. The reference link and author are on the sheet.

### What's missing or wrong, item by item

**a. The page's layout** (the user: defined "once we are happy").
Right to leave it. The current sheet is plain on purpose (a comment in the script says so). Two practical points don't need a design decision, though:
- **Dark mode.** The viewer sets `data-theme="dark"` on the page. The sheet is hard-coded white (`.sheet { background: #fff }`). It still reads, but it will look like a white slab in dark mode. The export README lists "the artifact viewer's dark mode around the sheet" as not checked.
- **The round isn't on the page.** Only the artifact's title carries "(round N)". The terrain worked around this by putting "(round 2)" into `piece.json`'s `title`, which is the piece's own file. So the heading will say "round 2" for ever, unless someone remembers to change it.
- **Recommendation:** the export takes the round as an argument (`--round N`), and puts it in the heading and `<title>`. `piece.json`'s `title` stays the bare piece name. No layout decision is needed.

**b. The description's content and accuracy.** This is the biggest gap.
- `piece.json` is hand-written, and step 8 has no check on it.
- What's already wrong:
  - **The deck's description** says it was "Built rather than adapted from Skecher UI's deployment-process… and this keeps unlicensed code out of the published page". The user has ruled out licence as a reason (memory: output-is-video-not-code), and NOTES' tool list already says to correct it.
  - **The terrain's title** in `piece.json` says "(round 2)".
  - **Sonar's concept record** wrongly lists textmode.js and d3. The page itself is right, because the library list comes from the bundle, not by hand.
- The library list and versions are the one part that can't go stale: they're read from the bundle. "What it is" and "how it's built" can.
- Step 5 already says "the description… kept up to date", so it belongs to the build. But nobody checks it.
- **Recommendation:** in step 7's hand-off, the last gate reads the built page's sheet against the record (a short checklist of things that are always wrong):
  - no licence reasons;
  - no real brand names in a replica;
  - the remix names its feel and inspiration (DEFINITION requires this);
  - the libraries listed match the record;
  - nothing describes behaviour that isn't in the build.

  Step 8 then publishes it without judging it. That keeps step 8 judgement-free.

**c. A "what's still different" note.**
- This is the contradiction between step 7 and step 9 (point 5 of the verdict). The user decided the message is one line plus two links. They also agreed the piece comes to them "with what's still different written down". The page is the one place they will actually see it.
- **Options for the user:**
  - **(A)** A short "Still different from the clip" section at the bottom of the sheet: must-fix items tried and not closed, then worth-a-look items. Frame-only items stay out.
  - **(B)** Keep it off the page: only in the record and Main, as step 9 says.
- **Claude's recommendation:** (A). It costs the user nothing unless they scroll, and it's honest. It also stops them spending their review hunting for something the thread already knows about.
- **Caveat with (A):** the note describes one round, so it must come from the round's own record, not be typed into `piece.json` (where it would carry over into the next round).

**d. Versioning across rounds.** The rule "never overwrite a reviewed version" has holes:
- **What counts as a round isn't defined.**
  - The butterfly's and the deck's round 1 were "pulled back by the main thread, not rejected". Their next one is presumably round 2. Write that down.
  - The optional work-in-progress link from step 7: is it a round? Does it get a title like "(work in progress)"?
  - After approval, a change ships as a "variant" (keep-approved-baseline). What's it titled?
- **Round 1 titles are inconsistent.** Sonar, the butterfly and the deck are titled without "(round 1)". The toast round 1 is plain "Task Toast Stack". The particle toggle's is "(export)". Don't rename them: that would modify reviewed or published artifacts. Just define the rule going forward.
- **Simplest rule, with no judgement in it:** **every publish is a new artifact; no piece artifact is ever republished.** That's stricter than "never overwrite a reviewed one", and it removes the question of whether something counts as reviewed. The deck's description fix then lands naturally in its next round, which is what NOTES already says.
- **The round's exact page isn't kept locally.** `showcase/export/<piece>/index.html` is overwritten by every export and kept out of git. So the published artifact is the only copy of a round's page. Rebuilding it from the commit gives a page with a new date and possibly different shared files.
- **Recommendation:** keep each published round's file at `showcase/export/<piece>/round-N/index.html` (out of git, about 0.5–2 MB each). That's also what makes the next point checkable.
- **Make publishing refuse a page whose sheet says "(with uncommitted changes)".** Otherwise the round can't be traced to a commit.

**e. Where the user finds every round.**
Step 8 writes the link in three places: the concept file, the Notion row and `showcase/export/README.md`. Three homes have already drifted:
- The export README still lists the butterfly's and the deck's round 1 as "In review". Their concept files say both were pulled back.
- The README says "Geist Mono isn't installed". It is (`@fontsource-variable/geist-mono`), and Sonar carries it.
- Memory note showcase-artifact-per-component still says "republish from that path", which breaks never-overwrite.

**Recommendation:**
- **One home:** the concept file's `made:` list, written as round, date, link, commit and status.
- **Notion:** the per-piece row mirrors it, with every round listed and the newest marked. That's the place the user browses.
- **The export README:** drop its status column, or keep it as a plain list of links with no status, so it can't contradict the record.
- **A dependency:** the per-piece Notion row and its link to the post are still on Main's to-do list ("Set up Notion so a piece's row links to its post's row"). Until that exists, step 8's "its Notion row" has nowhere to go for a new piece.

**f. Heavy 3D and shader pieces.**
The export is proven on interface pieces, one 2D shader and canvas pieces. The README says plainly that heavy 3D is unproven, and that files loaded by URL from `public/` don't come along (they 404). Under the artifact rules, that's fixable:
- A page published from files may load its own files by relative path.
- `publish_files` allows 32 MiB a file and 64 MiB a call.
- Workers from blob URLs work.
- Fetches to other hosts are blocked silently.

Two consequences the user should know:
- **Large splats or models may be over the size limits.** Last Signal uses CC BY SuperSplat scans, and those can run to tens of MB.
- **Shapes like .ply or .glb may not pass the viewer's sharing review.** If they don't, the artifact can't be shared outside the user's organisation. It still opens for the user.

**Recommendation:** don't put a 3D piece through step 8 until the export collects assets and the "it works" check below exists. Say so in step 8 rather than discovering it there.

**g. Checking the published page actually works.**
- **The probe only times shaders.** It records "no WebGL on the page" and passes a page whose script threw on load, whose canvas is blank, or whose model 404'd.
- **It only watches the first few seconds** (it stops after 6 quiet seconds). WebGL created later, on a click for example, is never probed.

**Recommendations, all mechanical:**
1. **Extend the probe into a "loads and draws" check:** fail on uncaught errors, failed requests or a blank stage. This is a screenshot of the stage after a second or two that isn't one flat colour.
2. **After publishing, confirm the bytes.** `list_files` returns each published file's sha256. Compare it with the local `round-N/index.html`. This proves the user gets exactly what was checked.
3. **Looking at it in the real viewer** can't be automated today: the browser pane isn't signed in to claude.ai, and the artifact emulator skill is cloud-only. Claude in Chrome (the user's own Chrome, signed in) could open it and screenshot it. That uses the user's browser and sign-in, so it's the user's call (see section 3).

**h. The MP4 output.**
- NOTES and DEFINITION say clips are "later, not MVP" ("dont worry about this i told u it was not MVP"). So recording is **not** part of step 8. That's consistent: the artifact is for review, and the MP4 is for X.
- What isn't written down: **when** recording happens. It must be after approval, not before. Approved pieces are locked, so the MP4 can come from the approved round's commit at any time.
- `record.mjs` has recipes only for the older showcase pieces (pill nav … particle toggle, ASCII field). None exist for the toast, terrain, Sonar, butterfly or deck. It records the Next app, not the artifact, by default.
- Step 5 already says to save "how it's filmed" in the piece's folder. That's the right seed for a later recording step.
- **Recommendation:** one line in step 8 or 10: "Recording the MP4 is not part of publishing; it comes after approval, from the approved round's commit (not MVP)."

---

## 2. Practicalities

### Worktree or main folder
What actually happened:
- **The green terrain published its worktree's copy of the export, and nothing was refused.** It confirmed this to Main; I saw its reply in its transcript.
- **The Making session got a refusal from `publish_files`.** Its transcript shows a refusal ending "…to add its folder with /add-dir. publish_files was not called." It looks like a path outside that session's shared folders, though I couldn't see which path.
- The brief now says: publish the main folder's file first, and fall back to a worktree copy. It calls the worktree copy "the route the green terrain used". But **the main-folder route itself has never been tried from a piece thread.** The only proven route is the fallback.
- The four piece threads still carry the older wording ("from the folder you're working in") in what they were given. Their worktree copies of the brief are from before the fix.

**Recommendation:** make the proven route the only route:
1. Build in the main folder, after the fast-forward.
2. Copy the built file into the worktree (`showcase/export/<piece>/round-N/index.html`).
3. Publish that copy, then confirm by sha256.

One route, no "if refused". The copy is byte-identical by construction, and the sha check proves it.

### Rebuilding at step 8 versus what was checked
- Step 5 merges into master at hand-off for steps 6–7. Step 8 says "build from the main folder after the thread merges its changes in". If step 8 rebuilds, the page picks up anything that changed on master in the meantime:
  - `app/globals.css`;
  - a package version;
  - shared code: the terrain's `noise.ts` is used by Sonar, the butterfly and the deck. NOTES' tool list already wants them given their own copies.
- **Recommendation:** publish **the exact file the last gate judged**, kept as `round-N/index.html`. If the thread changed anything after that gate (which step 7's stop rule should make rare), rebuild. Then make the same saved views once and diff them mechanically against the gated build. That isn't a new review. Record it.

### One heavy job at a time
- The rule today is "if one fails because another is running, wait and retry". That's reactive. With "no cap on threads", several exports, captures and frame jobs can overlap.
- The probe is timing-based ("blocked more than 2 s"), so a busy GPU can turn a pass into a **false fail**. The page is then deleted and the thread may go back to build for nothing.
- **Recommendation:**
  - Reuse the lock NOTES already plans for installs: one heavy job at a time, by a lock file.
  - On a probe fail, re-run the probe once alone before treating it as a fail.
  - A slow shader fails again, so this can't let a dangerous page through. Contention only ever slows things.

### The probe
- It's sound for what it was built for (the D3D11 freeze), and it runs automatically. It's conservative: a timeout or "couldn't run" also deletes the page.
- Its gaps: it only watches the first seconds; it passes broken pages (above); it uses a fixed 1280 × 900 window.
- **What step 8 should say on a fail:** the piece goes back to the build step. The thread tells the user one line (as documenting does: "Couldn't publish <piece>: <reason>"). Otherwise the piece just goes quiet.

---

## 3. Hidden decisions and what the user should be told

**Decisions being made without the user (each needs a yes or a stated default):**
1. **Whether "what's still different" goes on the page** (option A or B above). It's the contradiction between step 7 and step 9.
2. **What counts as a round.** This covers pulled-back rounds (the butterfly and the deck go to round 2), the optional work-in-progress link, and post-approval variants.
3. **Who vouches for the description.** Today, nobody. Recommended: the last gate checks it with the short checklist.
4. **Whether to look at the published page in the real viewer** through Claude in Chrome (the user's own browser, signed in). Or the user simply accepts that the first person to see it in the viewer is them.
5. **Shapes copied from the clip are published as data.** The butterfly's wing mask is sampled from the clip's rest frame. The terrain's map is "the clip's own, sampled cell by cell". The rule says "never the reference's own videos or images": these aren't the image, but they are a cell-by-cell copy of it. The artifacts are private, so this matters only if the user shares one. Worth one sentence so it isn't a surprise.
6. **"Never overwrite a reviewed version" or "never republish any piece artifact".** The second is simpler and has no judgement in it.

**Tell the user once (not per piece):**
- **Pieces are built and checked at one size, in desktop Chrome.** Phones, Safari, the iPhone app and the viewer's dark mode have never been checked, and the sheet is white in dark mode. A memory note says the user often works from an iPhone. If they review there, some effects may look different: the toast's lens uses an SVG filter Safari handles poorly. Best place to judge: desktop Brave or Chrome.
- **3D and splat pieces (Last Signal) can't be published by the current step yet.** They need asset collection and a "does it draw" check first.
- **The MP4 for X is not made at publish.** It comes after the user approves. Clips are still "not MVP", so nothing records automatically yet.

---

## 4. Ranked recommendations

1. **Publish exactly what was checked.**
   - Keep the gated build as `showcase/export/<piece>/round-N/index.html`. Publish that file through the proven route: a copy in the worktree, by full path.
   - Confirm with `list_files`' sha256.
   - Refuse any page marked "(with uncommitted changes)".
   - Rebuild only if something changed after the last gate, then do one mechanical diff of the saved views.
2. **Turn the probe into "loads and draws".** Fail on script errors, failed requests or a blank stage, as well as slow shaders. One alone retry on a fail, behind a shared heavy-job lock.
3. **Settle "what's still different".** Ask the user: option (A) (a short section at the bottom of the sheet, from the round's record) or option (B) (the record only). Then fix the wording of step 7 or step 9 to match.
4. **The description is checked before step 8, not at it.**
   - The last gate reads the sheet against the record with the short checklist: no licence reasons, no brand names, a remix's feel named, libraries matching, nothing invented.
   - The round goes into the heading through `--round N`, not into `piece.json`'s title.
   - Fix the deck's licensing sentence and the terrain's title before their next publish.
5. **One home for the links.**
   - The concept file's `made:` list holds round, date, link, commit and status.
   - Notion's per-piece row mirrors every round, with the newest marked. Main has to set up the per-piece rows first.
   - The export README keeps no status. Fix its stale rows (butterfly and deck "In review", Geist Mono) and the stale memory note ("republish from that path").
6. **Define a round and the titles.**
   - Every publish is a new artifact, titled "<Piece> (round N)".
   - Pulled-back rounds count, so the butterfly and the deck are next at round 2.
   - The work-in-progress link is "<Piece> (work in progress)" and isn't a round. Post-approval variants are "<Piece> (variant: <name>)".
   - Existing titles are left alone.
7. **On any fail, one line to the user** ("Couldn't publish <piece>: <reason>"), and the piece goes back to build. Step 7's "it comes to you whatever the result" then holds.
8. **Say what step 8 doesn't do:**
   - no 3D or asset pieces until the export collects files;
   - no MP4 (after approval, not MVP);
   - no viewer check unless the user opts in to Claude in Chrome.
9. **The once-only notes for the user** in section 3.

**Verdict: agree step 8 with recommendations 1–4 built in and 5–8 written down.** As written it's right in spirit. But it would publish pages nobody has confirmed are the checked ones, or that they work. It would publish descriptions nobody has checked. And it leaves the "what's still different" question undecided between steps 7 and 9.
