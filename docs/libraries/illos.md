---
name: illos.dev
use_it_for: Small animated spot illustrations for empty states, onboarding and marketing sections, in one consistent style
category: [Line art and illustration]
tags: [vector, hud, isometric, shader, dots, smooth, svg, webgl]
tried: yes
made_with: []
link: "https://illos.dev"
price: "Free for 79; Pro $49 one-off; Team $299"
---

# illos.dev

## What it is

Animated illustrations by Naved Alam. There are 192 in five themes: Shader (41), HUD (31), Isometric (56), Interface (44) and Cybernetics (20). Each comes in light and dark, and 79 are free with no account. Pro adds the rest plus agent skills that draw new illustrations in a theme's style. There's also an MCP server. For agents, `https://illos.dev/llms.txt` describes everything, `https://illos.dev/r/registry.json` lists all 172 registry items with `meta.access` (free or pro) and `meta.theme`, and any page's address with `.md` added gives it as Markdown.

Source: no public repo · Free and Pro illustrations may be used in personal, commercial and client work, edited, with no credit; not resold as a pack or used to build a rival library (illos.dev/license)

## How to recognise it

- **On screen** (seen): small animated spot illustrations (servers, charts, search, monitoring) in a crisp, technical line style, with HUD and shader themes.
- **Gives it away** (seen): consistent stroke weight across every illustration and gentle looping motion inside each.
- **Our frames** (seen): `/lab/illos`.

## What it can do, and what it can't

Dry-run on 2 December 2026, then both items installed and run in the lab the same day.

**How the items work** (seen, in the two items we ran):
- **Every item is a React component that injects an SVG string,** with `dangerouslySetInnerHTML` inside a `"use client"` wrapper.
- **The SVG carries its own styles:** `@scope (svg.sf-<name>)` CSS with keyframes, a `<title>` for accessibility, and a still frame for `prefers-reduced-motion`.
- **Playback, HUD "monitoring":**
  - It waits until half of it is in view, then plays once.
  - It loops while hovered, and finishes its cycle when the pointer leaves.
  - Playback goes through a `--illos-play` variable.
- **Playback, Shader "vector-search":**
  - The same SVG approach, plus a WebGL fragment shader mounted by `shader-runtime.ts` (about 6.4 KB) when it scrolls into view.
  - The runtime looks for software rendering (SwiftShader, llvmpipe and so on), presumably to fall back.
  - Its colours are a ramp: `--illos-ramp-*`.

**Theming** (seen):
- **Each item reads public variables** with its own palette as the fallback, for example `var(--illos-accent, var(--_accent))`. HUD uses `--illos-accent`, `--illos-accent-dim`, `--illos-alert`, `--illos-ink` and `--illos-line`. Shader adds `--illos-ground`, `--illos-mark`, `--illos-spark` and the ramp.
- **Light and dark follow the OS `prefers-color-scheme`,** not our `.dark` class, and the illustrations paint no background of their own. So when the site is light and the OS is dark, the stock version shows dark-mode ink on our white page. Its "UPTIME 99.9" readout was nearly invisible.
- **The fix, proven:**
  - Map the `--illos-*` variables onto our own tokens, which change under `.dark`, with Tailwind arbitrary properties on a wrapper, for example `[--illos-ink:var(--lab-illos-ink)]`.
  - The tokens are `--lab-illos-*` in `globals.css`, with light and dark values.
  - Our themed copy followed the site's "d" toggle exactly and stayed readable in both modes, with no CSS of our own.
- **Always theme them through `--illos-*`** (see `app/lab/illos/page.tsx`). Stock, they follow the OS and can turn unreadable when the site's theme differs.

**What we saw** (seen, in the built-in browser):
- **Clean as shipped:** all three files passed our TypeScript and ESLint, and there were no console errors.
- **Playback:** both start with `--illos-play: paused` and switched to `running` when scrolled into view, matching the play-once-on-view behaviour.
- **Shader item:** it rendered one WebGL canvas per instance on the hardware GPU (RTX 5090 through ANGLE). Its dot-matrix field with a labelled cluster is very close to an LED dot-matrix look.
- **Repainting:** both took our violet palette, the Shader ramp included, from the variables alone.

**Choosing items** (read):
- Pick one theme and stick to it. HUD and Shader sit closest to HUD tags and LED dot fields; Isometric and Interface are more generic product art.
- **Free HUD items worth a look:** monitoring, latency-heatmap, log-stream, threat-detection, incident-timeline, cost-meter, api-status.
- **Free Shader items worth a look:** vector-search, streaming-tokens, data-pipeline, queue-backlog, tool-calls, rag.

**Can't:**
- (seen) Animate in response to state. They're spot illustrations that play on scroll or hover, not interactive controls. Build interactive parts from our parts with [Motion](motion.md), [Paper shaders](paper-shaders.md) or [textmode.js](textmode-js.md).
- (read) Draw new on-style illustrations without Pro's skills (not bought).

**Unchecked:** the software-rendering fallback (this machine has a GPU), loop-on-hover in detail, and the MCP server (not connected; it would change the user's Claude configuration).

## What we tried

### 2026-12-02: HUD and Shader items in the lab

- **Install:** a dry run first: `npx shadcn@latest add https://illos.dev/r/hud/monitoring.json https://illos.dev/r/shader/vector-search.json --dry-run` would create three files, adding no dependencies:
  - `components/monitoring.tsx` (105 lines, 37.6 KB);
  - `components/vector-search.tsx` (150 lines, 18.3 KB);
  - `components/shader-runtime.ts` (318 lines, 16 KB), a shared runtime every Shader-theme item imports relatively.
- **Pinned install:** `npx shadcn@latest add https://illos.dev/r/<theme>/<subject>.json --view`, then copy into `components/illos/`, keeping `shader-runtime.ts` beside the Shader items. Each file has a credit and licence header.
- **Route:** `app/lab/illos/`, at http://localhost:3010/lab/illos.
- **What it shows:** HUD "monitoring" and Shader "vector-search", each twice side by side. On the left is stock (its own palette, following the OS); on the right is ours (the `--lab-illos-*` tokens, following the site's `.dark` class; press "d").
- **How:** `page.tsx` is a Server Component; the illustration components are `"use client"` themselves. The SVGs are made fluid with `[&_svg]:w-full [&_svg]:h-auto`.
- **What we saw:** clean TypeScript and ESLint, no console errors, play-once-on-view, one WebGL canvas per Shader instance, and our violet palette taken from the variables alone.
- **What bit us:**
  - The files land at the top of `components/`, not in a folder of their own, so we copied them from `--view` instead.
  - Stock, light and dark follow the OS rather than our `.dark` class, so the "UPTIME 99.9" readout was nearly invisible on our white page until we mapped `--illos-*` onto `--lab-illos-*` tokens.
