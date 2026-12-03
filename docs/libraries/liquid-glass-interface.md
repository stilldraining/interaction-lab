---
name: Liquid Glass Interface
use_it_for: Glass controls that might work beyond Chromium, such as a slide-to-confirm pill and sliders whose thumbs open into lenses
category: [Glass and refraction, Controls and dials]
tags: [glass, refraction, plain ui, hold to confirm, slider, switch, webgl2]
tried: no
made_with: []
link: "https://liquidglass.onemorethink.dev"
price: Free
---

# Liquid Glass Interface

## What it is

18 glass UI items (button, tabs, slider, switch, select, slide to confirm and more) by bilalgursen, drawn by one WebGL2 lens with behaviour from Vercel's UI SDK. About 500 stars, pushed 2 December 2026. The registry's listed homepage (liquid-glass-interface.pages.dev) redirects to liquidglass.onemorethink.dev. Candidate from the shadcn registry index (`@liquid-glass`), passed on by the main thread.

Source: https://github.com/bilalgursen/liquid-glass · MIT

## How to recognise it

- **On screen** (seen in its demos): a dark, minimal page with glass controls: a slide-to-confirm pill with a round white thumb, sliders and switches whose thumbs swell into lenses that bend the page behind them.
- **Gives it away** (seen in its demos): the same refraction look in every control, with clean white-on-black styling. Not to confuse with Liquefy UI (thick bright edges over colourful paint) or Liquikit (glowing outlined icons).
- **Not visible in a clip** (read): one WebGL lens draws every glass surface.
- **From its own demos** (seen in the browser, 2 December 2026): https://liquidglass.onemorethink.dev

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 18 items: `slide-to-confirm`, `slider`, `switch`, `tabs`, `checkbox`, `action-button`, `dialog`, `liquid-glass` (the bundle).
- **Worth trying first:** `slide-to-confirm` and `slider`. Compare with [canvas-ui](canvas-ui.md) and [Liquikit](liquikit.md).
- **Tech:** one WebGL2 context draws every glass surface; without WebGL2, or with reduced motion, each falls back to CSS. A WebGL lens needs no `backdrop-filter`, so it's likely cross-browser (untested).
- **Needs:** `@ui-sdk/core` and `@ui-sdk/react` pinned at `0.1.0-beta.13` for most items; `three` for slider, switch and checkbox. `slide-to-confirm` lists no dependencies.

## What we tried
