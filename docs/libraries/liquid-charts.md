---
name: Liquid Charts
use_it_for: Glass and liquid charts for a recorded piece, rendered on Vulkan or a Mac
category: [Charts and data, Glass and refraction]
tags: [glass, liquid, refraction, glow, gauge, webgl2, chart]
tried: yes
made_with: []
link: "https://liquid.ojieame.design"
price: Free with credit; Pro EUR 79 a year
---

# Liquid Charts

## What it is

Made by ojieame (ojieame.design, NATEPAY LLC): React charts in glass, liquid and light, installed as source you own. It's adapted from Evil Charts by Gurbinder (MIT). No GitHub repo found.

Source: no public repo · Liquid Charts Source-Available Licence 1.0 (free to use and change in anything you make, client work included, if the Liquid credit stays visible; not to be resold as a chart library, UI kit or registry); parts derived from Evil Charts are MIT

## How to recognise it

- **On screen** (seen in headless Chrome on Vulkan, 3 December 2026):
  - **Bars:** rounded glass tubes, grey when idle, with the hovered category lit in its series colour and a dark frosted tooltip.
  - **Area:** layered translucent liquid with a bright glowing top edge.
  - **Donut:** thick frosted ring segments with soft inner shading and leader-line labels ("48.0% Edge").
  - **Gauge:** a glass arc in colour bands with a glossy black needle and a big value in the middle.
- **Gives it away** (seen):
  - The glass reads as real 3D: a lit rim, thickness and soft refraction, not a flat gradient.
  - A small script "Liquid" credit sits under every chart (the free licence requires it).
  - Everything sits on near-black with pastel series colours.
- **Our frames** (seen): `/lab/liquid-charts`: flat by default; `?glass=1` turns the glass on. Read the warning below first.

## What it can do, and what it can't

**⚠ On Windows, the glass hangs Chrome, and it hung the Claude desktop app three times** (seen).
- **What happens** (seen):
  - The glass marks (bars, donut, gauge) use one raymarched fragment shader of 42,889 characters. Each pixel marches up to 128 steps, and every step tests every mark, with more nested loops over all marks for the surface.
  - **On Windows,** Chrome draws WebGL through ANGLE on Direct3D 11, which compiles shaders with Microsoft's HLSL compiler. On an RTX 5090, linking this shader took **more than 84 s**; the run was killed still waiting. The page's main thread blocks on the link (`getProgramParameter(LINK_STATUS)`), so the debugger can't pause it: it's waiting on the GPU process, not running JavaScript.
  - **On Vulkan,** the same link took **61 ms** and everything ran.
  - **The area chart's own liquid "pour" shader** (17,592 characters) blocks for **about 3.7 s** on Direct3D, and it compiles **even with `material="flat"`**.
- **Why it took the whole app down** (seen): the Claude desktop app's browser pane shares one GPU process with the app's windows. A blocked link stalls all of it, and Windows closed `claude.exe` as hung (Application log, event 1002, at 09:54, 09:55 and 09:58). The evaluator reproduced the hang headless: the gauge alone blocked for more than 120 s on Direct3D 11 and under 20 ms on Vulkan.
- **Other browsers on Windows** (not tested): in Chrome or Brave on Windows it probably stalls the whole browser too, not just the tab, because their tabs also share one GPU process. That's the evaluator's inference, untested.
- **How it was found** (seen): without opening the page in the app again. We used headless Chrome (playwright-core, already in the project) with a time limit, and probed it for memory, DOM size, WebGL contexts, console messages and responsiveness. Then we turned off one chart at a time, and finally timed every shader compile and link on Direct3D 11, OpenGL and Vulkan. The scripts are worth keeping for any heavy WebGL library: try a page headless first.
- **What's safe** (seen):
  - Without `<LiquidProvider>` the bar, donut and gauge draw flat with no WebGL and no compile.
  - To see the glass, use Chrome with `--use-angle=vulkan`, Mac (Metal) or Linux. Don't use the in-app browser or Windows Chrome on its default backend.
- **Not for anything shown live on Windows Chrome** with the glass on, until its shader is simplified upstream (seen). The flat versions are fine, but plainer than other chart libraries' defaults.

**Install** (seen):
- **The tree:** 103 files (1.4 MB of source) from 14 registry items: core (axes, labels, scales, tooltips, frame), glass, pour, rings, drag, zoom, credit, the optical cursor, plus the charts.
- **Dependencies:** one npm package, `@visx/scale@4.0.0`, already in the project through `@visx/shape`. No `globals.css` changes; it uses CSS modules.
- **Every chart needs a `label` prop** (its accessible name). `config` maps each series or segment key to a label and `colors: { dark, light }`.

**Licence** (read): each file states the Liquid Charts Source-Available Licence 1.0. It's free to use and change in anything you make, commercial and client work included, as long as the Liquid credit stays visible and the notice stays. You can't redistribute or sell it as a chart library, UI kit, template or registry. Pro (EUR 79 a year) removes the credit.

**From its index, not tried** (read): line charts drawn as light, the optical glass cursor, `liquid-senses` (sounds and haptics), hierarchy, sankey and request-spectrum charts, and drag-to-edit and zoom.

## What we tried

### 2026-12-03: Glass charts in the lab

- **Setup:** Next 16.4 and React 19.3.
- **Install:** registry JSON from `https://liquid.ojieame.design/r/<name>.json` for four chart families (`liquid-starter`, `liquid-bar-chart`, `liquid-ring-charts`, `liquid-area-chart`), vendored into `components/lab-vendor/liquid-charts/` rather than run through the CLI, with `@/components/liquid-charts/` rewritten. Needs `@visx/scale`, already in the project. Lint was clean.
- **Route:** `app/lab/liquid-charts/`, at http://localhost:3010/lab/liquid-charts.
  - **By default:** BarChart, DonutChart and Gauge, flat, safe anywhere.
  - **`?glass=1`:** first checks its own backend. A throwaway WebGL2 context names the renderer, and on Direct3D 11 the glass is refused (flat charts and a note) unless `&force=1` is added. On any other backend it wraps the charts in `<LiquidProvider>` and adds the liquid AreaChart.
  - **`?only=bar|area|donut|gauge`:** shows one chart.
- **What we saw:** in headless Chrome on Vulkan, glass tubes, layered liquid, frosted rings and a glass gauge, all of it the best-looking charts in the catalogue.
- **What bit us:** the glass shader's link blocked for more than 84 s on Direct3D 11 and hung the Claude desktop app three times. Found and timed headless, as above.
