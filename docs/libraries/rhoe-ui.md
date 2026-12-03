---
name: Rhoe UI
url: "https://rhoe.syadah.my.id"
repo: "https://github.com/irsyadagungh/rhoe-ui"
licence: MIT (free Starter); Pro items under a commercial licence
cost: free Starter; Pro $9/mo (yearly about 19% off)
layers: [motion, behaviour]
install: null
status: candidate
verdict: idea bank
good_for: [Morphing surfaces from trigger to panel, Text and number transitions, Rolling wheel pickers, Hero and carousel showpieces]
tried_on: null
example: null
---

# Rhoe UI

## What it is

Made by irsyadagungh (Irsyad Agung Hidayatullah per the licence); a React and Tailwind library whose idea is spatial morphing, where a small element grows into the panel it opens. Repo has 11 stars, last pushed 2026-11-30.

## How to recognise it

- **On screen:** a small button, input or trigger that grows smoothly into a dialog, menu, search panel or drawer, then shrinks back; text that scrambles or morphs between words while shared letters stay still; digits that roll vertically when a number changes.
- **Gives it away:** the panel appears to be the trigger itself stretching open rather than a popup fading in; each typed character slides up in turn with a short stagger; a clear button glides to follow the caret row.
- **From its own demos** (read from its pages, not seen running): https://rhoe.syadah.my.id and https://rhoe.syadah.my.id/showpieces

## What it can do, and what it can't

From its site, repo and registry index, Coverage gaps (3 December 2026). **Not tried yet.**

- Reachable: yes. Registry index https://rhoe.syadah.my.id/r/registry.json lists 74 items (the site says 66 components, 3 blocks, 15 showpieces).
- Standouts: `rolling-number`, `morphing-text`, `scramble-text`, `text-reveal`, `icon-morph`, `wheel-clock`, `curved-carousel`, `expandable-card`, `modal`, `expanding-search`, `upload-manager`, `hanging-hero`, `glowing-button`, `image-parallax`, `segmented-control`, `meter`.
- Dependencies: `motion` and `lucide-react`; `glowing-button` has none.
- Free vs paid: Starter is free with 45+ primitives under MIT. Pro ($9/mo) adds page blocks, a commercial licence and a personal registry token. Showpieces marked Pro on the gallery include Film Strip, Wave Slider, Square Tunnel, Letter Assembly, Smooth Cursor, Cursor Trail, Ink Transition, Split-Flap Board and Door Navigation; their code is not in the public index as far as seen.
- Mostly ordinary forms, tables, calendars and charts; no shaders, canvas or 3D.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@rhoe`).

## When to reach for it

Reach for it when a piece needs a trigger that morphs into a panel, or text and number transitions. Try `modal`, `rolling-number` and `scramble-text` first.
