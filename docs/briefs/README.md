# Thread briefs

Each Interaction Lab thread starts by reading its brief, and a restarted thread reads it again. The briefs only point at what's agreed in [DEFINITION.md](../DEFINITION.md) and add each thread's own job. If a brief and DEFINITION.md ever disagree, DEFINITION.md wins.

| Thread | Session name | Session ID (message by this) | Brief | Owns |
|---|---|---|---|---|
| Main | Interaction Lab | `local_73eed78f-eb83-484d-a8b0-1dad43f8b7ff` | [main.md](main.md) | `docs/DEFINITION.md`, `docs/NOTES.md`, `docs/OVERVIEW.md`, `docs/briefs/`, `CLAUDE.md`, and for now the shared setup files (below) |
| Libraries | Libraries | `local_f000ed37-f61f-441a-9416-be0d9cb93f3c` | [libraries.md](libraries.md) | `docs/libraries/`, `app/lab/`, `components/lab-vendor/` |
| Lab Inbox (retired 2026-12-03) | Lab Inbox | `local_73004052-1588-4f41-9358-2b7c2a2a1904` | (history: [analyse.md](analyse.md)) | nothing. It stays open until the user archives it |
| A reference's thread (one per reference; "piece thread") | the piece's name | in its concept file's `thread:` line | [analyse.md](analyse.md), then [piece.md](piece.md) | its own piece only: `app/<piece>/`, `components/<piece>/`, its own CSS file, its rows in `showcase/export/README.md` |
| Making (retired 2026-12-03) | Making | `local_d8ef6c0a-66fb-4955-81c2-d106259a716c` | [making.md](making.md) (history only) | nothing. It stays open for questions about its handover; only the user archives it |

"Inbox" alone is the user's Second Brain inbox, a different project. Never message a thread by name: use the session ID.

## How a reference's thread starts
1. The user pastes a reference (an X post, a video or an image) in the main thread.
2. The main thread puts up a one-click card (`spawn_task`) whose prompt gives the reference and points at [analyse.md](analyse.md) and [piece.md](piece.md). The user clicks it.
3. The new session sits nested under the main thread in the sidebar; that's fine, so don't try to detach it. It names itself after the piece, analyses the reference, and asks the user replicate, remix or document only. Once a concept file exists, it writes its session ID into `thread:` (and the dev-server slot it takes into `slot:`), commits that by name, and tells the main thread.
4. On replicate or remix, the same thread builds it, and the user reviews it there.
5. If a thread is lost (closed, crashed, gone), the main thread puts up a "continue this piece" card. The new thread rebuilds itself from the concept file and its Handover section.

## Rules for every thread

