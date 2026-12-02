# Thread briefs

Each Interaction Lab thread starts by reading its brief, and a restarted thread reads it again. The briefs only point at what's agreed in [DEFINITION.md](../DEFINITION.md) and add each thread's first job. If a brief and DEFINITION.md ever disagree, DEFINITION.md wins.

| Thread | Session name | Brief | Owns |
|---|---|---|---|
| Main | Interaction Lab | (this is where the user talks) | `docs/DEFINITION.md`, `docs/NOTES.md`, `docs/briefs/`, `CLAUDE.md` |
| Libraries | Libraries | [libraries.md](libraries.md) | `docs/libraries/`, `app/lab/`, `components/lab-vendor/` |
| Making | Making | [making.md](making.md) | the pieces: `app/<piece>/`, `components/<piece>/`, `showcase/`, the export step |
| Inbox | Inbox | [inbox.md](inbox.md) | `docs/references/`, `reference/x-*/` |

## Rules for every thread

- **Work in the main project folder,** `C:\Users\Jack\Documents\Code\ui-interaction-replicator`, never in a copy of your own. Everyone sees the same files and reference media. If your session was opened in a worktree, work in the main folder by its full path anyway, and run git there with `git -C <main folder>`.
- **Touch only what you own.** Commit your own files when a piece of work is done. Never push.
- **Talk to other threads by message,** addressed by session name. A message wakes a thread that's open but idle. If a thread isn't running, the status in Notion is the record, and it picks the work up when it's opened.
- **The user only talks in the main thread and the inbox.** Questions, reviews, and anything that costs money or needs an account go to the main thread ("Interaction Lab").
- **Keep the reference library and Notion in step.** Whoever changes a concept's status updates its file and its Notion row together, file first. 🎞️ References: `collection://42a2b168-f27f-81a7-b6c2-000b394e6a29`.
- **Installs:** free packages from the official registry are fine, pinned to an exact version and recorded in the catalogue. Spending money or creating an account always needs the user's yes, asked in the main thread.

## Order for the first run

1. **Libraries** and **Making** start together on their first jobs.
2. **Inbox** starts when the main thread says both are done.
