---
name: Fluid Functionalism
url: https://www.fluidfunctionalism.com
repo: https://github.com/mickadesign/fluid-functionalism
licence: MIT
cost: free
layers: [motion, behaviour]
install: null
status: candidate
verdict: idea bank
good_for: [proximity hover, spring presets, font-weight transitions, queued stack that fans out and morphs into the sent message, deny or approve that morphs into the answer]
tried_on: null
example: null
---

# Fluid Functionalism

## What it is

A design system of "fluid" components by Micka Touillaud (mickadesign): proximity hover, springs, font-weight transitions and animated focus rings, on Motion with Radix or Base UI. About 1,200 stars, pushed 2 December 2026.

## How to recognise it

- **On screen:** calm, precise controls with proximity hover (a highlight that follows the pointer between items), springy focus rings, and text whose font weight eases.
- **Gives it away:** the hover highlight gliding between list items, and weight transitions in Inter.
- **From its own demos** (read from its pages, not seen running): https://www.fluidfunctionalism.com

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 95 entries.
  - `queued-stack`: a Sonner-style stack that fans out on hover, reorders by drag and morphs into the sent message;
  - `confirmation`: Deny or Approve that morphs into the answer in the same slot;
  - also `thinking-indicator` (a morphing SVG path), `springs`, `font-weight` tokens (assumes Inter), `fluid-provider`, `use-fluid-hover`, `slider`, `switch`, `tabs`, `ask-user-questions`.
- **Needs:** `motion` (54 items), Radix or `@base-ui/react`, `lucide-react`, cva. Items pull a shared chain (springs, tokens, type scale and contexts), so one component brings several files.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@fluid`), passed on by the main thread.

## When to reach for it

The accept or dismiss stack that morphs, and proximity hover. Try `queued-stack` and `confirmation`.
