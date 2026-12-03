---
name: Liquid Glass Interface
url: https://liquidglass.onemorethink.dev
repo: https://github.com/bilalgursen/liquid-glass
licence: MIT
cost: free
layers: [material, behaviour]
install: null
status: candidate
verdict: idea bank
good_for: [a full glass control set drawn by one WebGL2 lens, slide to confirm, slider and switch whose thumbs open into lenses, tabs where the selection travels as a lens]
tried_on: null
example: null
---

# Liquid Glass Interface

## What it is

18 glass UI items (button, tabs, slider, switch, select, slide to confirm and more) by bilalgursen, drawn by one WebGL2 lens with behaviour from Vercel's UI SDK. About 500 stars, pushed 2 December 2026. The registry's listed homepage (liquid-glass-interface.pages.dev) redirects to liquidglass.onemorethink.dev.

## How to recognise it

- **On screen:** a dark, minimal page with glass controls: a slide-to-confirm pill with a round white thumb, sliders and switches whose thumbs swell into lenses that bend the page behind them.
- **Gives it away:** the same refraction look in every control, with clean white-on-black styling. Not to confuse with Liquefy UI (thick bright edges over colourful paint) or Liquikit (glowing outlined icons).
- **Not visible in a clip:** one WebGL lens draws every glass surface.
- **From its own demos** (seen in the browser, 2 December 2026): https://liquidglass.onemorethink.dev

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 18 items: `slide-to-confirm`, `slider`, `switch`, `tabs`, `checkbox`, `action-button`, `dialog`, `liquid-glass` (the bundle).
- **Tech:** one WebGL2 context draws every glass surface; without WebGL2, or with reduced motion, each falls back to CSS. A WebGL lens needs no `backdrop-filter`, so it's likely cross-browser (untested).
- **Needs:** `@ui-sdk/core` and `@ui-sdk/react` pinned at `0.1.0-beta.13` for most items; `three` for slider, switch and checkbox. `slide-to-confirm` lists no dependencies.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@liquid-glass`), passed on by the main thread.

## When to reach for it

Glass controls that might work beyond Chromium. Try `slide-to-confirm` and `slider`, and compare with [canvas-ui](canvas-ui.md) and [Liquikit](liquikit.md).
