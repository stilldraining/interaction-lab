---
name: React Three Fiber
use_it_for: three.js as React components
category: [3D and splats]
tags: [3d mesh, splats, shader, three.js, webgl]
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

- **On screen** (seen): the same as three.js; R3F is how it's written in React. Nothing visual gives it away.
- **Our frames** (seen): `/lab/spark`.

## What it can do, and what it can't

All seen in the Spark trial unless marked.

- (seen) **The default for any 3D in this project.**
- (seen) **Next setup.** The `<Canvas>` lives in a `"use client"` file, loaded with `next/dynamic(() => import(…), { ssr: false })` from another client component. That works, and the page around it stays a Server Component.
- (seen) **Third-party three.js objects** (Spark's `SparkRenderer` and `SplatMesh`) mount with `<primitive object={…} />`. `useThree((s) => s.gl)` gives the renderer, and `useFrame` drives updates.
- (seen) **Props that just work:** `dpr` (including below 1, for pixel art), `gl={{ antialias: false }}`, `camera`, `onPointerDown`, `className`, `role` and `aria-label` on the canvas wrapper.
- (seen) **React lint:** the compiler rules reject assigning to objects held in `useMemo`/`useState` from `useFrame`. Put imperative three.js code in a plain module and call its methods.
- (seen) **Warning:** R3F's clock triggers three 0.187's `THREE.Clock` deprecation warning.

## What we tried

### 2026-12-02: Spark splat island

- **Versions:** 9.8.2, with three 0.187.0, React 19.3 and Next 16.4 (Turbopack).
- **Install:** `npm i -E @react-three/fiber@9.8.2`.
- **Route:** `app/lab/spark/`, the [Spark](spark.md) splat island.
- **What we saw:** the client-only `<Canvas>` loaded through `next/dynamic` with `ssr: false` kept the page a Server Component, and Spark's objects mounted with `<primitive>`.
- **What bit us:** the React compiler lint rules reject assigning to `useMemo`/`useState` objects from `useFrame`, and R3F's clock triggers three 0.187's `THREE.Clock` deprecation warning.
