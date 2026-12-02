---
name: Kokonut UI
url: https://kokonutui.com
repo: https://github.com/kokonut-labs/kokonutui
licence: MIT (free items); Kokonut UI Pro is paid
cost: 126 free items; Pro adds premium components, blocks and templates
layers: [behaviour, motion, material]
install: npx shadcn@latest add @kokonutui/wheel-picker @kokonutui/detent-dial @kokonutui/split-flap-text @kokonutui/liquid-glass-card
status: tried
verdict: adopt
good_for: [lens roller (wheel picker with inertia and snap), tactile dials with detents, split-flap boards, physical controls (pull cord and tear button and slide to confirm), glass cards]
tried_on: 2026-12-02
example: app/lab/kokonut/
---

# Kokonut UI

## What it is

A shadcn registry of 126 free components by Kokonut Labs (files credit @dorianbaffier). The repo has about 2,500 stars and was pushed 2 December 2026. Many items are physical-feeling controls: detent dial, wheel picker, pull cord, tear button, hold button, slide to confirm, liquid slider, split-flap and glitch text, receipt printer. It's built with Tailwind, Motion and shadcn.
- **Agent-ready:** its own MCP server (`https://kokonutui.com/mcp`, which adds a skill), `llms.txt`, and the shadcn MCP.
- **Licence:** free items are MIT, credited in each file's header (`@license: MIT`). Kokonut UI Pro is a paid add-on.

## How to recognise it

- **On screen:** physical-feeling controls: a 3D wheel picker you flick, a knob with tick marks that clicks into steps, a split-flap board, a "Now Playing" card with a spinning disc.
- **Gives it away:** careful hardware detail (tick marks, detents, drum curvature) in a clean zinc palette.
- **Our frames:** `/lab/kokonut`: a departures board.

## What it can do, and what it can't

Tried on 2 December 2026 with four items through shadcn 4.21.4, in Next 16.4, React 19.3 and Motion 12.

**Install:**
- `@kokonutui` is in shadcn's registry directory (healthy), and the CLI added it to `components.json` by itself.
- Each item is one file in `components/kokonutui/`, which we moved to `components/lab-vendor/kokonutui/` (see the index).
- They need only `motion`, plus cva and lucide for the glass card. No new packages.

**What worked:**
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
  - `glassEffect` adds an SVG-filter refraction through `backdrop-filter: url()`, which is Chromium-only by its own note.
  - We gave it our own made-up tracks.
- **Theming:** everything used our dark theme with no work (`dark:` classes). Accents are props (`accent="#8a5cff"`).
- **No console errors.**

**Watch out:**
- **Lint:** four files trip our React Compiler rules (mostly `react-hooks/refs`). Each carries a one-line, rule-specific disable; their code is unchanged.
- **The dial's drag must start on the knob itself.** Our test drag began just outside it and did nothing.

## What we made with it

`app/lab/kokonut/`, at http://localhost:3010/lab/kokonut: a **departures board**.
- **The dial** picks a city (nine stops), with a soundcn tick per detent that rises in pitch.
- **The wheel picker** picks the time, with a soft confirm sound when it settles.
- **The split-flap board** shows "CITY HH:MM" in [Departure Mono](departure-mono.md).
- **Sound:** a master switch, off by default.
- **Beside it:** the glass Now Playing card.

## When to reach for it

- **Any control that should feel physical:** pickers, dials, pull cords, tear-off buttons, slide to confirm. Check Kokonut first.
- **The lens roller:** `wheel-picker`.
- **A rotary control with snap:** `detent-dial`.
- **Pair it with [soundcn](soundcn.md)** for ticks and confirms, and with [Departure Mono](departure-mono.md) for boards and HUDs.
- **Credit:** keep the author headers in the files.
