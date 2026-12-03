---
name: Arc UI
url: "https://uiarc.dev"
repo: "https://github.com/kuratlielia/arc-library"
licence: MIT (free core); Pro is commercial source
cost: free core (122 components and 22 blocks); Pro $249 lifetime or $149 per year; team $799 once
layers: [motion, behaviour]
install: null
status: candidate
verdict: idea bank
good_for: [springy sliders and pickers, morphing inputs and text, animated charts, agent-friendly install via MCP]
tried_on: null
example: null
---

# Arc UI

## What it is

Made by kuratlielia as a React library for AI agents, with Markdown docs, llms.txt, an MCP server and an Agent Skill. The repo has 1417 stars and was last pushed 2026-11-01.

## How to recognise it

- **On screen:** Quiet, restrained light UI with hairline dividers and soft springs. Components grow out of their triggers (select, date range picker, colour picker) and numbers or text roll letter by letter. Sliders include one that stretches past its ends and one shaped like a tape of ticks under a needle.
- **Gives it away:** Light, quiet UI where pickers grow out of their triggers, plus a stretching slider and a ruler-tape slider. Very close to Silicon UI in feel, so look at the specific controls.
- **Not visible in a clip:** Item names `elastic-slider`, `ruler-slider`, `text-morph`, `slot-text` and `confirm-morph`, all sharing `arc-motion-tokens`.
- **From its own demos** (read from its pages, not seen running): https://uiarc.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- Registry lists 147 items (122 ui, 22 blocks, foundation tokens and an agent skill); the site says 259 components and 134 blocks in total, so the rest is Pro and not in this free registry.
- Standouts: `elastic-slider`, `ruler-slider`, `range-histogram-slider`, `scrub-input`, `text-morph`, `slot-text`, `wave-text`, `icon-morph`, `signature-pad`, `hold-to-confirm`, `toast-stack`, `card-stack`, `line-chart`, `streamgraph`, `treemap`, `donut-chart`, `theme-switch-eclipse`.
- Depends on motion (140 items), lucide-react and a few Radix packages. No three or shaders in the free set.
- Pro (not in the registry we read) adds things like a revenue globe, customer galaxy and AI chat; prices as listed on its pricing page.
- MIT repo covers the open core.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@uiarc`).

## When to reach for it

Reach for it for polished spring-driven controls and chart morphs. Try `@uiarc/elastic-slider` or `@uiarc/text-morph` first.
