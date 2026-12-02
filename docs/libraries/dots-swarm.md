---
name: Dots UI (dots-swarm)
url: https://www.npmjs.com/package/dots-swarm
repo: null
licence: check before reuse
cost: free (Pro tier exists)
layers: [behaviour, field]
install: npm i -E dots-swarm@0.1.0-alpha.4
status: adopted
verdict: watch
good_for: [particle-handoff selects]
matches: [particle shape morph]
tried_on: 2026-10-12
example: components/vibe-select/
---

# Dots UI (dots-swarm)

## What it is

A small alpha library of select and swarm controls with a built-in particle handoff.

## What it can do, and what it can't

- SwarmSelect parts work.
- Can't: change the handoff's size, shape or density. Its canvas is hard-coded and looked far fainter than the reference.

## What we made with it

Vibe Select (`components/vibe-select/`) keeps its SwarmSelect parts but uses our own canvas swarm (`vibe-swarm.ts`) for the handoff.

## When to reach for it

Only if a reference uses Dots UI. Otherwise build the field part ourselves.
