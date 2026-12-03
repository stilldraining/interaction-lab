---
name: Fluid Functionalism
use_it_for: Calm controls with a hover highlight that glides between items, and an accept or dismiss stack that morphs into the answer
category: [Interface motion, Toasts and card stacks]
tags: [plain ui, springy, magnetic, toast stack, morph, drag, loader, slider, switch]
tried: no
made_with: []
link: "https://www.fluidfunctionalism.com"
price: Free
---

# Fluid Functionalism

## What it is

A design system of "fluid" components by Micka Touillaud (mickadesign): proximity hover, springs, font-weight transitions and animated focus rings, on Motion with Radix or Base UI. About 1,200 stars, pushed 2 December 2026. Candidate from the shadcn registry index (`@fluid`), passed on by the main thread.

Source: https://github.com/mickadesign/fluid-functionalism · MIT

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): calm, precise controls with proximity hover (a highlight that follows the pointer between items), springy focus rings, and text whose font weight eases.
- **Gives it away** (read): the hover highlight gliding between list items, and weight transitions in Inter.
- **From its own demos** (read from its pages, not seen running): https://www.fluidfunctionalism.com

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 95 entries.
  - `queued-stack`: a Sonner-style stack that fans out on hover, reorders by drag and morphs into the sent message;
  - `confirmation`: Deny or Approve that morphs into the answer in the same slot;
  - also `thinking-indicator` (a morphing SVG path), `springs`, `font-weight` tokens (assumes Inter), `fluid-provider`, `use-fluid-hover`, `slider`, `switch`, `tabs`, `ask-user-questions`.
- **Worth trying first:** `queued-stack` and `confirmation`.
- **Needs:** `motion` (54 items), Radix or `@base-ui/react`, `lucide-react`, cva. Items pull a shared chain (springs, tokens, type scale and contexts), so one component brings several files.

## What we tried
