---
name: Shoogle
use_it_for: Searching shadcn registry items from the CLI or an agent, with install arguments ready in each result
category: [Tools and directories]
tags: [plain ui, flat, still, css, icon]
tried: no
made_with: []
link: "https://shoogle.dev"
price: Free, ad-supported
---

# Shoogle

## What it is

A search engine for shadcn blocks and components across community registries, with a web UI, CLI search and an MCP server. Its maker isn't stated; it's ad-supported. Candidate from the shadcn registry index (`@shoogle`), passed on by the main thread.

Source: no public repo · not stated

## How to recognise it

- **On screen** (read): not known yet; no demo seen running.
- **Gives it away** (read): no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip** (read): It is a search engine for shadcn registry items. Nothing of its own appears in a piece.

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **CLI:** `npx shadcn@latest search @shoogle -q <query>` (parameters `type`, `limit`, `offset`). Underneath it's a GET to `/r/registry.json?q=...` returning items with an `addCommandArgument` ready for `shadcn add`.
- **Coverage:** partial. "whoosh" returned four `@elements` sounds but no `@soundza`. It's rate-limited.
- **MCP:** `https://mcp.shoogle.dev/mcp` (tools undocumented).
- **Use:** quick ad-hoc item searches. It complements filtering `registries.json` rather than replacing it, and the registry directory pass and registry.directory's item search already cover most of it.

## What we tried
