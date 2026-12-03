---
name: AI Canvas
url: https://aicanvas.me
repo: https://github.com/aicanvas-me/aicanvas
licence: MIT (about 98 free components); icons and Premium under the AI Canvas licences
cost: free with an account; Premium $8.99 a month or $125 lifetime
layers: [behaviour, motion]
install: null
status: candidate
verdict: watch
good_for: [per-component remix prompts for AI builders, a read-only MCP with install and props and audit tools, blind-pull and glass toggles, peel-corner reveal and radial toolbar and polaroid stack]
tried_on: null
example: null
---

# AI Canvas

## What it is

Design systems (Andromeda) and standalone animated React components by AI Canvas, each with an AI "remix" prompt, plus an MCP server, icons and agent skills. 76 stars, pushed 1 December 2026.

## How to recognise it

- **On screen:** animated components such as a blind you pull down to toggle, glass and pill toggles, a particle sphere, a corner you peel to reveal, a radial toolbar, a polaroid stack.
- **Gives it away:** no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip:** each component has an AI remix prompt; the library also ships an MCP server and agent skills.
- **From its own demos** (read from its pages, not seen running): https://aicanvas.me

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 205 items: `blind-pull-toggle`, `glass-toggle`, `pill-toggle`, `particle-sphere`, `peel-corner-reveal`, `radial-toolbar`, `polaroid-stack`, `magnetic-dots`, `andromeda-all`.
- **Installs need a free account and token,** even for free items (signed out, `shadcn add` writes a placeholder). That's the user's call. The free source is also readable in the public repo.
- **Remix prompts:** each free component's page links a full prompt for recreating a variation.
- **MCP:** `npx -y @aicanvas/mcp` (read-only), with tools such as `search_components`, `get_component_props`, `get_install_command`, `validate_usage` and `get_audit_checklist`. It returns metadata, not source; the same data is a plain GET (`/r/registry.json`, `/r/aicanvas-props.json`, `/components/<slug>.md`).

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@aicanvas`), passed on by the main thread.

## When to reach for it

As a model for kit step 4 (remix prompts, a props manifest, an audit checklist over MCP). Read components from the repo without an account.
