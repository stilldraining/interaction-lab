---
name: Leva
url: https://github.com/pmndrs/leva
repo: https://github.com/pmndrs/leva
licence: MIT
cost: free
layers: [behaviour]
install: npm i -E leva@0.10.1
status: adopted
verdict: adopt
good_for: [live tuning panels for shader, physics and scene settings in lab routes, sliders, toggles and colours with zero UI code]
tried_on: 2026-12-02
example: app/lab/spark/_components/island-scene.tsx
---

# Leva

## What it is

pmndrs' tweak panel for React. Call `useControls({...})` and a floating panel appears with sliders, checkboxes, colour pickers and folders; the hook returns the current values. 0.10.1 was last published in October 2025, so it's slow-moving, but it supports React 18 and 19. It pulls in Radix portal and tooltip, Stitches, zustand 3 and use-gesture.

## How to recognise it

- **On screen:** a small dark floating panel, top right, with folders, sliders, colour swatches and dropdowns for tuning values live.
- **Gives it away:** its compact grey styling and monospace labels, and that the values change the scene as you drag.
- **Our frames:** the tuning panel in `/lab/spark`.

## What it can do, and what it can't

Tried on 2 December 2026 with 0.10.1 in Next 16.4 and React 19.3, on the Spark island.
- **No setup:** a schema with ranges (`{ value, min, max, step, label }`), booleans and `folder({...})` gave a panel top right, and its values went straight into R3F props.
- **It renders in the DOM, not the canvas,** so `useControls` can sit in the component that owns the `<Canvas>`.
- **Changes are live:** typing 0 into "orbit speed" stopped the camera at once while the crystal kept animating.
- **No warnings** with React 19.3; nothing appeared in the console.
- **Each control has an `id`** (`orbitSpeed`, `crystal.ior` and so on), which makes it easy to drive from tests.

**Can't (by design):** be part of a finished UI. It's a developer panel with its own look. Hide it (`<Leva hidden />`) or remove it outside lab routes.

## What we made with it

The Spark island's tuning panel (`app/lab/spark/_components/island-scene.tsx`):
- **orbit speed**;
- **a crystal folder:** show, ior, thickness, aberration, roughness, distortion. These go straight into drei's `MeshTransmissionMaterial`.

Our orbit maths uses angle = time × speed, so changing the speed jumps the camera. That's a quirk of our code, not Leva's.

## When to reach for it

- **Any lab experiment with numbers to tune:** shader uniforms, physics constants, colours, timings. Faster than building controls.
- **When the tuning is done,** copy the chosen values into the code as constants, so showcases ship without the panel.
- **For in-product controls,** use shadcn components instead.
