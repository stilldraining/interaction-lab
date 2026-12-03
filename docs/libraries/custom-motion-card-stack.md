---
name: Card stack written with Motion (custom technique)
use_it_for: Card and toast stacks whose exit is particular to a reference; won the toast-stack comparison (the Skip fall)
category: [Toasts and card stacks]
tags: []
tried: yes
made_with: ["[Task Toast Stack](https://claude.ai/artifact/PSsdj6epS8p8APQfmsBLaY)"]
link: null
price: Free
---

# Card stack written with Motion (custom technique)

## What it is

Our own stack on [Motion](motion.md), not a stack kit: each card's place, scale, tilt and filter come from its depth in the pile, and every exit is written to match the reference. Making built it for a1x45h's task-toast stack (`components/task-toast-stack/`). It **won the [toast-stack comparison](comparisons/toast-stacks.md)** ("strong (won comparison)", 1st in the blind review at 9/10).

**What the win covers:** the Skip fall only. The comparison didn't judge the stack at rest or on hover, and the user rejected round 2 for those (the cards behind should be a messy, slightly tilted stack that spreads more on hover). So the win is for the technique: Motion can be tuned to any rest, hover and exit, and the kits' fixed exits can't. Making is on round 3.

Source: no public repo · our own code

## How to recognise it

- **On screen:** dark cards in a depth pile, the sheets behind each narrower, darker and softer, their top edges peeking above the front card. On hover the pile fans unevenly, the back sheet moving most, and each card behind takes its own small tilt. On Skip the front card falls with an ease-in, tilts and blurs while staying on top, then drops behind as the next card comes forward over about a quarter of a second.
- **Gives it away, against look-alikes:**
  - **Dimming by darkening and blur, not by fading:** nothing shows through the cards behind (a `brightness() blur()` filter blended per depth).
  - **The exit follows the reference,** not a stock exit. [SmoothUI](smoothui.md) Time Machine scales up to 1.12 and fades; [easeUI](easeui.md) fades in place in 0.15 s; [@abushaidislam](abushaidislam.md) slides 26 px (a "snooze"); [affectUI](affect-ui.md) cuts its fall at 320 ms and stacks sheets below.
  - **Moves retarget smoothly when interrupted:** leave and re-enter the stack mid-fan and the sheets turn around from where they are, with no jump.
  - **The leaving card can stay on top while it falls,** then pass behind the new one: z-order changes mid-exit, which kits don't do.
- **Our frames:** the piece at `/task-toast-stack`, and the comparison builds under `/lab/compare/toast/` (`ours` is the fresh same-budget Motion build; the others are the kits).
- **Not visible in a clip:** one `depth(d, fanned, tilt)` function gives each card's target, and the timings sit in `toast-motion.ts`, measured from the clip.

## What it can do, and what it can't

- **Can:** any pile shape, per-card tilt and filter, any exit (fall, fade, burst), different rest and hover states, and exact timings from a measured clip.
- **Can't on its own:** it's code to write and tune, not a part to drop in; the winning build took several rounds of measuring. A fresh build on the same budget came second, short on the fall's length and blur, so the tuning is what wins.

## What we tried

*Before the reshape:* tried on 2026-12-03; install `none (our own code on Motion)`; example `components/task-toast-stack/`.

- **Task Toast Stack** (`components/task-toast-stack/`, `/task-toast-stack`): Skip and Done on a three-sheet pile, with a Paper-shader ring for Done. Round 3 (random tilts of 1.2–3.4° on each hover, uneven fan) is in progress.

## When to reach for it

For any card or toast stack whose motion is particular to a reference. A kit is worth it only when the reference's motion is the kit's own; then try [affectUI](affect-ui.md)'s Notification Stack first.
