---
name: snapcn
url: "https://snapcn.dev"
repo: "https://github.com/shadcn-labs/snapcn"
licence: MIT (free components); Pro components are paid and served only with a licence
cost: free for 62 components; Pro $179/yr or $279 once
layers: [motion, material]
install: null
status: candidate
verdict: idea bank
good_for: [product demo videos, kinetic typography scenes, karaoke captions, device frame mockups]
tried_on: null
example: null
---

# snapcn

## What it is

A Shadcn Labs project; the licence file credits Sri Nath (snap-cn). Remotion components for product demo videos. 148 registry items; the repo has 730 stars and was last pushed 2026-12-02.

## How to recognise it

- **On screen:** Finished video shots rather than UI: kinetic typography with glass orbs and bouncing letter waves, halftone dot transitions, karaoke captions that fill word by word, iPhone and laptop frames showing screen recordings, terminal sessions, AI chat streams and logo reveals.
- **Gives it away:** Output looks like a produced video beat, not a web component: bouncing letter waves, halftone dot transitions and word-by-word karaoke fills.
- **Not visible in a clip:** Everything is a Remotion composition (`remotion` is a dependency of 147 items), installed into `components/snap-cn` with a shared `snap-cn-ui` item. Names read like video beats (`word-gather`, `hype-reel`, `dot-bloom`).
- **From its own demos** (read from its pages, not seen running): https://snapcn.dev (a browser video editor at https://snapcn.dev/docs/video-editor exports MP4)

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. **Not tried yet.**

- 148 items. The site footer says 62 components are MIT and 84 are Pro. Free standouts: `orb-swarm`, `text-swell`, `karaoke-captions`, `phone-frame`, `dot-bloom`, `text-reveal`, `terminal-simulator`.
- Pro items (for example `scatter-bloom`, `phrase-swarm`, `string-hero`, `glass-prompt`, `metal-chip`) return a locked error from the CLI: every Pro component, the MCP server and 10+ templates cost $179/yr or $279 once.
- Needs a Remotion project (`npx create-video@latest`), a `components.json` and an `@/` alias set in both tsconfig and `remotion.config.ts`. Dependencies: `remotion`, `@remotion/google-fonts`, `culori`; one item uses `@paper-design/shaders-react`.
- Output is video, which fits the lab's MP4 goal directly. It is not a live UI library, so it will not drop into a Next.js page.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@snapcn`).

## When to reach for it

Reach for it when the final deliverable is an MP4 and you want ready-made kinetic type or device-frame shots. Try `text-swell` and `orb-swarm` first.
