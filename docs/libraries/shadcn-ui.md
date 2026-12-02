---
name: shadcn/ui
url: https://ui.shadcn.com
repo: https://github.com/shadcn-ui/ui
licence: MIT
cost: free
layers: [behaviour, material]
install: npx shadcn@latest add <component>
status: adopted
verdict: adopt
good_for: [standard controls, tokens and theming, installing other registries]
matches: [hairline dark card]
tried_on: 2026-10-11
example: components/ui/
---

# shadcn/ui

## What it is

Copy-in React components on Radix (or Base UI) and Tailwind, by shadcn. Also a CLI and registry format that other libraries (Skecher UI, canvas-ui, illos) ship through.

## What it can do, and what it can't

- Gives every standard control, owned as source in `components/ui/`.
- Its registry format is how third-party parts install, and how our own kit could be packaged for our agents.
- Can't: anything "alive". It's the base the motion, material and field layers sit on.

## What we made with it

Every replica uses its parts. 24 components are installed in `components/ui/`.

## When to reach for it

Always first, per CLAUDE.md. Reach past it only for motion, material and field layers.
