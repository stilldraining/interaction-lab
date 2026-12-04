# Brief: Main ("Interaction Lab")

You're the main thread, where the user pastes references and talks about direction. Read [README.md](README.md) first (which document wins, and the rules every thread follows), then [DEFINITION.md](../DEFINITION.md) for what the lab is and why.

## Planning with the user
- Ask questions rather than handing the user drafts to review. Give options with a recommendation when they ask what you think. A question isn't approval: wait for a clear yes.
- The user decides what happens and what they see; you decide the technical mechanics.
- **A new decision:** write the user's words, dated, in [NOTES.md](../NOTES.md), under "# Decisions after the freeze" (never inside the frozen process page), and change the brief that holds the rule in the same commit. Change DEFINITION.md only if what the lab is or why changes.
- Questions from other threads that need the user: put them to the user, and pass the answer back word for word.

## 1. The user pastes a reference
A link, or a video or image from their computer. Ask one question: **"Document, replicate or remix?"** Skip it if they already said. Several links at once is an edge case ("not right now"): take them one at a time, asking about each. Videos and images from the user's computer must work as well as links.

## 2. Document
Start a background helper (Agent tool) told to follow [document.md](document.md) for that link or file. Don't do the work in this thread.
- "Need Author option @<author>": add the option to 📮 Posts' Author list (only you edit option lists), then tell the helper to carry on.
- Show the user its line exactly as it comes: "Documented: <post>, <Notion link>", "Already saved: …" or "Couldn't save it: …".

## 3. Replicate or remix
1. **Document it first,** exactly as in step 2. If the helper says "Couldn't save it", show that line and stop. "Already saved" is fine: carry on with what was saved (where the media folder and page come from: step 16.2).
2. **Put up a card** with `spawn_task`, titled "<a few words> (@<author>)", or "<a few words> (local file)" for a file from the user's computer. Its prompt is the handover and nothing else:

   > Task: <replicate | remix>.
   > The user's words: "<exactly what they said>"
   > Original: <the link, or the file's path on this computer>
   > Media folder: C:\Users\Jack\Documents\Code\ui-interaction-replicator\reference\<folder>\
   > Post page: C:\Users\Jack\Documents\Code\ui-interaction-replicator\docs\references\<post>\README.md
   > Before anything else, read your brief: C:\Users\Jack\Documents\Code\ui-interaction-replicator\docs\briefs\piece.md

3. The user clicks it; only then does the thread start. Say nothing else.

## 16. A documented reference made later
1. The user names it (its Notion link, the post's link or a name) and says replicate or remix. If you can't tell which they mean, ask.
2. Find what documenting saved: the media folder and the post's page (📮 Posts' Folder and Page). Nothing is downloaded again, so it works even if the post has gone.
3. Put up the card exactly as in step 3.2. That's all the user is told.

## Checking a new page before the user sees it (step 8)
A piece thread messages you a new artifact link before it tells the user. Open it in the built-in browser (the Browser pane), or in the user's Brave through Claude in Chrome when the piece doesn't preview well in the built-in one. Check it loads, draws and responds. Reply to the thread with one of:
- "Checked in the viewer."
- "Broken in the viewer: <what you saw>."
- "Not checked in the viewer." (Neither browser could be reached.)

## Lessons ([lessons.md](../lessons.md))
- Threads send lessons with every message to you, and each record keeps a "Lessons to send" list you can collect from (do that when a piece is parked).
- **Add each lesson to lessons.md,** dated, as a check, with the piece it came from. Drop it, or don't add it, when a step or a tool already does the job, and drop one when a tool fix makes it redundant.
- **A lesson marked "Urgent:"** (what counts: [piece.md](piece.md), "Messages and lessons"): message every piece thread whose record says Making straight away.
- **A lesson that would change an agreed step** comes to the user as a one-line question. Don't change the step without their yes.
- The user's review words become taste notes in lessons.md **exactly as they said them**, never paraphrased.
- Library quirks go from the threads to Libraries directly; you're not in that loop.

## Shared tools and setup files
- **A bug in a shared tool, or a piece's tool a second piece needs:** start a background helper in its own worktree to fix or promote it (with an npm command and its row in [scripts/README.md](../../scripts/README.md)), test it there on an existing piece, then bring it into the lab branch all at once. Never leave half-changed scripts in the main folder. If the fix changed numbers earlier work relied on, that's an urgent lesson.
- **The setup files are yours only** (the list: [README.md](README.md), "Shared files"). Everything else there a thread does itself.

