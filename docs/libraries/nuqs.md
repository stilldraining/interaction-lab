---
name: nuqs
use_it_for: URL state for variants and presets
category: [Tools and directories]
tags: [plain ui, switch, still, flat, css]
tried: yes
made_with: ["[Particle Toggle](https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR) ([video](file:///C:/Users/Jack/Documents/Code/ui-interaction-replicator/showcase/videos/particle-toggle-round-1.mp4))"]
link: "https://nuqs.dev"
price: Free
---

# nuqs

## What it is

Type-safe URL search-param state for React, by François Best.

Source: https://github.com/47ng/nuqs · MIT

## How to recognise it

- **On screen** (seen): nothing. It keeps state in the URL.
- **Gives it away** (seen): only the address bar: `?variant=` or `?post=` changing as you switch options, and the choice surviving a reload.
- **Our frames** (seen): variant switches in Segmented Nav, Jelly Control, Particle Toggle and the Spark island (`?post=`).

## What it can do, and what it can't

- (seen) Keeps state such as `?motion=original|refined` in the URL, so variants are linkable.
- (seen) Good for any state worth linking to: variants, presets, shader parameters on a lab page.
- (read) Can't: anything visual.

## What we tried

### 2026-10-11: Variant switches

- **Version:** 2.x.
- **Install:** `npm i nuqs` (have 2.x).
- **Path:** `components/segmented-nav/`.
- **Used for** variant switches in Segmented Nav, Jelly Control, Action Split, Value Slider and Vibe Select, and later Particle Toggle and the Spark island (`?post=`).
