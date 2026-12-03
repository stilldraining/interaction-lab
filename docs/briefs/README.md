# Thread briefs

Each Interaction Lab thread starts by reading its brief, and a restarted thread reads it again. The briefs only point at what's agreed in [DEFINITION.md](../DEFINITION.md) and add each thread's own job. If a brief and DEFINITION.md ever disagree, DEFINITION.md wins.

| Thread | Session name | Session ID (message by this) | Brief | Owns |
|---|---|---|---|---|
| Main | Interaction Lab | `local_73eed78f-eb83-484d-a8b0-1dad43f8b7ff` | [main.md](main.md) | `docs/DEFINITION.md`, `docs/NOTES.md`, `docs/briefs/`, `CLAUDE.md` |
| Libraries | Libraries | `local_f000ed37-f61f-441a-9416-be0d9cb93f3c` | [libraries.md](libraries.md) | `docs/libraries/`, `app/lab/`, `components/lab-vendor/` |
| Making | Making | `local_d8ef6c0a-66fb-4955-81c2-d106259a716c` | [making.md](making.md) | the pieces (`app/<piece>/`, `components/<piece>/`), `showcase/`, the export step, and the shared setup files (below) |
| Lab Inbox | Lab Inbox | `local_73004052-1588-4f41-9358-2b7c2a2a1904` | [inbox.md](inbox.md) | `docs/references/`, `reference/x-*/` |

"Inbox" alone is the user's Second Brain inbox, a different project. Never message a thread by name: use the session ID in this table.

## Rules for every thread

**Where you work**
- **Work in the main project folder,** `C:\Users\Jack\Documents\Code\ui-interaction-replicator`, never in a copy of your own. Everyone sees the same files and reference media. If your session was opened in a worktree, work in the main folder by its full path anyway, run git there with `git -C <main folder>`, and read the main folder's `CLAUDE.md`, not your copy's.
- **Preview from the main folder,** never from a worktree copy. One dev server per thread, on its own port, each started from its own config in `.claude/launch.json`: `next-dev` (Main, 3000), `next-dev-libraries` (3010), `next-dev-making` (3020), `export-preview` (3021), `next-dev-inbox` (3030). Each port keeps its own build folder, so they can all run at once.

**Shared files** (three threads share one folder and one git staging area)
- **Commit only your own files, by name.** Never `git add -A`, `git add .` or `git commit -a`.
- **Never undo or set aside files you don't own.** No `git stash`, `git reset` or `git checkout -- <file>` on them.
- **Making owns the shared setup files:** `package.json` and its lockfile, `app/globals.css`, `components/ui/`, `.claude/launch.json`, `next.config.ts`, `tsconfig.json`, `AGENTS.md`.
  - Libraries may add packages to `package.json` and the lockfile when it installs (pinned), and tells Making afterwards.
  - Any other change to a shared setup file goes through Making. That includes styles in `globals.css`, because the export step builds `globals.css` into every published piece.
  - A library's styles stay scoped to its own lab page.
- **Concept files have two shared parts.** The Lab Inbox owns `docs/references/`, but each concept's **status** and its **"What we made from it"** section are written by whichever thread is moving it on (Making, or Main on the user's word).

**Messages and the record**
- **Talk to other threads by message,** addressed by session ID. A message wakes a thread that's open but idle.
- **Every hand-off expects a reply.** Acknowledge a hand-off when you take it, and report when it's done. If no acknowledgement comes when one should have, tell the main thread.
- **The files are the record; Notion is a view of them.** Whoever changes a concept's status updates its file first, then its Notion row. 🎞️ References: `collection://42a2b168-f27f-81a7-b6c2-000b394e6a29`.
- **When you're opened or restarted,** check your queue in the concept files (`docs/references/*/*.md`) for the statuses that are yours: To replicate, To remix and Making for Making; Waiting on Libraries for Libraries.
- **If a thread is closed, messages can't wake it.** The user opens it and says "check your queue". Tell the main thread when that's needed, and it tells the user.

**Where lessons go** (one home for each, so they don't drift)
- How to measure → `docs/references/README.md`.
- A quirk of a library → that library's catalogue entry.
- A process lesson for Making → the Lessons list in `making.md`.
- The user's words about taste → NOTES.md.
- Facts about one piece → its concept file.

**Talking to the user**
- **The user talks in the main thread and the Lab Inbox.** Questions, reviews, and anything that costs money or needs an account go to the main thread.
- **Making is the exception.** When the user wants quick back-and-forth to tune a piece, they may talk to Making directly. Making writes their words, verbatim, into the concept's "What we made from it".
- **Probe new WebGL headless first.** Some WebGL shaders take minutes to compile on Windows (Direct3D 11), and that freezes the whole Claude app: Liquid Charts glass crashed it three times on 2026-12-03, confirmed by the evaluator. Before the browser pane (or an artifact) shows any WebGL it hasn't shown before (a new library, a new hand-written shader, a new query flag), run the headless probe under a time limit. It takes about 15 s. Pass: every shader link under 1 s, and the page never blocked for more than 2 s on Direct3D 11. Run it with `npm run probe:gl -- <url or file>` (Direct3D 11 by default; `--angle vulkan|gl`, `--secs 45`). Exit 0 pass, 3 fail, 2 time limit, 1 could not run. It never opens anything in the app, and every export runs it automatically: a failing piece is not published.
- **Installs:** free packages from the official registry are fine, pinned to an exact version and recorded in the catalogue. Spending money or creating an account always needs the user's yes, asked in the main thread.

## Order for the first run

1. Libraries and Making have finished their first jobs (2026-12-02).
2. **The Lab Inbox starts now.** Its first reference is the kaolti toggle, as a known-answer test of the format. Then come the user's five.