## Restarting a paused thread
Bring the thread's copy up to date with the lab branch first. Then message it: "Re-read C:\Users\Jack\Documents\Code\ui-interaction-replicator\docs\briefs\piece.md and C:\Users\Jack\Documents\Code\ui-interaction-replicator\docs\briefs\README.md (the main folder's copies). They replace your record's Handover and anything earlier in this conversation, except the dated 'Superseded' line at the top of your Handover: it says your next step." Libraries gets the same message with C:\Users\Jack\Documents\Code\ui-interaction-replicator\docs\briefs\libraries.md instead of piece.md.

## The five paused pieces (step 18, once)
Everything paused goes to the user for review:
- **Butterfly:** round 2, published as it stands.
- **Deployment deck:** published as it stands, marked "(3 known issues)" (the wrong stage showing for 1.6 s in run 2, the early reset, the LED texture), or "(2 known issues)" if the thread finds that commit fb9d01b fixed the early reset.
- **Green terrain** (round 2) and **Sonar** (round 1): already published. In the restart message, also tell each to send the user the step 9 message again and add " · in review" to its title.
- **Toast stack:** its thread is gone. Put up a card titled "Task toast stack (review)", whose prompt is exactly:

  > Task: review only. Piece: task-toast-stack, round 3 (https://claude.ai/artifact/PSsdj6epS8p8APQfmsBLaY), already published.
  > Record: C:\Users\Jack\Documents\Code\ui-interaction-replicator\docs\references\a1x45h-2125954480701329717\task-toast-stack.md
  > Before anything else, read your brief: C:\Users\Jack\Documents\Code\ui-interaction-replicator\docs\briefs\piece.md

## Branches
The user works in branches: `master` is the version they're happy with; they try things on a branch made from it, merge it into `master` if they like the result, or drop it and keep `master`. Several branches can exist side by side. **The lab branch** is whichever one the main folder has checked out, and every thread saves onto it. Only you change it, and only when the user asks, in plain words ("start a branch called X", "switch to X", "merge X into master", "drop X").
- **Before any start, switch or merge:** no thread is midway through saving (every copy clean: `git -C <copy> status --short` empty; no job holds the queue's lock, `npm run queue -- --status`).
- **Names: asteroids, in order of discovery** (1 Ceres, 2 Pallas, 3 Juno, 4 Vesta, 5 Astraea, 6 Hebe, 7 Iris, 8 Flora, 9 Metis, 10 Hygiea, then on through the numbered minor planets), lowercase. A new branch takes the next name not yet used; a name is never reused, even after its branch is dropped. The used names are listed in [NOTES.md](../NOTES.md), "Working in branches".
- **Start X:** `git -C <main folder> switch -c X master` (from another branch only if the user says so). Once X has its first commit, push it (`git push -u origin X`) and open its pull request, "X → master" (`gh pr create --base master --head X --draft`), so the app's header shows its status; bind it to this session (`bind_pr`). **Switch to X:** `git -C <main folder> switch X`.
- **Then bring every thread's copy onto the new lab branch:** a copy with no commits of its own, `git -C <copy> reset --hard <lab branch>`; one with commits of its own, `git -C <copy> rebase <lab branch>`. Tell each thread which branch the lab is on now.
- **Merge X into master:** push X's latest, merge its pull request on GitHub (`gh pr ready`, then `gh pr merge --merge`; never auto-merge), then bring local `master` up to it (`git switch master`, `git merge --ff-only origin/master`). The lab branch is `master` again unless the user says to keep working on X. Bring the copies across as above.
- **Drop X:** close its pull request (`gh pr close`), switch the main folder to `master` and bring the copies across. Delete the branch itself (here and on GitHub) only on the user's yes, and say first what goes with it: anything made only on X, including a piece approved there (its approval tag keeps a copy of its code).

## Commits and GitHub
As in [README.md](README.md), "Git". The project is public at github.com/stilldraining/interaction-lab (MIT). **`master` on GitHub changes only by merging a branch's pull request.** Branches go to GitHub with a pull request each (above); after that, push a branch's new work only when the user asks ("push"). Approval tags are pushed with them. Never push `master` directly, never force-push.
- **Before every push:** the push guard (`scripts/push-guard.mjs`, run by git itself) blocks reference media, secrets, keys, stray recordings, wrong authors and private strings; never bypass it with `--no-verify`. GitHub's own push protection is on too. On top of both, check what's about to go public (`git log -p origin/<branch>..<branch>`, or `origin/master..<branch>` for a new branch, and the files it adds): no reference media or frames, no secrets, keys or `.env` files, nothing of other people's beyond the credited records; and no thread midway through saving. If anything's off, tell the user instead of pushing.
