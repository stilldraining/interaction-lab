---
name: Dots UI (dots-swarm)
use_it_for: Only when a reference uses it; its particle handoff is fixed
category: [Particle effects, Morphs and transitions]
tags: [plain ui, dots, particles, morph, canvas 2d]
tried: yes
made_with: []
link: "https://www.npmjs.com/package/dots-swarm"
price: Free (Pro tier exists)
---

# Dots UI (dots-swarm)

## What it is

A small alpha library of select and swarm controls with a built-in particle handoff.

Source: no public repo · check before reuse

## How to recognise it

- **On screen** (seen): a selector whose options are made of a swarm of small dots that fly apart and regroup into the next shape when you change selection.
- **Gives it away** (seen): the particles' hand-off is fixed: they always travel the same way between shapes, so a custom particle look needs our own canvas on top.
- **Our frames** (seen): Vibe Select (`showcase/vibe-select.html`), which pairs Dots UI parts with our own pixel canvas.

## What it can do, and what it can't

- (seen) SwarmSelect parts work.
- (seen) Can't: change the handoff's size, shape or density. Its canvas is hard-coded and looked far fainter than the reference.
- (seen) Otherwise build the field part ourselves; reach for it only if a reference uses Dots UI.

## What we tried

### 2026-10-12: Vibe Select

- **Version:** 0.1.0-alpha.4.
- **Install:** `npm i -E dots-swarm@0.1.0-alpha.4`.
- **Path:** `components/vibe-select/`, shown as Vibe Select (`showcase/vibe-select.html`).
- **What we saw:** its SwarmSelect parts work.
- **What bit us:** the handoff's size, shape and density can't be changed, and its hard-coded canvas looked far fainter than the reference. Vibe Select keeps the SwarmSelect parts but uses our own canvas swarm (`vibe-swarm.ts`) for the handoff.
