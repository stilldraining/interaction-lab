---
name: Radix UI
use_it_for: Accessible behaviour under shadcn
category: [Controls and dials]
tags: [plain ui, switch, popover, still, css]
tried: yes
made_with: ["[Particle Toggle](https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR) ([video](file:///C:/Users/Jack/Documents/Code/ui-interaction-replicator/showcase/videos/particle-toggle-round-1.mp4))"]
link: "https://www.radix-ui.com"
price: Free
---

# Radix UI

## What it is

Unstyled accessible primitives by WorkOS. The behaviour layer under shadcn/ui.

Source: https://github.com/radix-ui/primitives · MIT

## How to recognise it

- **On screen** (seen): nothing of its own. Radix is unstyled behaviour; what you see is shadcn's styling on top.
- **Gives it away** (seen): only in the DOM: `data-state="open"`, `data-radix-*` attributes, and focus and keyboard behaviour that just works (arrow keys in menus, Escape to close).
- **Our frames** (seen): under every shadcn control in the pieces; Vibe Select uses it directly.

## What it can do, and what it can't

- (seen) Focus, keyboard, ARIA and dismissal for standard controls. The default behaviour layer for ordinary controls.
- (read) Can't: 2D pads, drag with inertia, hold-to-repeat, undo. See [UI SDK](ui-sdk.md) for those.
- (seen) Measured against UI SDK on the cradle switch (2 December 2026):
  - Radix's switch is a plain button, so **Enter toggles it** as well as Space. UI SDK's doesn't toggle on Enter.
  - State shows as `data-state="checked"`, not `data-checked`.
  - There's **no controller and no change reason**. Physics has to set React state directly, and every `onCheckedChange` is a user press.
  - **The UI SDK agent bridge can't see it.**
- (seen) When something other than the user changes a control (physics, a timeline, an agent), [UI SDK](ui-sdk.md)'s controller and change reasons fit better.

## What we tried

### 2026-10-12: Vibe Select

- **Install:** comes with shadcn (the `radix-ui` package).
- **Path:** `components/vibe-select/`, where plain Radix `Select.Content` replaced Dots UI's handoff.
- **Also:** used through shadcn everywhere.

### 2026-12-02: Cradle switch against UI SDK

- **Path:** the Radix half of the cradle switch, `app/lab/ui-sdk/_components/cradle-radix.tsx`.
- **What we saw:** Enter toggles Radix's switch as well as Space, and state shows as `data-state="checked"`.
- **What bit us:** no controller and no change reason, so physics has to set React state directly; the UI SDK agent bridge can't see it.
