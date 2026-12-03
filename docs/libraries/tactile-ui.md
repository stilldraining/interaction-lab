---
name: Tactile UI
use_it_for: Carry-aware mechanical odometer; liquid-damped compass; pull-cord lamp
category: [Numbers and split-flap, Hardware and instrument panels]
tags: []
tried: yes
made_with: []
link: "https://tactileui.dev"
price: "Six items free; Pass $199, Kit $129, Team $249, Founder Pass $99 until 31 December"
---

# Tactile UI

## What it is

Hardware-like UI objects in vanilla JS and CSS (with React, Vue and Svelte wrappers) by Ciprian Titire. Six pieces are free and MIT; the rest of the library is paid. 8 stars on the free repo, pushed October 2026.

Source: https://github.com/cipriantitire/tactile-ui-free · MIT (the six free registry items); paid library under its own licence (no republishing the source)

## How to recognise it

- **On screen:** a mechanical odometer: printed number drums in a bezelled slot, with wear and lighting, that roll and carry into the next digit.
- **Gives it away:** the carry: when a digit passes 9, the next drum visibly turns with it, like a real meter.
- **Not to confuse with:** NumberFlow (digits slide independently), Bevel's number wheel (drums, but flat-lit).
- **Our frames:** the request counter in `/lab/instrument-panel`.

## What it can do, and what it can't

**Tried on 2 December 2026** with the free `odometer` through shadcn 4.21.4, in Next 16.4.
- **It's a vanilla class:** `odometer.mjs` (53 KB) plus `odometer.css` (14 KB). `new Odometer(el, opts)`, then `setValue(v)` (rolls and carries like a real counter), `count(rate)` (a live tally), `update()` and `destroy()`. We wrapped it in a small client component that imports both and calls `count(3)`.
- **It looks real:** printed drums in a bezelled slot with wear and light, and each carry visibly turns the next drum.
- **The install writes a root `tactile/` folder** (with an example HTML page, its MIT licence and the Big Shoulders OFL text). We moved it to `components/lab-vendor/tactile/`.
- **Turbopack fails on its font:** the CSS points at a local `big-shoulders-bold.woff2` that the registry doesn't ship, and Turbopack errors on a missing `url()`. We removed that one source (marked `LAB`), so the font loads from tactileui.dev, the CSS's own fallback. The piece's download includes the font if we want it local.
- **No console errors** after that.

**From the registry pass** (site, repo and registry index, 2 December 2026):

- **Registry (free):** 6 items, with no dependencies: `odometer` (a carry-aware drum counter), `compass` (liquid-damped), `pull-cord`, `client-plates`, `machined-footer`, `faq-drawer`.
- **The site explains how the odometer carries,** comparing it with odometer.js and NumberFlow.
- **Paid library:** 40 objects, 59 blocks and a 232-part kit, including Flip-Dot, Annunciator, Detent Dial, Pin Screen, Reeded Glass and Receipt Printer. Founder Pass $99 until 31 December, then $129; Pass $199; Team $249. Buying or making an account needs the user's OK. The refund is lost once you install a paid item.

## What we tried

*Before the reshape:* tried on 2026-12-02; install `npx shadcn@latest add @tactile/odometer`; example `app/lab/instrument-panel/`.

`app/lab/instrument-panel/`, at http://localhost:3010/lab/instrument-panel: an instrument panel built from registry batch 1 (Crucible, Doto UI, Tactile UI, Cult UI, Bevel, Soundza and the SmoothUI stepper). Sound is off until its switch is on. The odometer counts requests in the hero; "Burst" and each deploy roll it forward by a few thousand.

## When to reach for it

Rolling digits that carry like a real odometer, and other physical objects. Try `odometer` first, then `compass`.
