---
name: AI Canvas
use_it_for: A model for an agent-ready kit (remix prompts, a props manifest, an audit checklist over MCP), plus playful toggles
category: [Kits and sections, Tools and directories]
tags: [plain ui, switch, glass, particles, dots, magnetic, stationery, toast stack]
tried: no
made_with: []
link: "https://aicanvas.me"
price: "Free with an account; Premium $8.99 a month or $125 lifetime"
---

# AI Canvas

## What it is

Design systems (Andromeda) and standalone animated React components by AI Canvas, each with an AI "remix" prompt, plus an MCP server, icons and agent skills. 76 stars, pushed 1 December 2026. Candidate from the shadcn registry index (`@aicanvas`), passed on by the main thread.

Source: https://github.com/aicanvas-me/aicanvas · MIT (about 98 free components); icons and Premium under the AI Canvas licences

## How to recognise it

All read from its pages; none of it seen running. Its own demos are at https://aicanvas.me.

- **On screen** (read): animated components such as a blind you pull down to toggle, glass and pill toggles, a particle sphere, a corner you peel to reveal, a radial toolbar, a polaroid stack.
- **Gives it away** (read): no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip** (read): each component has an AI remix prompt; the library also ships an MCP server and agent skills.

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 205 items: `blind-pull-toggle`, `glass-toggle`, `pill-toggle`, `particle-sphere`, `peel-corner-reveal`, `radial-toolbar`, `polaroid-stack`, `magnetic-dots`, `andromeda-all`.
- **Installs need a free account and token,** even for free items (signed out, `shadcn add` writes a placeholder). That's the user's call. The free source is also readable in the public repo, so components can be read without an account.
- **Remix prompts:** each free component's page links a full prompt for recreating a variation.
- **MCP:** `npx -y @aicanvas/mcp` (read-only), with tools such as `search_components`, `get_component_props`, `get_install_command`, `validate_usage` and `get_audit_checklist`. It returns metadata, not source; the same data is a plain GET (`/r/registry.json`, `/r/aicanvas-props.json`, `/components/<slug>.md`).
- **As a model for kit step 4:** remix prompts, a props manifest and an audit checklist over MCP.

## What we tried
