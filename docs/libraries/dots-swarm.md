---
name: Dots UI (dots-swarm)
use_it_for: Only when a reference uses it; its particle handoff is fixed
category: [Dot-matrix displays and loaders, Particle effects]
tags: []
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

- **On screen:** a selector whose options are made of a swarm of small dots that fly apart and regroup into the next shape when you change selection.
- **Gives it away:** the particles' hand-off is fixed: they always travel the same way between shapes, so a custom particle look needs our own canvas on top.
- **Our frames:** Vibe Select (`showcase/vibe-select.html`), which pairs Dots UI parts with our own pixel canvas.

## What it can do, and what it can't

- SwarmSelect parts work.
- Can't: change the handoff's size, shape or density. Its canvas is hard-coded and looked far fainter than the reference.

## What we tried

*Before the reshape:* tried on 2026-10-12; install `npm i -E dots-swarm@0.1.0-alpha.4`; example `components/vibe-select/`.

Vibe Select (`components/vibe-select/`) keeps its SwarmSelect parts but uses our own canvas swarm (`vibe-swarm.ts`) for the handoff.

## When to reach for it

Only if a reference uses Dots UI. Otherwise build the field part ourselves.
