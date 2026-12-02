---
name: drei
url: https://drei.docs.pmnd.rs
repo: https://github.com/pmndrs/drei
licence: MIT
cost: free
layers: [3D, material]
install: npm i -E @react-three/drei@10
status: candidate
verdict: adopt
good_for: [R3F helpers, MeshTransmissionMaterial glass]
matches: [glass and neon rim]
tried_on: null
example: null
---

# drei

## What it is

pmndrs' helper library for R3F. drei 11 alpha conflicts with React 19.3, so stay on 10.

## What it can do, and what it can't

From the brief: `MeshTransmissionMaterial` gives real refraction on meshes (verdict **try**; heavy on the GPU).

## What we made with it

Nothing yet. This entry is seeded from the [research brief](../research/alive-ui-toolkit.md) and hasn't been tried.

## When to reach for it

With R3F, before writing a helper ourselves.
