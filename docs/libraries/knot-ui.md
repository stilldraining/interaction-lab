---
name: knot-ui
url: "https://knot-ui.trupal.me"
repo: null
licence: none stated (repo not found)
cost: free
layers: [motion, material]
install: null
status: candidate
verdict: idea bank
good_for: [cinematic hover buttons, 3D folder reveals with floating cards, a dithered view-transition theme toggle, a collapsing pill navbar]
tried_on: null
example: null
---

# knot-ui

## What it is

By the site trupal.me (no named author on its pages). A registry of animated React components for shadcn on Tailwind CSS v4 and Motion. 15 items; no public repo was found.

## How to recognise it

- **On screen:** dark, cinematic buttons and cards that react to hover: glare sweeps, rising overlays, a button that flips in 3D, folders whose lids open with cards fanning out, a navbar that shrinks to a pill on scroll.
- **Gives it away:** folders whose lids open with cards fanning out, a button with canvas snowflakes, avatars orbiting a CTA, and a dithered "hand of god" dark-mode toggle.
- **Not visible in a clip:** item names (fan-folder, open-folder, lift-folder, orbiting-avatars).
- **From its own demos** (read from its pages, not seen running): https://knot-ui.trupal.me

## What it can do, and what it can't

From its site, repo and registry index, Registries 601–631. **Not tried yet.**

- 15 registry items, all type component. Standouts: button (canvas snowflake particles), flip-button (3D flip), glass-button, fan-folder, open-folder, lift-folder, flip-card, navbar, orbiting-avatars, hand-toggle.
- Dependencies are small: motion (navbar), lucide-react (flip-card and hand-toggle), next-themes (hand-toggle). Most buttons use no libraries beyond shadcn conventions.
- No licence or source repo found; the description says Tailwind CSS v4 and Motion.
- Mostly hover-driven; items are small showpieces rather than systems.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@knot-ui`).

## When to reach for it

When a piece needs a tactile hover moment, a folder reveal or a toggle with a view-transition wipe. Try open-folder and hand-toggle first.
