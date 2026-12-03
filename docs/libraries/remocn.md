---
name: Remocn
use_it_for: 929 Remotion components (text, shader backgrounds, transitions, whole scenes) for making MP4s directly, with a Claude Code plugin and MCP
category: [Video and MP4, Kinetic type]
tags: []
tried: no
made_with: []
link: "https://www.remocn.dev/"
price: Free
---

# Remocn

## What it is

Made by Remocn; production-ready animations, transitions, backgrounds and scenes for Remotion, also shipped as a Claude Code plugin, agent skill and MCP server. Repo has 2073 stars, last pushed 2026-11-30.

Source: https://github.com/Remocn/remocn · MIT (components); Remotion itself has its own licence, free for individuals and up to 3 employees, company licence above that

## How to recognise it

- **On screen:** Video, not web UI: kinetic type (Soft Blur In, Matrix Decode, RGB Glitch Text, Slot Machine Roll), animated shader gradients in many named palettes, scene compositions such as a launch board dashboard filling with a video, or a prompt becoming an app.
- **Gives it away:** Made for video export rather than interaction: scrubbed, frame-timed motion with shader gradients in many palettes.
- **Not visible in a clip:** Items render on Remotion frames (useCurrentFrame style timing); names carry palette suffixes (shader-mesh-gradient-dusk, shader-warp-silk); a hero reel sits at cdn.remocn.dev; 882 items depend on remotion.
- **From its own demos** (read from its pages, not seen running): https://www.remocn.dev/

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. **Not tried yet.**

- 940 registry items: 929 components and 11 libs (stop-motion, scene-motion, canvas-presentation, caption-core, glide, frame-rate, timeline, gsh, audit-core, remocn-ui, icons-core).
- Roughly 40 shader items use @paper-design/shaders-react (mesh gradient, grain gradient, warp, swirl, spiral, each in about 10 palettes).
- Dependencies: remotion on 882, @remotion/google-fonts on 505, @remotion/transitions on 42, @remotion/captions on 32, @remotion/paths on 19.
- Also: hosted MCP at remocn.dev/mcp, a /remocn:video storyboard-to-render workflow, and a scene-reviewer agent. README says 935 components.
- Needs a Remotion project (npx create-video). Remotion licence terms were read from the Remotion repo LICENSE.
- **Free for us:** the user confirmed on 2 December 2026 that Remotion's company licence doesn't apply to them, so Remotion and remocn are free to use here. Clips are "later, not MVP", so it isn't queued to try yet.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@remocn`).

## When to reach for it

Reach for it when the output is an MP4 and the piece can be authored as Remotion frames. Try the shader-mesh-gradient and kinetic text items first.

**Shortlist #1** (3 December 2026), for "Video (MP4 compositions)" in the [By need](README.md#by-need) table. The trial should answer: Can a lab piece go straight to MP4 through Remotion, with no screen recording, and do its shader and kinetic-text items hold up frame by frame?
