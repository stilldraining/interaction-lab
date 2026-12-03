---
name: SureUI
url: https://sureui.com
repo: https://github.com/aidankmcalister/sureui
licence: MIT
cost: free
layers: [behaviour]
install: null
status: candidate
verdict: idea bank
good_for: [hold to confirm, type to confirm, undo toast, approvals and danger zones]
tried_on: null
example: null
---

# SureUI

## What it is

Confirmation components for shadcn/ui on Base UI, by Aidan McAlister: undo, hold to confirm, type to confirm, approvals. 2 stars, pushed 30 November 2026.

## How to recognise it

- **On screen:** shadcn-looking confirm patterns: a button you hold to confirm (it fills while held), a field where you type a word to confirm, an undo toast, approval blocks and a danger zone.
- **Gives it away:** plain shadcn styling with a fill or countdown on the action.
- **From its own demos** (read from its pages, not seen running): https://sureui.com

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 21 items.
  - primitives: `confirm-button` (with a hold mode), `type-to-confirm`, `confirm-switch`, `confirm-menu-item`, `confirm-dialog`, `confirm-popover`, `undo-toast`, `undoable`, `unsaved-changes`, `consequences`, `tool-approval`;
  - blocks: `agent-approval-01`, `danger-zone-01`, `bulk-actions-01`, `settings-save-bar-01`.
- **Needs:** `sonner` (undo toast), `@base-ui/react`, and our shadcn button, checkbox, input and label.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@sureui`), passed on by the main thread.

## When to reach for it

Hold, type or undo to confirm. Try `type-to-confirm` and `confirm-button` first.
