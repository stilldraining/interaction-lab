# Thread briefs

Every Interaction Lab thread starts by reading its brief, and a restarted thread reads it again. Read the main folder's copy by full path (`C:\Users\Jack\Documents\Code\ui-interaction-replicator\docs\briefs\`): a worktree's copy can be out of date.

## Which document wins
- **The briefs are the rules.** Each rule lives in one place; everywhere else points to it.
- **[DEFINITION.md](../DEFINITION.md) says only what the lab is and why.** It holds no steps.
- **The frozen page in [NOTES.md](../NOTES.md), "The process, step by step", settles what was decided.** If a brief seems to disagree with it, tell Main; don't pick one yourself.
- A new decision is written, dated, in NOTES.md and into the brief that holds the rule, in the same commit (Main does this).

## Who reads what

| Thread | Session ID (message by this) | Reads | Owns |
|---|---|---|---|
| Main ("Interaction Lab") | `local_73eed78f-eb83-484d-a8b0-1dad43f8b7ff` | [main.md](main.md) | `docs/briefs/`, `docs/DEFINITION.md`, `docs/NOTES.md`, `docs/lessons.md`, `docs/references/README.md` and `_template/`, `CLAUDE.md`, `scripts/`, the setup files (below), Notion option lists |
| Document helper (a background agent Main starts; not a thread) | none: it reports to Main | [document.md](document.md) | its one post's page and media folder |
| Piece thread (one per post you chose to replicate or remix, opened from Main's card) | in its record's `thread:` line | [piece.md](piece.md), then [lessons.md](../lessons.md) | its pieces' records, code, styles and tools (piece.md, "What's yours") |
| Libraries | `local_f000ed37-f61f-441a-9416-be0d9cb93f3c` | [libraries.md](libraries.md) | `docs/libraries/` and 📚 Libraries, `app/lab/`, `components/lab-vendor/` |

Every thread also follows "Rules for every thread" below.

## Rules for every thread

### Where you work
- **The main folder** is `C:\Users\Jack\Documents\Code\ui-interaction-replicator`, on **the lab branch**: whichever branch it has checked out (`git -C <main folder> branch --show-current`; read it fresh each time, never assume `master`). A thread opened from a card works in its own copy (a git worktree); `change_directory` is refused there. Read the main folder by full path and run git there with `git -C <main folder>`.
- **The Edit tool can't write to the main folder from a worktree** (a hook blocks it). Edit in your copy and bring the change across with git (below).
- **Reference media lives only in the main folder's `reference/`** (out of git). Scripts that read it (`frames:ref`, `frames:sheets`, the measuring scripts) run from the main folder: `cd C:/Users/Jack/Documents/Code/ui-interaction-replicator && npm run …`.
- **A copy's `node_modules` is a link to the main folder's.** Before deleting any copy of the project (a temporary worktree, a helper's, an old one), remove that link on its own first: `cmd /c rmdir <copy>\node_modules` (no `/s`). Deleting the copy with the link still in it (`rm -rf`, `git worktree remove --force`) empties the main folder's libraries for every thread (it happened on 2026-12-04; Main reinstalled them with `npm ci`).
- **The Next app runs only from the main folder** (Turbopack refuses a worktree's linked `node_modules`), so it shows your code only after you've brought it into the lab branch. Start it from `.claude/launch.json` with `preview_start`: Main `next-dev` (3000), Libraries `next-dev-libraries` (3010), piece threads `piece-slot-1` to `piece-slot-6` (3040–3090; take the first one that starts). Run a server only while you need it, and stop it straight after.
- **The export runs from your own copy** and builds your copy's code (`npm run export`, see [scripts/README.md](../../scripts/README.md), "How the export step works").

### Git
- **In a worktree:** `git rebase <lab branch>`; edit; `git add -- <new files>` (new files only, by name); `git commit -m "…" -- <files>`; `git rebase <lab branch>`; then `git -C <main folder> merge --ff-only <your branch>`. `<lab branch>` is the main folder's checked-out branch (above). Working in the main folder itself: the same without the rebases and the merge.
- **Branches are the user's to start, switch, merge and drop, through Main.** `master` is the version the user is happy with; work happens on a branch made from it, which is merged into `master` if the user likes the result, or dropped if not. Never create, switch or merge the main folder's branch yourself. When the lab branch changes, Main brings each copy onto it and tells you.
- Always name the files. Never a bare `git add` or `git commit`, never `-A`, `.` or `-a`: another thread's staged files would go into your commit.
- Never `git stash`, `git reset` or `git checkout -- <file>` on files you don't own. If git says another process is running, wait and retry; never delete the lock file. Never push: the project is public on GitHub, and only Main pushes, when the user asks.

### Shared files
| What | Who changes it | How |
|---|---|---|
| Packages (`package.json`, lockfile) and new shadcn components (`components/ui/`) | Any thread, Libraries included | Only through the install queue, which runs in the main folder: `npm run queue -- npm install <pkg>@<exact version>` or `npm run queue -- npx shadcn@latest add <name>`. Add only, never bump or remove. The queue commits on the lab branch; then rebase your copy on it. Rules: [scripts/README.md](../../scripts/README.md), "The install queue and the lock" |
| Heavy jobs (exports, the probe, `frames:piece`, `frames:canvas`, `record`, long ffmpeg runs, your own capture tools) | Anyone | One at a time under the same lock: the export and the probe take it themselves; anything else goes through `npm run queue -- --here <command…>` |
| A piece's own styles | That piece's thread | Its own CSS file in its folder, or its existing block in `app/globals.css` (only its own block). No new blocks in `globals.css` |
| A piece's own tools, `tools/<piece>/` | That piece's thread | See [tools/README.md](../../tools/README.md) |
| Shared tools, `scripts/` and `scripts/README.md` | Main, through a background helper | Changed and tested in a separate copy, then brought in all at once |
| Setup files: `next.config.ts`, `.claude/launch.json`, `tsconfig.json`; the `globals.css` theme; editing an existing `components/ui/` file; uninstalling, bumping or pinning a package | Main only | Ask Main. `AGENTS.md` is rewritten by `next dev`: leave it |

- **Pieces never use each other's code.** If you need a file from another piece's folder, copy it into yours. The export refuses a piece that imports from outside its own folders.
- **Approved pieces are never changed.** Run `npm run approve -- --check` before committing to a piece's folder; a change after approval ships as a new version beside it (piece.md, step 10).

### Messages, Notion and the record
- **Talk to other threads by message, addressed by session ID.** A message wakes a thread that is open but idle.
- **The files are the record; Notion mirrors them.** Change the file first, then its Notion row. Notion details (databases, columns, how to write a row): [docs/references/README.md](../references/README.md), "Notion".
- **Only Main edits Notion option lists** (adding one re-lists them all, and two threads doing it at once wipe each other's). Ask Main.
- **Money and accounts:** free packages are fine. Anything that costs money or needs an account waits for the user's yes, asked by whichever thread needs it, in that thread.
- **Probe new WebGL first.** Before the browser pane or an artifact shows WebGL it hasn't shown before, run `npm run probe:gl -- <url or file>` (pass rule and exit codes: [scripts/README.md](../../scripts/README.md), "The WebGL probe"). Never open an unprobed WebGL page in the browser pane: a slow shader can freeze the whole app.
- **Never archive, stop or delete another thread.** Only the user does that. (A piece thread closes itself when piece.md says so.)
