---
name: text-ui
url: "https://joelachance.github.io/text-ui/docs"
repo: "https://github.com/joelachance/text-ui"
licence: none stated
cost: free
layers: [motion]
install: null
status: candidate
verdict: watch
good_for: [pointer-following layered stroke text, echo trail headlines]
tried_on: null
example: null
---

# text-ui

## What it is

By joelachance (as shown on GitHub). A single-item shadcn registry holding EchoText. Repo has 8 stars and was last pushed 2026-05-14.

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

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@text-ui`).

## When to reach for it

When a headline needs a cheap pointer-following outline echo. Install `echo-text`.
