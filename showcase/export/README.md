# The export step

Every piece's artifact is produced from the project's own code by this step, never re-made by hand (DEFINITION.md, "You play with a finished piece").

## Run it

```
node scripts/export-piece.mjs <piece>
```

It reads `components/<piece>/piece.json` (the sheet's words) and writes `showcase/export/<piece>/index.html`: one self-contained page with the live piece on its stage and a short, plain sheet underneath. The page is rebuilt from the code every time, so it isn't committed.

What it does:
1. **Bundles the piece's route** (`app/<piece>/page.tsx`, or `entry` in piece.json) with esbuild, in production mode, mounted the way `app/layout.tsx` mounts it.
2. **Compiles `app/globals.css`** with the project's Tailwind, scanning only the files the bundle actually uses, so the piece gets exactly its own classes and theme values.
3. **Inlines fonts** the page can actually use (Latin subset only) and drops the rest.
4. **Writes the sheet:** what it is and how it's built (from piece.json), the libraries and versions (read from the bundle, not typed by hand), the reference post, and the commit and files it was built from.

To check a page before publishing, start the `export-preview` server from `.claude/launch.json` and open `http://localhost:3021/<piece>/`.

**Publishing** is done by Claude with the artifact tools (publish from the file), not by the script. A new piece gets a new artifact. An approved piece's artifact is never replaced: a later version ships as a new artifact beside it.

## piece.json

| Field | What it holds |
|---|---|
| `title` | The page title and the sheet's heading |
| `kind` | Replica or Remix |
| `entry` | Optional. The route to bundle, if it isn't `app/<piece>/page.tsx` |
| `what` | What it is, one or more short paragraphs |
| `how` | How it's built, one or more short paragraphs. `backticks` become code |
| `libraryNotes` | Optional. A few words per library on what it does in the piece |
| `reference` | `url` and `author` of the post |

## Artifacts

| Piece | Artifact | Made by |
|---|---|---|
| Particle toggle | https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR | by hand (approved, keep) |
| Particle toggle (export) | https://claude.ai/artifact/Unc7822CWgFuA9zZhNtP3H | export step, commit 1794648, 2026-12-02. The user found it the same as the approved one |
| Task toast stack | https://claude.ai/artifact/NPqbgAyfHBweqrC2emHwuz | export step, commit 8ed581b, 2026-12-02. Rejected by the user; kept as reviewed |
| Task toast stack (round 2) | https://claude.ai/artifact/GrXQ4v45DdZvJcmhZz1ruw | export step, code at commit 14bcf66, 2026-12-03. Rejected by the user (the stack at rest and on hover); kept as reviewed |
| Task toast stack (round 3) | https://claude.ai/artifact/PSsdj6epS8p8APQfmsBLaY | export step, code at commit 47e983d, 2026-12-03. In review. Passed review gate 3, which judged rest and hover too |
| Green dot terrain | https://claude.ai/artifact/BjGzSU3G7PmsaCHWzaQBkj | export step, commit a2e3004, 2026-12-02. The first canvas piece. Superseded by round 2 (never reviewed); kept |
| Green dot terrain (round 2) | https://claude.ai/artifact/XFrq9MkzG5qn5bGEvBSfRa | export step, code at commit cb734cf, 2026-12-03. In review. Passed review gates 1 and 2. The clip's own map, sampled cell by cell |
| Sonar (remix of the daksh ASCII hero) | https://claude.ai/artifact/7nZQbg1bsq2fbretB7ec5m | export step, commit 5d96718, 2026-12-02. In review. The first remix |
| Tracked pixel butterfly | https://claude.ai/artifact/LGgRNM4gwnohYFzCH4QDev | export step, commit 0802205, 2026-12-02. In review. Interactive canvas (pointer and clicks) |
| Deployment deck | https://claude.ai/artifact/JdGfec9yEbNMBW3ZnCmcUy | export step, commit b87aac7, 2026-12-02. In review. shadcn controls plus a canvas track |

## What it can't handle yet

Proven on two pieces:
- **The particle toggle:** React, Motion, a shadcn (Radix) control, nuqs, a 2D canvas and Tailwind theme values.
- **The task-toast stack:**
  - a WebGL shader on Paper's `ShaderMount`;
  - an SVG filter drawn from a canvas;
  - a stylesheet the piece imports itself, whose fonts are inlined;
  - lucide icons.

Everything below is either known not to work or not tried.

- **Heavy 3D pieces are unproven.** A single 2D shader works, but three, React Three Fiber and OGL haven't been tried, and their assets are the problem (next point). The page cap is 16 MiB.
- **Files loaded by URL don't come along.** Anything a piece fetches from `public/` at runtime (models, splats, textures, HDRs, video, audio, JSON) isn't copied, so it 404s. Images, SVGs and fonts *imported* in code are inlined. The fix is to publish those files beside the page (the artifact tools can publish several files), but the step doesn't collect them yet.
- **Only client-side React.** A route that's an async server component, uses server actions or fetches data on the server won't work. Neither will `next/image`, `next/link`, `next/dynamic` or `next/font` inside a piece: none of those are stood in for.
- **Only part of the layout is stood in for.** nuqs gets an in-memory adapter and the font variables are set. `next-themes` and the sonner `Toaster` aren't mounted, so a piece that uses toasts or `useTheme` won't behave, and the `.dark` theme never switches on.
- **URL state lives in memory.** The artifact can't keep a query string, so a piece opens in its default state (`?theme=day` can't be linked).
- **The artifact runs a production build, with no StrictMode or dev checks.** A bug that only shows in the Next app (an effect that breaks when StrictMode runs it twice, as the green dot terrain's did) won't show in the export. Check pieces in the app too.
- **Web workers and WASM** aren't handled.
- **Sound** is untried. The artifact frame only allows audio after a click.
- **Fonts:** only the Latin subset of a used family is inlined. The layout's Geist Mono isn't installed as a package, so the page falls back to the system monospace.
- **Size:** about 570 KB for the toggle. React and Motion are inlined into every page, and `globals.css` carries every piece's theme values. That's fine for now.
- **Not checked yet:** reduced motion, phones and narrow panes, Safari, and the artifact viewer's dark mode around the sheet.
