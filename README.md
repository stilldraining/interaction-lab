# Interaction Lab

A lab where Claude rebuilds motion and interaction from media. Give it a clip or an image, from a post or a file of your own, and it studies the media frame by frame, rebuilds what it shows as working code, and checks the result against the original until it matches. It also makes generative art pieces the same way, and remixes: the same structure with a different feel.

## How a piece gets made

1. **Media in.** A link to a post with a video or image, or a file from your computer. The media stays on the computer it was given to; it's never committed.
2. **Study.** Every frame is extracted at the clip's real frame rate, colours are decoded the way a browser shows them, and the motion is measured by script: timings, curves, sizes, colours.
3. **Build.** A Claude thread rebuilds the piece in its own folder, choosing whatever libraries make it best (Canvas 2D, WebGL, Motion, shadcn components and more).
4. **Check.** The piece is filmed on a frozen clock and compared with the original, side by side and as a difference, by an independent reviewer.
5. **Review.** A person looks at the published page and says "good enough" or "not good enough". Approved pieces are locked, and an MP4 of each is saved in `showcase/videos/`.

## Running it

```bash
npm ci
npm run dev
```

Then open http://localhost:3000. Each piece has its own route (for example `/green-dot-terrain`, `/particle-toggle`, `/deployment-deck`), and `/lab` holds the library trials.

Node 20 or later. Some scripts use Playwright (headless Edge or Chrome) and ffmpeg (installed with the dependencies).

## What's where

| Folder | Holds |
|---|---|
| `components/<piece>/` | Each piece's code, its settings and its description |
| `app/` | The Next.js routes: one per piece, plus `/lab` |
| `showcase/videos/` | MP4s of approved pieces |
| `showcase/media/` | Recordings of earlier pieces |
| `scripts/` | The tools: frame extraction, filming, comparison sheets, export, recording ([scripts/README.md](scripts/README.md)) |
| `tools/<piece>/` | Measuring tools a piece needed for itself |
| `docs/briefs/` | The process, step by step, as the Claude threads follow it |
| `docs/libraries/` | A catalogue of animation and graphics libraries: what each is for, what it looks like, and which to use for which job |
| `docs/lessons.md` | What each round taught, written as checks |
| `components/lab-vendor/` | Copies of third-party components tried in the lab; each keeps its own licence |

Built with Next.js 16, React 19, Tailwind CSS 4 and shadcn/ui.

## For the Claude threads

Start at [docs/briefs/README.md](docs/briefs/README.md): which brief each thread reads, and the rules every thread follows. Packages and shadcn components are added only through the install queue (`npm run queue -- …`; [scripts/README.md](scripts/README.md), "The install queue and the lock"), never with a bare `npx shadcn@latest add`.

## Licence

[MIT](LICENSE) for the lab's own code. Third-party code in `components/lab-vendor/` keeps its own terms.
