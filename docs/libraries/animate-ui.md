---
name: Animate UI
use_it_for: Standard shadcn controls that move, such as tabs with a sliding highlight and panels that resize
category: [Controls and dials, Morphs and transitions]
tags: [plain ui, springy, morph, rolling digits, css]
tried: yes
made_with: []
link: "https://animate-ui.com"
price: Free
---

# Animate UI

## What it is

Animated versions of the primitives under shadcn/ui, built with Motion by Skyleen (imskyleen on GitHub, about 5,200 stars, last pushed 30 November 2026). It covers Radix, Base UI and React Aria, and has a Vue version and an agent skill (`npx skills add imskyleen/animate-ui`).
- **Licence:** MIT plus the Commons Clause. It allows use in any product but not reselling the components. We publish recordings, not code, so it doesn't limit us.

Source: https://github.com/imskyleen/animate-ui · MIT with the Commons Clause (use in any product; don't sell or redistribute the components)

## How to recognise it

- **On screen** (seen): ordinary shadcn controls that move: a tab highlight that slides between tabs, panels that slide and resize, digits on separate wheels.
- **Gives it away** (seen): it looks exactly like shadcn until it moves; the Sliding Number counts up slowly through every value.
- **Our frames** (seen): `/lab/animate-ui`.

## What it can do, and what it can't

**What worked** (seen):
- **Tabs:** the highlight slides between triggers with a spring, and the contents slide and resize to the new panel. It takes the same `value` / `onValueChange` as shadcn's Tabs, so one state drove both versions side by side.
- **Sliding Number:** each digit rolls on its own wheel, with `decimalPlaces` and `thousandSeparator`. £4,812.40 landed exactly.
- **Theming:** it uses shadcn class names (`bg-muted`, `text-foreground`, `dark:` variants), so it took our theme with no work.
- **No console errors.**

**Watch out:**
- (seen) **Sliding Number is slow to land.**
  - It counts through a fixed, heavily damped spring (stiffness 90, damping 50) that its props don't change. `transition` only affects each digit's roll.
  - A jump from 0 to 4,812.40 took 3–7 s to settle.
  - With `fromNumber` it also counts from that number on every mount, so a tab panel that remounts counts up again.
  - For readouts that should land fast, [NumberFlow](number-flow.md) is better.
- (seen) **It trips our React Compiler lint rules** (`set-state-in-effect`, `refs`, `static-components`) in five installed files. They carry one-line, rule-specific disables; their code is unchanged.
- (read) **Avoid `npx @animate-ui/cli animate all`:** it rewrites every shadcn component's imports across the project. Install the single item through the registry, not the CLI.

**Choosing** (seen): Motion and NumberFlow cover its parts. For our own parts use [Motion](motion.md) directly; for rolling numbers use [NumberFlow](number-flow.md). It suits a standard shadcn control that should move.

## What we tried

### 2026-12-02: Sliding tabs and Sliding Number in the lab

- **Version:** through shadcn 4.21.4, in Next 16.4, React 19.3 and Motion 12.
- **Install:** `npx shadcn@latest add @animate-ui/components-radix-tabs @animate-ui/primitives-texts-sliding-number`.
  - `@animate-ui` is in shadcn's registry directory. The CLI adds it to `components.json` by itself.
  - **Tabs (`components-radix-tabs`) wrote eight files:** two Tabs layers (`components/animate-ui/components/radix/` for shadcn-styled, `…/primitives/radix/` underneath); a highlight effect, an auto-height effect and a Slot; three hooks or helpers (`hooks/use-auto-height`, `hooks/use-controlled-state`, `lib/get-strict-context`).
  - **Sliding Number** wrote two files and added `react-use-measure` (pinned at 2.1.7).
  - **No overwrites:** nothing touched `components/ui`.
  - **Where it lives now:** we moved all ten files, hooks and helpers included, to `components/lab-vendor/animate-ui/` (see the index), and rewrote their `@/` imports.
- **Route:** `app/lab/animate-ui/`, at http://localhost:3010/lab/animate-ui: Day / Week / Month spend tabs.
  - **Left:** Animate UI's Tabs with a Sliding Number figure.
  - **Right:** our stock shadcn Tabs, sharing the same state, for comparison.
- **What we saw:** the spring highlight and resizing panels; digits rolling on their own wheels and landing exactly.
- **What bit us:** Sliding Number took 3–7 s to settle and recounts on every remount; five files needed lint disables.
- **Not measured:** frame cost.
