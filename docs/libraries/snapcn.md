---
name: snapcn
use_it_for: "Remotion video components that render to MP4: kinetic text, captions, phone frames, terminal sessions, logo stings"
category: [Video and MP4, Kinetic type]
tags: [remotion, text reveal, halftone, dots, glass, image, springy]
tried: no
made_with: []
link: "https://snapcn.dev"
price: "Free for 62 components; Pro $179/yr or $279 once"
---

# snapcn

## What it is

A Shadcn Labs project; the licence file credits Sri Nath (snap-cn). Remotion components for product demo videos. 148 registry items; the repo has 730 stars and was last pushed 2026-12-02. Found in the shadcn registry directory pass (`@snapcn`).

Source: https://github.com/shadcn-labs/snapcn · MIT (free components); Pro components are paid and served only with a licence

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): Finished video shots rather than UI: kinetic typography with glass orbs and bouncing letter waves, halftone dot transitions, karaoke captions that fill word by word, iPhone and laptop frames showing screen recordings, terminal sessions, AI chat streams and logo reveals.
- **Gives it away** (read): Output looks like a produced video beat, not a web component: bouncing letter waves, halftone dot transitions and word-by-word karaoke fills.
- **Not visible in a clip** (read): Everything is a Remotion composition (`remotion` is a dependency of 147 items), installed into `components/snap-cn` with a shared `snap-cn-ui` item. Names read like video beats (`word-gather`, `hype-reel`, `dot-bloom`).
- **From its own demos** (read from its pages, not seen running): https://snapcn.dev (a browser video editor at https://snapcn.dev/docs/video-editor exports MP4)

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. All points are read.

- 148 items. The site footer says 62 components are MIT and 84 are Pro. Free standouts: `orb-swarm`, `text-swell`, `karaoke-captions`, `phone-frame`, `dot-bloom`, `text-reveal`, `terminal-simulator`.
- Worth trying first: `text-swell` and `orb-swarm`, for ready-made kinetic type when the deliverable is an MP4.
- Pro items (for example `scatter-bloom`, `phrase-swarm`, `string-hero`, `glass-prompt`, `metal-chip`) return a locked error from the CLI: every Pro component, the MCP server and 10+ templates cost $179/yr or $279 once.
- Needs a Remotion project (`npx create-video@latest`), a `components.json` and an `@/` alias set in both tsconfig and `remotion.config.ts`. Dependencies: `remotion`, `@remotion/google-fonts`, `culori`; one item uses `@paper-design/shaders-react`.
- Output is video, which fits the lab's MP4 goal directly. It is not a live UI library, so it will not drop into a Next.js page.

## What we tried
