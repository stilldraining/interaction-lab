---
name: TentUI
url: "https://tentui.com"
repo: "https://github.com/sourabhs701/tentui.com"
licence: custom Tent UI License (source-available, no SPDX; permits use in end products, bans reselling as a marketplace item)
cost: free
layers: [behaviour, motion, sound, material]
install: null
status: candidate
verdict: idea bank
good_for: [rotary knobs and wheel pickers with haptic ticks, morphing dialogs and lightboxes, liquid glass menus and toggles, scratch cards and pull cords]
tried_on: null
example: null
---

# TentUI

## What it is

Credited to TentUI (srbcode on X; repo under sourabhs701). 49 animated components and 15 landing-page blocks for shadcn/ui. Repo has 2 stars and was last pushed 2026-12-01.

## How to recognise it

- **On screen:** Hardware-like controls: a rotary knob with detents, an iOS wheel picker that coasts, a 24-hour time ring, a ball-chain pull switch, a foil scratch-off card, bubble wrap you can press, a Dynamic Island pill, a stretchy slider; plus thick frosted-glass toggles and menus.
- **Gives it away:** Hardware-feel controls that tick and thunk: a ball-chain pull switch, a foil scratch-off card, pressable bubble wrap. Click sounds and haptic notches are part of the feel, so the audio may help.
- **Not visible in a clip:** About 30 items depend on `@rexa-developer/tiks` (UI click sounds) and `web-haptics`, with `motion`. Descriptions repeat tick, haptic notch and thunk. Each component demo has a video at `cdn.tentui.com/videos/components/<name>`.
- **From its own demos** (read from its pages, not seen running): https://tentui.com/components/rotary-knob

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- 64 items (49 components, 15 blocks).
- Standouts: `rotary-knob`, `wheel-picker`, `tick-ruler`, `time-ring`, `elastic-slider`, `range-span`, `morph-dialog`, `morph-lightbox`, `liquid-glass-menu`, `liquid-glass-carousel`, `glass-toggle`, `ink-filter-bar`, `ripple-reveal`, `scratch-card`, `pull-cord`, `bubble-wrap`, `text-scramble`, `ascii-decode-text`, `variable-font-hover`, `interactive-sprite`, `tile-field`, `dynamic-island`, `hold-to-confirm`.
- Dependencies: `motion` (38 items), `web-haptics` (32), `@rexa-developer/tiks` (30), `lucide-react`, `@number-flow/react`; a few use `@base-ui/react`.
- Free. The licence is a custom Tent UI License (site says free and source-available); it grants use in commercial or personal products and restricts marketplace resale. Repo has no SPDX licence file.
- Audio plays only in a browser with the sound libraries; haptics do nothing in a screen recording.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@tentui`).

## When to reach for it

First stop for rich tactile controls with sound. Try `rotary-knob`, `wheel-picker` and `morph-dialog` first.
