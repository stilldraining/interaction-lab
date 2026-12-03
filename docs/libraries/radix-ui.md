---
name: Radix UI
use_it_for: Accessible behaviour under shadcn
category: [Controls and dials]
tags: []
tried: yes
made_with: ["[Particle Toggle](https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR)", "[Deployment Deck](https://claude.ai/artifact/JdGfec9yEbNMBW3ZnCmcUy)"]
link: "https://www.radix-ui.com"
price: Free
---

# Radix UI

## What it is

Unstyled accessible primitives by WorkOS. The behaviour layer under shadcn/ui.

Source: https://github.com/radix-ui/primitives · MIT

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

## What we tried

*Before the reshape:* tried on 2026-10-12; install `comes with shadcn (radix-ui package)`; example `components/vibe-select/`.

Used through shadcn everywhere. Used directly in Vibe Select (`components/vibe-select/`), where plain Radix `Select.Content` replaced Dots UI's handoff, and in the Radix half of the cradle switch (`app/lab/ui-sdk/_components/cradle-radix.tsx`).

## When to reach for it

The default behaviour layer for ordinary controls. When something other than the user changes a control (physics, a timeline, an agent), [UI SDK](ui-sdk.md)'s controller and change reasons fit better.
