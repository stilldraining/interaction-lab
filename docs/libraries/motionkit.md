---
name: MotionKit
use_it_for: Pointer-reactive photo and field effects (velvet nap, snowfall, folded planet, steamed glass) plus physical press buttons
category: [Shaders and backgrounds, Hardware and instrument panels]
tags: []
tried: no
made_with: []
link: "https://reactmotionkit.com"
price: "Free tier (34 components, 5 sections, 1 template); Components $99, All-Access $169, Signature $449, one-off launch prices"
---

# MotionKit

## What it is

Sold as React MotionKit, animated components for product UI that read your shadcn theme; the maker is not named on the pages read. Source repo not found; no stars to report.

Source: no public repo · MIT for the free components (per its description); Pro under a paid licence

## How to recognise it

- **On screen:** not known yet; no demo seen running. Descriptions suggest a photo that drains to a blueprint where the pointer passes, a photo folded into a round planet that turns under the hand, fine fibres that lean under the pointer, night snow that melts where the cursor reaches, and a key you must hold down against growing resistance.
- **Gives it away:** no on-screen signature known yet; it would need seeing running.
- **From its own demos** (read from its pages, not seen running): https://reactmotionkit.com and https://reactmotionkit.com/components

## What it can do, and what it can't

From its site, repo and registry index, Coverage gaps (3 December 2026). **Not tried yet.**

- Reachable: yes. Registry index https://reactmotionkit.com/r/registry.json lists 57 items; the site says 218 components, 53 sections and 6 templates in total, so most are paid and not in the public index.
- Standouts: `velvet-field`, `snowfall`, `little-planet`, `by-numbers`, `misted`, `as-built`, `casement`, `cold-front`, `cutaway`, `pressed-type`, `thin-air`, `tangram-word`, `deep-press`, `plunger-button`, `category-three`, `ball`, `pill`, `roll`, `morph`, `fx-glsl`.
- Dependencies: `ogl@1.0.11` for the shader effects; `motion` for `ball`, `pill`, `roll`, `morph`, `beats`; several effects list none.
- Free vs paid: Free forever (34 components, 5 sections, Oblo template); Components $99 (launch price, then $119); All-Access $169; Signature $449. Pro adds a private registry and MCP. The site and the input description disagree on the free count (34 vs 39).
- Several items are sections (hero-style blocks) that expect photos and content, not drop-in controls.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@motionkit`).

## When to reach for it

Reach for it when a piece needs a photo or surface that reacts to the pointer, or a physical hold-to-press control. Try `velvet-field`, `little-planet` and `deep-press` first.
