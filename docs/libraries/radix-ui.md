---
name: Radix UI
url: https://www.radix-ui.com
repo: https://github.com/radix-ui/primitives
licence: MIT
cost: free
layers: [behaviour]
install: comes with shadcn (radix-ui package)
status: adopted
verdict: adopt
good_for: [accessible behaviour, focus and keyboard, popups]
tried_on: 2026-10-12
example: components/vibe-select/
---

# Radix UI

## What it is

Unstyled accessible primitives by WorkOS. The behaviour layer under shadcn/ui.

## How to recognise it

- **On screen:** nothing of its own. Radix is unstyled behaviour; what you see is shadcn's styling on top.
- **Gives it away:** only in the DOM: `data-state="open"`, `data-radix-*` attributes, and focus and keyboard behaviour that just works (arrow keys in menus, Escape to close).
- **Our frames:** under every shadcn control in the pieces; Vibe Select uses it directly.

## What it can do, and what it can't

- Focus, keyboard, ARIA and dismissal for standard controls.
- Can't: 2D pads, drag with inertia, hold-to-repeat, undo. See [UI SDK](ui-sdk.md) for those.
- Measured against UI SDK on the cradle switch (2 December 2026):
  - Radix's switch is a plain button, so **Enter toggles it** as well as Space. UI SDK's doesn't toggle on Enter.
  - State shows as `data-state="checked"`, not `data-checked`.
  - There's **no controller and no change reason**. Physics has to set React state directly, and every `onCheckedChange` is a user press.
  - **The UI SDK agent bridge can't see it.**

## What we made with it

Used through shadcn everywhere. Used directly in Vibe Select (`components/vibe-select/`), where plain Radix `Select.Content` replaced Dots UI's handoff, and in the Radix half of the cradle switch (`app/lab/ui-sdk/_components/cradle-radix.tsx`).

## When to reach for it

The default behaviour layer for ordinary controls. When something other than the user changes a control (physics, a timeline, an agent), [UI SDK](ui-sdk.md)'s controller and change reasons fit better.
