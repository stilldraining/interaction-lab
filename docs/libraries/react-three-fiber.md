---
name: React Three Fiber
use_it_for: three.js as React components
category: [3D and splats]
tags: []
tried: yes
made_with: []
link: "https://r3f.docs.pmnd.rs"
price: Free
---

# React Three Fiber

## What it is

pmndrs' React renderer for three.js. 9.8 supports React up to 19.3.

Source: https://github.com/pmndrs/react-three-fiber · MIT

## How to recognise it

- **On screen:** the same as three.js; R3F is how it's written in React. Nothing visual gives it away.
- **Our frames:** `/lab/spark`.

## What it can do, and what it can't

Tried on 2 December 2026 with 9.8.2, three 0.187.0, React 19.3 and Next 16.4 (Turbopack):
- **Next setup.** The `<Canvas>` lives in a `"use client"` file, loaded with `next/dynamic(() => import(…), { ssr: false })` from another client component. That works, and the page around it stays a Server Component.
- **Third-party three.js objects** (Spark's `SparkRenderer` and `SplatMesh`) mount with `<primitive object={…} />`. `useThree((s) => s.gl)` gives the renderer, and `useFrame` drives updates.
- **Props that just work:** `dpr` (including below 1, for pixel art), `gl={{ antialias: false }}`, `camera`, `onPointerDown`, `className`, `role` and `aria-label` on the canvas wrapper.
- **React lint:** the compiler rules reject assigning to objects held in `useMemo`/`useState` from `useFrame`. Put imperative three.js code in a plain module and call its methods.
- **Warning:** R3F's clock triggers three 0.187's `THREE.Clock` deprecation warning.

## What we tried

*Before the reshape:* tried on 2026-12-02; install `npm i -E @react-three/fiber@9.8.2`; example `app/lab/spark/`.

The [Spark](spark.md) splat island, `app/lab/spark/`.

## When to reach for it

Any 3D in this project.
