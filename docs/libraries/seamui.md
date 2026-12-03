---
name: seamui
use_it_for: Controls that sink in on press and spring back with haptic clicks, plus voice-agent and status parts for an agent interface
category: [Controls and dials, Interface motion]
tags: [plain ui, springy, skeuomorphic, slider, ui sound, waveform, face, loader, meter]
tried: no
made_with: []
link: "https://seamui.dev"
price: Free
---

# seamui

## What it is

Made by meiskv; own-your-code components rebuilt on Base UI with a motion.dev feel layer and an agent-workbench tier. Repo has 2 stars, last pushed 2026-12-01. Found in the shadcn registry directory pass (`@seamui`).

Source: https://github.com/meiskv/seamui · MIT

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): Controls that recede into the surface on press and spring back (a haptic click on capable devices), overlays that rise out of their trigger and fall back, voice-agent dots that breathe with audio level, status chips and a terminal block.
- **Gives it away** (read): Depth shadows and squircle shapes, with presses that sink into the surface.
- **Not visible in a clip** (read): A "seam" motion token set, a haptics provider, and homepage labels like "whileTap = depth.pressed".
- **From its own demos** (read from its pages, not seen running): https://seamui.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. All points are read.

- 305 registry items: 1 theme, 4 libs (seam motion tokens, haptics, use-copy, utils), 77 ui and 223 examples. The README says 67 components.
- Standouts: motion (spring and depth presets), haptics (haptic plus click-audio via web-haptics), voice-visualizer, voice-avatar, typing-indicator, agent-status, terminal-block, dictation-card, context-meter, slider (thumb swells when grabbed), toast, composer, command-palette.
- Worth trying first: the motion lib and voice-visualizer.
- Dependencies: @base-ui/react on 37, motion on 42, lucide-react on 52; one item uses web-haptics, one shiki, one react-markdown.
- Free and MIT. Status in the registry list read degraded. Has its own CLI (init and add) and also works with the shadcn CLI. Sound here means click-audio feedback only.

## What we tried
