---
name: UI Loft
url: "https://uiloft.dev"
repo: null
licence: proprietary (UI Loft keeps copyright; free for personal and commercial projects but no resale, redistribution or scraping)
cost: free items install without a key; paid items and templates need a UI Loft licence key (prices not found)
layers: [motion, material, behaviour]
install: null
status: candidate
verdict: idea bank
good_for: [quirky tactile buttons and toggles, liquid and ferrofluid effects, self-drawing animated icons, text effects on real objects]
tried_on: null
example: null
---

# UI Loft

## What it is

Made by UI Loft (no individual credited on the pages read); the site lists 1,464 items including templates, apps and wireframes. No public repo found.

## How to recognise it

- **On screen:** Each button, toggle or loader is a small themed object: a bubble-wrap button that pops, a ferrofluid magnet button, a rocker switch, a glass vial that fills, a twist cube loader. Icons draw themselves on hover.
- **Gives it away:** Controls drawn as little physical objects (bubble wrap, ferrofluid, glass vial, rocker switch), and icons that draw themselves on hover.
- **Not visible in a clip:** Very long descriptive names (`ferrofluid-toggle`, `diorama-text`, `filament-text`, `gooey-dots-loader`, `droplet-sidebar`), files split into a component plus a `-motion.ts`, and almost no dependencies beyond lucide-react.
- **From its own demos** (read from its pages, not seen running): https://uiloft.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- Registry has 1087 items: 954 components and 133 blocks. Site counts: 493 icons, 128 buttons, 112 text effects, 70 theme toggles, 54 backgrounds, 122 sections.
- Standouts: `magnetic-button`, `ferrofluid-toggle`, `liquid-glass-toggle`, `particle-toggle`, `bubble-wrap-button`, `upload-button`, `tilt-card`, `particle-text`, `glitch-text`, `ring-text`, `drum-word-text`, `gyroscope-loader`, `twist-cube-loader`.
- Dependencies: only lucide-react in the registry data; motion appears to be hand-written CSS or TS rather than a library.
- Tools on the site: Theme Studio, Background Studio, Motion Studio (beta), Chart Studio and Icon Studio.
- Install by `npx shadcn@latest add https://uiloft.dev/r/<name>.json`; paid ones fail without a licence key. Which registry items are paid was not shown in the registry data.
- Its licence forbids scraping with bots or AI agents and training AI models on it.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@uiloft`).

## When to reach for it

Reach for it when a piece wants a charming physical-object control or a quick liquid effect with no motion dependency. Try `@uiloft/ferrofluid-toggle` or `@uiloft/magnetic-button` first.
