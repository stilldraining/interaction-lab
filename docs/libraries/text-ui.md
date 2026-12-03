---
name: text-ui
use_it_for: "One item, EchoText: layered stroke text that shifts with the pointer to leave an echo trail"
category: [Kinetic type, "Fluid, cursor and distortion"]
tags: []
tried: no
made_with: []
link: "https://joelachance.github.io/text-ui/docs"
price: Free
---

# text-ui

## What it is

By joelachance (as shown on GitHub). A single-item shadcn registry holding EchoText. Repo has 8 stars and was last pushed 2026-05-14.

Source: https://github.com/joelachance/text-ui · none stated

## How to recognise it

- **On screen:** A big word drawn as stacked outlines that slide apart as the pointer moves across it, like a trailing echo of the same text.
- **Gives it away:** Stacked outline copies of one word sliding apart under the pointer.
- **Not visible in a clip:** The component takes a `text` string only (no children), is a div with `role=img`, keeps layers as plain text, and needs only the registry `utils`.
- **From its own demos** (read from its pages, not seen running): https://joelachance.github.io/text-ui/docs

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- 1 item: `echo-text` (`registry:component`), no npm dependencies beyond `utils` (React state tracks the pointer offset).
- Repo has a demo gif and mp4. No licence file found in the README or listing.
- One effect only.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@text-ui`).

## When to reach for it

When a headline needs a cheap pointer-following outline echo. Install `echo-text`.
