---
name: SureUI
use_it_for: Safe confirm steps for risky actions, like hold to confirm, type to confirm and an undo toast
category: [Controls and dials]
tags: [plain ui, flat, hold to confirm, toast stack, css]
tried: no
made_with: []
link: "https://sureui.com"
price: Free
---

# SureUI

## What it is

Confirmation components for shadcn/ui on Base UI, by Aidan McAlister: undo, hold to confirm, type to confirm, approvals. 2 stars, pushed 30 November 2026. Candidate from the shadcn registry index (`@sureui`), passed on by the main thread.

Source: https://github.com/aidankmcalister/sureui · MIT

## How to recognise it

- **On screen** (read): shadcn-looking confirm patterns: a button you hold to confirm (it fills while held), a field where you type a word to confirm, an undo toast, approval blocks and a danger zone.
- **Gives it away** (read): plain shadcn styling with a fill or countdown on the action.
- **From its own demos** (read from its pages, not seen running): https://sureui.com

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 21 items.
  - primitives: `confirm-button` (with a hold mode), `type-to-confirm`, `confirm-switch`, `confirm-menu-item`, `confirm-dialog`, `confirm-popover`, `undo-toast`, `undoable`, `unsaved-changes`, `consequences`, `tool-approval`;
  - blocks: `agent-approval-01`, `danger-zone-01`, `bulk-actions-01`, `settings-save-bar-01`.
- **Worth trying first:** `type-to-confirm` and `confirm-button`.
- **Needs:** `sonner` (undo toast), `@base-ui/react`, and our shadcn button, checkbox, input and label.

## What we tried
