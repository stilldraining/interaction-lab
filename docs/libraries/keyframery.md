---
name: Keyframery
use_it_for: Motion layer for Vercel's UI SDK, with CSS-written motion and agent views. Needs beta SDK packages
category: [Interface motion, Numbers and split-flap]
tags: [plain ui, springy, snappy, smooth, rolling digits, loader, css]
tried: no
made_with: []
link: "https://keyframery.com"
price: Free
---

# Keyframery

## What it is

Made by keyframery (the site also links BriyanPatel). A free component library for Vercel's UI SDK, with the motion done in plain CSS. Repo has 32 stars and was last pushed 2026-12-02. Found in the shadcn registry directory pass (`@keyframery`).

Source: https://github.com/keyframery/keyframery · MIT

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): quiet, product-style controls whose movement can be switched between Subtle, Calm, Springy, Snappy and Playful: digits that roll, sheets on phones, a thinking line with a light passing through.
- **Gives it away** (read): one motion setting that changes the pace of every control at once, from subtle to playful.
- **Not visible in a clip** (read): depends on `@ui-sdk/core` and `@ui-sdk/react` at `0.1.0-beta.23`; every component page has an Agent view.
- **From its own demos** (read from its pages, not seen running): https://keyframery.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 201–300. All points are read.

- 101 items: 96 components, 2 blocks, 3 other. The site says 96 free components.
- 95 items depend on `@ui-sdk/core` and `@ui-sdk/react` at a beta version; `motion` appears in only one item (the motion tokens).
- Standouts: `motion` and `motion-style` (the speed and style tokens), `number-input` (rolling digits), `agent-pointer`, `reasoning`, `marker`, `message-scroller`, `prompt-composer`.
- Free and MIT. Now also for Vue and Nuxt, per the homepage.
- Cannot be used in a plain shadcn project without adopting the beta SDK. Only worth a look if the lab adopts Vercel's UI SDK; otherwise read its motion tokens for ideas.

## What we tried
