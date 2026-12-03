---
name: Siteplane UI
url: "https://ui.siteplane.io"
repo: "https://github.com/LukasvanUden/siteplane-ui"
licence: custom Siteplane UI License (MIT-style grant, but you may not sell a UI kit or component library built on it)
cost: free
layers: [behaviour]
install: null
status: candidate
verdict: watch
good_for: [finished SaaS interface parts, agent chat and trace rows, animated icon buttons, dashboard shells]
tried_on: null
example: null
---

# Siteplane UI

## What it is

Made by Lukas van Uden. A SaaS UI kit built on Base UI and React Aria with a skill for coding agents. 783 registry items including many example items; the repo has 12 stars and was last pushed 2026-11-15.

## How to recognise it

- **On screen:** Clean, conventional SaaS screens: settings lists, customer tables, an inbox and assistant panel, filter bars, detail drawers and dashboards. Micro-interactions such as hover fills, morphing menu icons and sun and moon toggles are built in.
- **Gives it away:** Phosphor-style icons rather than lucide, on otherwise ordinary SaaS screens. Weak tell.
- **Not visible in a clip:** Items are named for their role with many `-example` variants, and installs depend on a shared `@siteplane/base` item.
- **From its own demos** (read from its pages, not seen running): https://ui.siteplane.io

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. **Not tried yet.**

- 783 items, roughly 110 real components and the rest `-demo` and `-example` items. Items of interest: `animated-buttons` (fill sweep, running arrow, expanding), `icon-morphs`, `theme-toggles`, `motion` (presence and number animation, uses `motion`), `message-scroller`, `message`, `bubble`, `trace` (AI agent steps as expandable rows), `prompt-input`, `attachment`, `radar-chart`, `sparkline`.
- Dependencies: `@base-ui/react`, `@phosphor-icons/react` (version pinned), `motion` for the motion item only.
- Free with full source. The licence is a custom MIT-style text with a clause that bars selling a UI kit or component library built from it (rewrites by AI count too).
- GitHub reports NOASSERTION. Not a source of generative or shader material.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@siteplane`).

## When to reach for it

Reach for it when a piece needs a convincing agent chat or SaaS dashboard to animate. Try `trace` and `message-scroller` first.
