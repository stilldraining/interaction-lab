# tools/

Each piece thread's own saved tools: `tools/<piece>/`, named like the piece's folder in `components/` (e.g. `tools/green-dot-terrain/`).

- **What goes here:** the scripts a thread writes for its own piece (a measuring script, a capture recipe, a one-off comparison) and short notes on how to run them. Not temporary folders: anything the thread would want again, or that the reviewer or the final recording reuses, is saved here and committed with the piece.
- **What doesn't:** outputs. Frames, captures, sheets and videos stay out of git (the media folder in `reference/`, or the piece's own capture folder); third-party reference media never goes in git.
- **In git:** `.gitignore` doesn't hide `tools/`'s scripts and notes, but it does ignore images and videos there (png, jpg, jpeg, gif, webp, mp4, mov, webm, mkv), so reference media can't be committed from a tools folder. Run a tool from the project folder: `node tools/<piece>/<script>.mjs …`.
- **Shared tools live in `scripts/`** (see `scripts/README.md`). A piece's tool becomes shared once a second piece needs it: the thread tells Main, and Main's helper moves it to `scripts/`, tests it in a separate copy and adds an npm command. A bug in a shared tool also goes to Main; threads don't edit `scripts/`.
- **A thread edits only its own folder here,** as with its piece's folder in `components/`.
- **`video.json`: how the round's video is filmed** (`npm run record -- <piece> --round <N>`, see `scripts/README.md`, "Videos of approved pieces"). Optional; every field is optional:

  | Field | What it holds | Default |
  |---|---|---|
  | `viewport` | `"WxH"` in CSS px | `"1280x900"` |
  | `scale` | Device pixel ratio: the video is the frame's size × this | `2` |
  | `selector` | The element to frame, cut to the viewport. Pick a viewport that puts it on whole pixels (the tool warns otherwise) | `"#piece"` (the exported page's stage) |
  | `crop` | Instead of `selector`: `"w:h:x:y"` in CSS px | none |
  | `duration` | Seconds. The least length: steps that run longer make it longer | `8` |
  | `steps` | Input, in order, filmed as it happens (CSS px). The piece-frames kinds: `{"at": [x, y]}`, `{"move": "selector"}` (to its centre; either takes `"ms"` to glide there), `{"down": true}`, `{"up": true}`, `{"click": "selector"}` (a real press at its centre, held `"press"` ms, default 90, then released), `{"wait": ms}` (filmed, unlike piece-frames), `{"capture": n}` (n frames) | none |
  | `fps`, `crf`, `colorScheme` | Rarely needed | `60`, `19`, `"dark"` |
  | `about` | A line on why it's framed this way (ignored by the tool) | |

  Examples: `tools/green-dot-terrain/video.json` (a poster: the canvas alone, one 6 s loop) and `tools/particle-toggle/video.json` (four clicks with rests). The output, `showcase/videos/<piece>-round-<N>.mp4`, is in git; videos are still never kept in `tools/`.
- **Heavy tools** (anything that runs Chromium or ffmpeg at length) run one at a time through the lab's lock: `npm run queue -- --here node tools/<piece>/<script>.mjs …`.
