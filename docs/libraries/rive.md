---
name: Rive
use_it_for: "Designer-made animated widgets and characters from a `.riv` file, driven from React by two-way data binding"
category: [Interface motion]
tags: [vector, smooth, meter, canvas 2d, webgl2]
tried: yes
made_with: []
link: "https://rive.app"
price: Runtime free; the editor needs a paid plan to export files
---

# Rive

## What it is

A design tool and runtime for interactive animation, by Rive Inc. A designer builds an artboard in the Rive editor with a state machine and a **view model** (typed properties: numbers, strings, enums, colours, triggers, lists). They export it as a `.riv` file, and the runtime plays it on a canvas. `@rive-app/react-canvas` 4.41.0 wraps `@rive-app/canvas` 2.54.0 (Canvas 2D renderer, wasm core). There's also `@rive-app/react-webgl2`.

Source: https://github.com/rive-app/rive-react · MIT runtime; editor is commercial

## How to recognise it

- **On screen** (seen): crisp vector animation with characters or dashboards that change state smoothly when data or input changes.
- **Gives it away** (seen): designer-made illustration motion (squash, easing, layered parts) drawn on a canvas, reacting live to values.
- **Our frames** (seen): `/lab/rive`: Rive's stocks dashboard driven by data binding.

## What it can do, and what it can't

Tried on 2 December 2026 with 4.41.0 in Next 16.4 and React 19.3. Marked seen unless it says read.

**Data binding works in both directions** (seen). `useRive({ src, artboard, stateMachine, autoBind: false })`, then:
- `useViewModel(rive, { name })` and `useViewModelInstance(vm, { rive })` bind a copy of the file's view model;
- `useViewModelInstanceNumber`, `…String`, `…Enum`, `…Color` and `…Trigger` give a `value` and a setter for one property path (`"apple/stockChange"`).

**What we checked** (seen):
- **React → Rive:**
  - a title string, three row names, a root colour;
  - three numbers from shadcn Sliders;
  - an enum: the logo shape (`values` lists the options: triangle, square, circle);
  - a trigger (spin the logo).
- **Rive → React:**
  - a trigger the artboard fires when its own button is clicked (two clicks counted in React);
  - a colour the file works out from each number (red below zero, green above), read back and shown as a swatch.
- **The file animates changes itself.** Moving a slider to 100 made the bar and label ease up to 100%. The motion is in the file, so React only sets the target.
- **No console errors.** The row names are ours (EDGE, CORE, MESH), so nothing reads as real stock data.

**It loads its wasm from a CDN by default** (seen). The runtime fetches `rive.wasm` (2.35 MB) from unpkg, with jsdelivr as a fallback. We serve the installed copy from a route handler (`app/lab/rive/wasm/[name]/route.ts`) and point `RuntimeLoader.setWasmUrl` / `setWasmFallbackUrl` at it. Then nothing loads from a CDN, and the wasm always matches the JS version.

**It needs the browser** (seen). Render it through `next/dynamic` with `ssr: false` from a client component.

**Deprecated in 4.x** (read, from its types): state machine inputs (`useStateMachineInput`) and Rive Events. The types point to data binding instead, so use view models for anything new.

**When it pays off** (read):
- A designer hands over a `.riv`, or the work is a character or gauge with many states that would be heavy to hand-code. React drives it through data binding.
- Only when someone works in its editor. For motion we author ourselves in code, use [Motion](motion.md), and [Paper shaders](paper-shaders.md) for shader looks.

**Can't** (read):
- Make or change the artwork in code. Every shape, state and animation comes from a `.riv` made in the editor, and exporting needs a paid plan. Without a designer or a bought file, it's a player only, so every use needs editor work we can't do in code.
- Use our tokens or fonts unless the file exposes them as view-model properties.

**Not measured** (seen): frame cost and load time. The pane was in dev mode; there the wasm took about 1.5 s, but dev timings say little. The JS chunk was about 180 KB over the wire, plus the wasm.

## What we tried

### 2026-12-02: Stocks dashboard driven by data binding

- **Version:** `@rive-app/react-canvas` 4.41.0 (wrapping `@rive-app/canvas` 2.54.0), in Next 16.4 and React 19.3.
- **Install:** `npm i -E @rive-app/react-canvas@4.41.0`.
- **Route:** `app/lab/rive/`, at http://localhost:3010/lab/rive.
- **The file:** Rive's own `stocks.riv` from the [rive-react examples](https://github.com/rive-app/rive-react/tree/main/examples/public) (MIT, © 2021 Rive). It's fetched at runtime from GitHub and isn't in our repo.
- **The page:** a data-bound dashboard (`_components/stocks-panel.tsx`) with three sliders, a "Live feed" switch (new values every 2 s), a logo-shape select and a "Spin logo" button. Under the sliders are colour swatches and a press count read back from Rive.
- **What we saw:** data binding worked both ways; the file eased its own bars and labels to each new value; no console errors.
- **What bit us:** the runtime fetches its wasm from unpkg by default, so we serve the installed copy from `app/lab/rive/wasm/[name]/route.ts`. It needs `next/dynamic` with `ssr: false`.
