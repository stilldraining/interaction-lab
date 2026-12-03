---
name: Kokonut UI
use_it_for: Controls that feel like hardware, such as a departures board with a detent dial, a wheel picker and split-flap text
category: [Controls and dials, Hardware and instrument panels]
tags: [skeuomorphic, wheel picker, dial, split-flap, hold to confirm, slider, drag, glass, refraction, stationery, css]
tried: yes
made_with: []
link: "https://kokonutui.com"
price: "Free (126 items); Pro is a paid add-on"
---

# Kokonut UI

## What it is

A shadcn registry of 126 free components by Kokonut Labs (files credit @dorianbaffier). The repo has about 2,500 stars and was pushed 2 December 2026. Many items are physical-feeling controls: detent dial, wheel picker, pull cord, tear button, hold button, slide to confirm, liquid slider, split-flap and glitch text, receipt printer. It's built with Tailwind, Motion and shadcn.
- **Agent-ready:** its own MCP server (`https://kokonutui.com/mcp`, which adds a skill), `llms.txt`, and the shadcn MCP.
- **Licence:** free items are MIT, credited in each file's header (`@license: MIT`). Kokonut UI Pro is a paid add-on.

Source: https://github.com/kokonut-labs/kokonutui · MIT (free items); Kokonut UI Pro is paid

## How to recognise it

- **On screen** (seen): physical-feeling controls: a 3D wheel picker you flick, a knob with tick marks that clicks into steps, a split-flap board, a "Now Playing" card with a spinning disc.
- **Gives it away** (seen): careful hardware detail (tick marks, detents, drum curvature) in a clean zinc palette.
- **Our frames** (seen): `/lab/kokonut`: a departures board.

## What it can do, and what it can't

Tried on 2 December 2026 with four items through shadcn 4.21.4, in Next 16.4, React 19.3 and Motion 12. Points are seen unless marked read.

**Install** (seen):
- `@kokonutui` is in shadcn's registry directory (healthy), and the CLI added it to `components.json` by itself.
- Each item is one file in `components/kokonutui/`, which we moved to `components/lab-vendor/kokonutui/` (see the index).
- They need only `motion`, plus cva and lucide for the glass card. No new packages.

**What worked** (seen):
- **Wheel Picker** (the **lens roller**):
  - a 3D drum per column, with drag, inertia, rubber-band overscroll on non-looping columns, and tap to jump to a row;
  - `loop` columns, controlled `value` and `onValueChange`.
  - `onValueChange` fires once, when a wheel comes to rest. After a flick that took over two seconds, so put per-row feedback elsewhere.
- **Detent Dial:**
  - a knob you drag around (with momentum), that snaps to `step`;
  - keyboard (arrows, Home, End), and double-click to reset;
  - a readout via `formatValue`.
  - `onValueChange` fires once per detent, so a soundcn tick on each change gives a click per step. We checked: three arrow presses, three clicks.
- **Split-Flap Text:**
  - flips tile by tile to new text (caught mid-flip at "LABOS" on its way to "LAGOS");
  - `length` keeps the board's width fixed.
  - It takes our font from the parent, so Departure Mono at 22 px gave a real departures-board look.
- **Liquid Glass Card:** the file's default export is a "Now Playing" music card: a spinning disc you can scrub, with glass edges. It also exports `LiquidGlassCard` and `LiquidButton`.
  - `glassEffect` adds an SVG-filter refraction through `backdrop-filter: url()`, which is Chromium-only by its own note (read).
  - We gave it our own made-up tracks.
- **Theming:** everything used our dark theme with no work (`dark:` classes). Accents are props (`accent="#8a5cff"`).
- **No console errors.**

**Watch out** (seen):
- **Lint:** four files trip our React Compiler rules (mostly `react-hooks/refs`). Each carries a one-line, rule-specific disable; their code is unchanged.
- **The dial's drag must start on the knob itself.** Our test drag began just outside it and did nothing.

**Where it fits:**
- (read) Check Kokonut first for any control that should feel physical: pickers, dials, pull cords, tear-off buttons, slide to confirm. The lens roller is `wheel-picker`; a rotary control with snap is `detent-dial`.
- (seen) Pair it with [soundcn](soundcn.md) for ticks and confirms, and with [Departure Mono](departure-mono.md) for boards and HUDs.
- **Credit:** keep the author headers in the files.

## What we tried

### 2026-12-02: Departures board in the lab

- **Version:** four items through shadcn 4.21.4, in Next 16.4, React 19.3 and Motion 12.
- **Install:** `npx shadcn@latest add @kokonutui/wheel-picker @kokonutui/detent-dial @kokonutui/split-flap-text @kokonutui/liquid-glass-card`, then moved from `components/kokonutui/` to `components/lab-vendor/kokonutui/`.
- **Route:** `app/lab/kokonut/`, at http://localhost:3010/lab/kokonut: a **departures board**.
  - **The dial** picks a city (nine stops), with a soundcn tick per detent that rises in pitch.
  - **The wheel picker** picks the time, with a soft confirm sound when it settles.
  - **The split-flap board** shows "CITY HH:MM" in [Departure Mono](departure-mono.md).
  - **Sound:** a master switch, off by default.
  - **Beside it:** the glass Now Playing card.
- **What we saw:** the dial ticked once per detent, the wheel picker settled with inertia, the split-flap flipped tile by tile, our dark theme applied with no work, and there were no console errors.
- **What bit us:**
  - Four files trip our React Compiler lint rules (mostly `react-hooks/refs`); each carries a one-line disable.
  - The dial's drag must start on the knob itself.
  - The wheel picker's `onValueChange` fires only when it comes to rest, over two seconds after a flick.
