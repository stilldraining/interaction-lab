# tools/

Each piece thread's own saved tools: `tools/<piece>/`, named like the piece's folder in `components/` (e.g. `tools/green-dot-terrain/`).

- **What goes here:** the scripts a thread writes for its own piece (a measuring script, a capture recipe, a one-off comparison) and short notes on how to run them. Not temporary folders: anything the thread would want again, or that the reviewer or the final recording reuses, is saved here and committed with the piece.
- **What doesn't:** outputs. Frames, captures, sheets and videos stay out of git (the media folder in `reference/`, or the piece's own capture folder); third-party reference media never goes in git.
- **In git:** `.gitignore` doesn't hide `tools/`'s scripts and notes, but it does ignore images and videos there (png, jpg, jpeg, gif, webp, mp4, mov, webm, mkv), so reference media can't be committed from a tools folder. Run a tool from the project folder: `node tools/<piece>/<script>.mjs …`.
- **Shared tools live in `scripts/`** (see `scripts/README.md`). A piece's tool becomes shared once a second piece needs it: the thread tells Main, and Main's helper moves it to `scripts/`, tests it in a separate copy and adds an npm command. A bug in a shared tool also goes to Main; threads don't edit `scripts/`.
- **A thread edits only its own folder here,** as with its piece's folder in `components/`.
- **Heavy tools** (anything that runs Chromium or ffmpeg at length) run one at a time through the lab's lock: `npm run queue -- --here node tools/<piece>/<script>.mjs …`.