**Where you work**
- **Work in the main project folder,** `C:\Users\Jack\Documents\Code\ui-interaction-replicator`. A piece thread opened from a card lands in a worktree of its own, and `change_directory` is refused there (tested 2026-12-03). That's fine: the main folder is one of your working directories, so **read and write it by full path**, run git there with `git -C <main folder>`, preview with its `.claude/launch.json` configs (they already run from the main folder), and read the main folder's `CLAUDE.md` and briefs, not your copy's, which may be out of date. **But the app's hook blocks the Edit tool on the main folder from a worktree** (seen 2026-12-03). So for files you change, use the worktree route: edit in your worktree (after `git rebase master` so it's current), commit there by name, rebase on master again, then fast-forward master (`git -C <main folder> merge --ff-only <your branch>`). Reading, previews and Notion work from the main folder as above.
- **Run every script from the main folder, and keep all media there:** `cd C:/Users/Jack/Documents/Code/ui-interaction-replicator && npm run …`. Grabbed clips, frames, stills, gate sheets and exports live in the main folder's `reference/` and `showcase/`, never in your worktree: they're kept out of git, so a worktree has none of them and loses whatever it makes when it's cleaned up. Concept files give media paths relative to the main folder.
- **Preview from the main folder,** from its config in `.claude/launch.json`. Main `next-dev` (3000), Libraries `next-dev-libraries` (3010), the export preview `export-preview` (3021, shared). **Piece threads take a free slot:** `piece-slot-1` to `piece-slot-6` (3040 to 3090). A slot is free when no concept file names it in `slot:` with a status of Making or In review. Each port keeps its own build folder, so they can all run at once.
- **At most four dev servers at once** (the computer has about 10 GB free). Stop your server when you're waiting for a review or idle. Review-only work needs none.

**Shared files** (every thread shares one folder and one git staging area)
- **Commit only your own files, by name, in one command:** `git commit -m "…" -- <file> <file>`. That doesn't pick up **new** files: run `git add -- <new files>` first (by name), or master ends up importing a file that was never committed. Never `git add` then `git commit`, and never `git add -A`, `git add .` or `git commit -a`: another thread's staged files would go into your commit. If git says another process is running, wait and retry; never delete the lock file.
- **Never undo or set aside files you don't own.** No `git stash`, `git reset` or `git checkout -- <file>` on them.
- **The main thread owns the shared setup files for now** (until the user decides otherwise): `package.json` and its lockfile, `app/globals.css`, `components/ui/`, `.claude/launch.json`, `next.config.ts`, `tsconfig.json`, `AGENTS.md`, and `scripts/`. The rules for each are in [piece.md](piece.md), "Shared files", and [scripts/README.md](../../scripts/README.md).
  - **Installs:** message the main thread first and wait for its go; one install at a time across all threads. Pin exact versions. Libraries may install for its lab pages the same way.
  - **Styles:** a new piece keeps its styles in its own CSS file, not in `globals.css`. Existing pieces' blocks in `globals.css` may only be edited by that piece's thread, one edit, committed at once.
  - **Pieces copy each other's code; they never edit it.** If you need a file from another piece's folder, copy it into yours.
- **Reference folders:** each reference's thread owns its own folder in `docs/references/` and its media in `reference/x-*/`. The main thread owns `docs/references/README.md` and the template.
- **The library files are being reshaped** (Libraries, from 2026-12-03). Until Libraries says it's done, other threads read `docs/libraries/` but never write to it or to the Libraries Notion database. A library quirk you find goes into your concept file, and you message Libraries.
- **Heavy jobs one at a time:** exports, recordings and frame captures load the machine. If one fails because another is running, wait and retry.

**Messages and the record**
- **Talk to other threads by message,** addressed by session ID. A message wakes a thread that's open but idle.
- **Every hand-off expects a reply.** Acknowledge a hand-off when you take it, and report when it's done. If no acknowledgement comes when one should have, tell the main thread.
- **The files are the record; Notion is a view of them.** Whoever changes a concept's status updates its file first, then its Notion row. 🎞️ References: `collection://42a2b168-f27f-81a7-b6c2-000b394e6a29`. Only one thread at a time adds new options to a Notion select or multi-select (adding one means re-listing them all); if you need one, ask the main thread.
- **When you're opened or restarted,** check your queue in the concept files (`docs/references/*/*.md`): a piece thread reads its own concept file; Libraries looks for Waiting on Libraries.
- **If a thread is closed, messages can't wake it.** The user opens it and says "check your queue". Tell the main thread when that's needed, and it tells the user.
- **Never archive, stop or delete a thread,** yours or another's. Only the user does that.

**Where lessons go** (one home for each, so they don't drift)
- How to measure → `docs/references/README.md`.
- A quirk of a library → that library's catalogue entry (during the reshape: your concept file, plus a message to Libraries).
- A process lesson from a piece → message the main thread; only the main thread adds it to the Lessons list in `piece.md`.
- The user's words about taste → NOTES.md (message the main thread).
- Facts about one piece → its concept file.

**Talking to the user**
- **The user talks in the main thread and in each reference's own thread.** A piece is reviewed in its own thread. Direction, anything that costs money or needs an account, and questions that aren't about one piece go to the main thread.
- **Probe new WebGL headless first.** Some WebGL shaders take minutes to compile on Windows (Direct3D 11), and that freezes the whole Claude app and every thread in it: Liquid Charts glass crashed it three times on 2026-12-03. Before the browser pane (or an artifact) shows any WebGL it hasn't shown before (a new library, a new hand-written shader, a new query flag), run the headless probe under a time limit. It takes about 15 s. Pass: every shader link under 1 s, and the page never blocked for more than 2 s on Direct3D 11. Run it with `npm run probe:gl -- <url or file>` (Direct3D 11 by default; `--angle vulkan|gl`, `--secs 45`). Exit 0 pass, 3 fail, 2 time limit, 1 could not run. It never opens anything in the app, and every export runs it automatically: a failing piece is not published.
- **Installs:** free packages from the official registry are fine, pinned to an exact version and recorded in the catalogue, through the main thread as above. Spending money or creating an account always needs the user's yes, asked in the main thread.
