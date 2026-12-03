---
name: TentUI
use_it_for: Hardware-feel controls that tick and thunk with click sounds, like a detent knob, a coasting wheel picker, a pull cord and a scratch card
category: [Controls and dials, Hardware and instrument panels]
tags: [knob, wheel picker, slider, switch, hold to confirm, dynamic island, morph, glass, text scramble, ui sound, skeuomorphic, springy]
tried: no
made_with: []
link: "https://tentui.com"
price: Free
---

# TentUI

## What it is

Credited to TentUI (srbcode on X; repo under sourabhs701). 49 animated components and 15 landing-page blocks for shadcn/ui. Repo has 2 stars and was last pushed 2026-12-01. Found in the shadcn registry directory pass (`@tentui`).

Source: https://github.com/sourabhs701/tentui.com · custom Tent UI License (source-available, no SPDX; permits use in end products, bans reselling as a marketplace item)

## How to recognise it

- **On screen** (read): Hardware-like controls: a rotary knob with detents, an iOS wheel picker that coasts, a 24-hour time ring, a ball-chain pull switch, a foil scratch-off card, bubble wrap you can press, a Dynamic Island pill, a stretchy slider; plus thick frosted-glass toggles and menus.
- **Gives it away** (read): Hardware-feel controls that tick and thunk: a ball-chain pull switch, a foil scratch-off card, pressable bubble wrap. Click sounds and haptic notches are part of the feel, so the audio may help.
- **Not visible in a clip** (read): About 30 items depend on `@rexa-developer/tiks` (UI click sounds) and `web-haptics`, with `motion`. Descriptions repeat tick, haptic notch and thunk. Each component demo has a video at `cdn.tentui.com/videos/components/<name>`.
- **From its own demos** (read from its pages, not seen running): https://tentui.com/components/rotary-knob

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. All points are read.

- 64 items (49 components, 15 blocks).
- Standouts: `rotary-knob`, `wheel-picker`, `tick-ruler`, `time-ring`, `elastic-slider`, `range-span`, `morph-dialog`, `morph-lightbox`, `liquid-glass-menu`, `liquid-glass-carousel`, `glass-toggle`, `ink-filter-bar`, `ripple-reveal`, `scratch-card`, `pull-cord`, `bubble-wrap`, `text-scramble`, `ascii-decode-text`, `variable-font-hover`, `interactive-sprite`, `tile-field`, `dynamic-island`, `hold-to-confirm`.
- A first stop for rich tactile controls with sound. Worth trying first: `rotary-knob`, `wheel-picker` and `morph-dialog`.
- Dependencies: `motion` (38 items), `web-haptics` (32), `@rexa-developer/tiks` (30), `lucide-react`, `@number-flow/react`; a few use `@base-ui/react`.
- Free. The licence is a custom Tent UI License (site says free and source-available); it grants use in commercial or personal products and restricts marketplace resale. Repo has no SPDX licence file.
- Audio plays only in a browser with the sound libraries; haptics do nothing in a screen recording.

## What we tried
