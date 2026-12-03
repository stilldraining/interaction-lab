---
name: Eased
url: "https://eased.dev"
repo: "https://github.com/easedui/ui"
licence: MIT (free part); Pro is a commercial licence
cost: free (73 components); Pro $149 one-off early-bird, $199 regular
layers: [behaviour, motion]
install: null
status: candidate
verdict: try
good_for: [Tuned springs and gesture physics, Rolling number digits, Undo pill and morphing text swaps, Demo cursor and zoom-spotlight scene tools]
tried_on: null
example: null
---

# Eased

## What it is

Made by Eased (as credited on the site; the author writes in the first person). Motion-first React components for shadcn with an MCP server. Repo easedui/ui has 4 stars, last pushed 2026-10-21; it holds the free MIT part.

## How to recognise it

- **On screen:** calm, Apple-like UI: concentric nested corner radii, digits that roll on a spring in the direction of change, text that swaps with a lift and blur while width springs to fit, popups that grow from the trigger and reverse mid-flight.
- **Gives it away:** nested corner radii that stay concentric; digits that roll in the direction of change; text that swaps with a lift and blur; popups that can reverse mid-flight.
- **Not visible in a clip:** everything reads from one --eased- token and spring system, installs to components/eased/<name>/, and uses Base UI for most primitives.
- **From its own demos** (read from its pages, not seen running): https://eased.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200. **Not tried yet.**

- Registry index lists 240 items (97 ui, 76 examples, 48 blocks, 15 libs and others) and includes Pro entries that need a token; the site says 73 free components under MIT and 55 more in Pro, plus 24 templates (1 free).
- Standouts: `eased-motion` (named springs snappy, smooth, bouncy), `eased-tokens`, `number-roll`, `text-swap`, `undo-pill`, `concentric-frame`, `progressive-blur`, `shimmer-text`, `agent-orb`, `sparkline`, `image-compare`, `like-button`, `mac-hud`, hooks `eased-gesture` (rubber-band drag) and `eased-inertia-core` (UIScrollView-style coast).
- Demo-video tools: `demo-cursor`, `click-ripple`, `zoom-spotlight`, `caption-ticker`, `demo-scene`.
- Dependencies: `motion` on most, `@base-ui/react` on 36, `shiki`, `d3-scale`, `@tanstack/react-table` on a few. React 19 and Tailwind v4 required.
- Installs merge CSS variables into your global CSS. Pro installs need an account token; Pro $149 early-bird (regular $199), one developer, lifetime updates.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@eased`).

## When to reach for it

When a piece needs believable spring feel, rolling numbers or scripted demo cursors. Try `number-roll` first, then `demo-cursor`.

**Shortlist #15** (3 December 2026), for "Video (MP4 compositions)" in the [By need](README.md#by-need) table. The trial should answer: Does `demo-cursor` script a believable pointer for recorded pieces?
