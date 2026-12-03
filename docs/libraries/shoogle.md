---
name: Shoogle
url: https://shoogle.dev
repo: null
licence: not stated
cost: free (ad-supported)
layers: []
install: null
status: candidate
verdict: skip
good_for: [searching items across registries from the shadcn CLI, ready install arguments in results, an MCP server for agents]
tried_on: null
example: null
---

# Shoogle

## What it is

A search engine for shadcn blocks and components across community registries, with a web UI, CLI search and an MCP server. Its maker isn't stated; it's ad-supported.

## How to recognise it

- **On screen:** not known yet; no demo seen running.
- **Gives it away:** no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip:** It is a search engine for shadcn registry items. Nothing of its own appears in a piece.

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **CLI:** `npx shadcn@latest search @shoogle -q <query>` (parameters `type`, `limit`, `offset`). Underneath it's a GET to `/r/registry.json?q=...` returning items with an `addCommandArgument` ready for `shadcn add`.
- **Coverage:** partial. "whoosh" returned four `@elements` sounds but no `@soundza`. It's rate-limited.
- **MCP:** `https://mcp.shoogle.dev/mcp` (tools undocumented).

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@shoogle`), passed on by the main thread.

## When to reach for it

Quick ad-hoc item searches. It complements filtering `registries.json` rather than replacing it.

**Verdict "skip"** (3 December 2026): The registry directory pass and Registry Directory's item search cover it.
