---
name: UI SDK
use_it_for: Controls whose state is changed by physics, a timeline or an agent, with the accessible state kept true
category: [Controls and dials]
tags: [plain ui, switch, drag, simulated, skeuomorphic, css]
tried: yes
made_with: []
link: "https://ui-sdk.dev"
price: Free
---

# UI SDK

## What it is

Vercel Labs' library of UI behaviours, with shadcn as its main author. It covers focus, keyboard, selection, dismissal, popups and drag, with the ARIA they need. About 50 unstyled components are built from those behaviours, with adapters for React, Vue, Svelte, Solid, Angular and web components. It has an agent bridge that lets an LLM read and operate the components directly. It's in beta, releasing almost daily. The research brief has the full background (see [alive-ui-toolkit.md](../research/alive-ui-toolkit.md#ui-sdk-in-depth)).

Source: https://github.com/vercel-labs/ui · Apache-2.0

## How to recognise it

- **On screen** (seen): nothing of its own; unstyled behaviour.
- **Gives it away** (seen): controls driven by something other than a click: a cradle switch whose balls swing by physics, or an agent operating the UI.
- **Our frames** (seen): `/lab/ui-sdk`: the Newton's cradle switch.

## What it can do, and what it can't

**What worked** (seen, in `/lab/ui-sdk`):
- **The controller pattern does exactly what physics-driven controls need.**
  - The physics calls `controller.setChecked(side > 0, { reason: "imperative" })`, and the switch's state, ARIA, `data-checked` styling and the agent's snapshot all follow.
  - A press, a key or an agent call comes back through `onCheckedChange(next, details)`. There, `details.reason` and `details.source` tell the physics' own report (`imperative`, not `agent`) apart from changes that should kick the physics.
  - The change logic is two lines.
- **The agent bridge works with no setup.**
  - `createAgent().snapshot()` returned the switch as `{ component: "switch", label: "Studio lights", checked, actions: ["setChecked"] }`. It took the label from `aria-labelledby`.
  - `act({ steps: [{ ref: "Studio lights", action: "setChecked", args: [true] }] })` flipped it. The callback saw `source: "agent"`, so the physics animated the agent's change like a press.
  - The Radix switch on the same page doesn't appear in the snapshot at all.
- **The docs and skill ship in the package.**
  - `node_modules/@ui-sdk/react/docs/llms.txt` indexes per-component pages (`docs/components/switch.md`).
  - `@ui-sdk/core/skills/ui-sdk/SKILL.md` says to read those, never to hand-roll a `role="switch"`, to declare the CSS layer and to name every control.
  - The docs were accurate for everything we used.
- **State styling uses attributes:** `data-checked` and `data-unchecked` (Tailwind `data-checked:`, or `in-data-checked:` for a child). Radix uses `data-state="checked"`.
- **Server Components:** the page is a Server Component, and the files that use the parts are `"use client"`. No provider was needed.

**Differences from Radix that we measured** (seen):
- **Enter.** On UI SDK it does nothing (by design, Enter submits a form, per its docs and the WAI-ARIA pattern). Radix's switch is a plain button, so Enter toggles it. Space toggles both.
- **Physics wiring.** With Radix there's no controller and no change reason. The physics sets React state directly, and every `onCheckedChange` is a user press. It works, but an agent can only drive it by clicking. The two wrappers came to 53 lines (UI SDK) and 44 (Radix); the difference is the controller and the reason check.
- **Radix stays the default** for ordinary controls, through shadcn.

**Costs and limits:**
- (seen) **CSS layer.** It needs `@layer ui-sdk;` at the top of `globals.css`, above `@import "tailwindcss"`. That's now in place, with a comment.
- (seen) **No Motion integration.** Its animation is CSS-first (`data-starting-style`). In our cradle Motion wasn't needed: the physics writes transforms directly.
- (read) **Shadcn-first rule.** No shadcn registry, so using it breaks the rule. The user approved an exception for `app/lab/ui-sdk/` only. Keep it to that control's route; revisit adopting it when shadcn/ui ships a UI SDK base or registry, or at 1.0.
- (read) **Beta.** A release a day; pin the exact version.
- (read) **No tests.** The skill expects tests (an agent test for every interface), but the project has no test runner yet, so there are none.

**Not verified:** screen-reader output, and the WebMCP `registerTools` path.

**Next to try** (read):
- **Behaviours Radix doesn't have** (2D pad, drag to reorder, hold-to-repeat, undo stack). Try those before writing our own.
- **Registries built on it** (found 2 December 2026, not tried): [Kino](kino.md) (about 100 items, motion roles and feels), [uiset](uiset.md) (55 skinned components with sound and haptics), [Liquid Glass Interface](liquid-glass-interface.md) (glass controls) and two items in [Creative UI](creative-ui.md). Most pin a beta (`0.1.0-beta.13` to `beta.20`), so trying them means taking a pinned UI SDK version with them.

## What we tried

### 2026-12-02: Newton's cradle switch, built twice

- **Version:** `0.1.0-beta.23`, in Next 16.4 and React 19.3.
- **Install:** `npm i -E @ui-sdk/core@0.1.0-beta.23 @ui-sdk/react@0.1.0-beta.23`.
- **Route:** `app/lab/ui-sdk/`, at http://localhost:3010/lab/ui-sdk: **a cradle switch, built twice** (UI SDK and Radix). The idea comes from Chris Tate's Newton's cradle switch on [ui-feed.dev](ui-feed.md); the design and physics are our own.
- **The cradle:** four chrome balls hang from a frame. The switch's thumb is a fifth ball sitting in a recessed track in the middle of the row, with an LED that glows green when on.
  - Pull an outer ball out and let it go: it knocks through the row, and a hard enough throw sends the thumb across, which flips the switch.
  - Press the switch, use Space, or ask the agent: the thumb drives across and knocks the far balls out.
- **Files:**
  - `cradle-sim.ts`: the physics, with no React, about 240 lines.
    - **Bodies:** pendulum balls plus a thumb on a rail with a bistable latch, colliding in 1D with restitution 0.92, in fixed 1/600 s substeps.
    - **Commit:** the thumb commits a side when it crosses the middle.
    - **Lock:** it locks at the end it arrives at until the balls it struck calm down (up to 5 s).
    - **Rest:** a slow thumb resting at its stop is clamped before collisions, so the latch can't push the ball beyond it.
  - `cradle-rig.tsx`: the frame, wires and balls. It runs the frame loop only while something moves, handles dragging a ball, and moves the switch's thumb through `[data-cradle-thumb]`. It skips the physics under reduced motion.
  - `cradle-ui-sdk.tsx` and `cradle-radix.tsx`: the only difference between the two versions.
  - `agent-panel.tsx`: "Read the page" shows `agent.snapshot()`, and "Agent: lights on/off" calls `agent.act()`.
- **Checks:**
  - **Headless:** a Node script ran the physics through seven cases, all passing.
    - A press stays on, with no knock-back.
    - A press off stays off.
    - A full throw from either side flips it.
    - A weak throw doesn't.
    - A quick on-then-off ends off.
    - A throw of the inner ball, which pushes the outer one, flips it.
    - A press settles in about 8 s.
  - **In the browser:** a press, an agent call and a real mouse throw each flipped the switch, and the ARIA state, the LED and the snapshot all agreed.
- **What bit us:**
  - Without the lock, the return swing knocked the thumb straight back.
  - It needs `@layer ui-sdk;` at the top of `globals.css`, above `@import "tailwindcss"`.
  - Enter doesn't toggle the switch, by design, unlike Radix.
