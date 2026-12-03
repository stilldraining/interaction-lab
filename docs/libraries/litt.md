---
name: litt.md
use_it_for: A quiet hardware rack of knob, fader, VU meter, step sequencer and seven-segment readout, plus a live spring editor for tuning Motion springs
category: [Hardware and instrument panels, Controls and dials]
tags: [plain ui, skeuomorphic, knob, fader, meter, sequencer, seven-segment, springy, ui sound, css]
tried: yes
made_with: []
link: "https://littmd.vercel.app"
price: Free (no pricing found)
---

# litt.md

## What it is

litt.md, credited on its site as a design system of controls, overlays, data and agent components on warm stone neutrals, with glass only on floating parts. No source repo found. 295 registry items.

Source: no public repo · none stated

## How to recognise it

- **On screen** (seen): quiet, dark hardware. Graphite panels with soft raised keys, a tall white fader cap that reads like porcelain, and a red seven-segment readout with its unlit "8" ghosted behind each digit. The step sequencer is a grid of raised pads with a dot in each lit step, and the spring editor draws its curve in a thin frame with a dotted target line.
- **Gives it away** (seen):
  - Every class and token is prefixed `litt-` (`text-litt-fg-muted`, `--litt-surface-1`).
  - Labels sit above controls in small sentence case ("Tempo 121", "Mic check", "Waiting for sound"). The VU meter speaks in words: waiting, a little quiet, good, too loud.
  - The spring editor reports what the spring does ("Settles in 529ms with no overshoot").
- **Our frames** (seen): `/lab/litt`.

## What it can do, and what it can't

**Install** (seen):
- **The items pull in a tree:** 29 files in all. That's `lib/litt/motion/` (its own spring, drag, sound and device helpers, 10 files) plus `button`, `tag` and `icons`, which have per-skin bodies under `components/litt/bodies/`.
- **npm dependencies:** only `motion`, already in the project. Imports between files are relative, so the vendored tree works unchanged in `components/lab-vendor/litt/`.
- **Its styles come in two parts, and both are needed:**
  - **The style item `litt`:** a registry `css` object of about 120 KB (tokens for light and dark, five materials and three accents, plus the `.litt-*` rules). We converted it to CSS; every rule is on `--litt-*` variables or `.litt-*` classes, so nothing touches our own styles.
  - **`cssVars.theme`:** 147 Tailwind theme tokens (`--color-litt-*`, `--text-litt-*`). **Without these, the controls render as bare text:** classes like `text-litt-fg-muted` don't exist. If you copy its parts anywhere, bring its `cssVars.theme` too.
  - Both are in `components/lab-vendor/litt/litt.css`, the theme tokens as `@theme inline`, imported only by the lab page.
- **The React Compiler lint flags it:** `refs`, `static-components`, `purity`, `immutability`, `set-state-in-effect` and one `jsx-a11y` rule. Each vendored file has a rule-specific header.

**What we saw** (seen; the browser pane was hidden, so animation was throttled):
- **fader:** a tall pill track with a large white cap, reading 0.0 dB at unity. The best-looking part.
- **seven-segment:** red digits with ghost segments, three digits for the tempo.
- **step-sequencer:** four lanes (kick, snare, hi-hat, bass) by eight steps, with Play, House (a preset pattern) and Clear. It plays sound through its motion/sound helpers. We didn't press Play.
- **spring-editor:** a live response curve you drag, with a readout of settle time and overshoot, plus a Play scrubber. Handy for tuning our own Motion springs.
- **knob:** not a dial. It's a small horizontal pill with detents and the value beside the label.
- **vu-meter:** stayed at "Waiting for sound" in the hidden pane, though we fed it levels. It runs its own rAF loop, which the hidden pane throttles; not confirmed in a visible browser.
- **Materials:** `data-material` (flat, device, rack, heat, plain) changed little on these parts. The skins mostly reshape buttons and tags.
- **No errors from the page.**

**For an instrument panel** (read): compare fader, seven-segment and step-sequencer with [Bevel](bevel.md) and [Tactile UI](tactile-ui.md) before choosing.

**From its index, not tried** (read): tape-progress, device-rack, clip-launcher, curve-editor, pad, rolling-number, magnetic-button, dither-card and the rest of its 295 items. Also a large agent UI set and a business set the lab would skip. No licence text or repo found.

## What we tried

### 2026-12-03: A small rack in the lab

- **Why:** it replaced PluginUI in the hands-on batch, because PluginUI needs the 62 MB `maruaudio` package (see [PluginUI](pluginui.md)).
- **Setup:** Next 16.4 and React 19.3.
- **Install:** registry JSON from `https://littmd.vercel.app/r/<name>.json` for six items (knob, fader, vu-meter, step-sequencer, seven-segment and spring-editor), vendored into `components/lab-vendor/litt/` (needs `motion`, already in the project).
- **Route:** `app/lab/litt/`, at http://localhost:3010/lab/litt: a small rack. The knob sets the tempo, shown on the seven-segment display and used by the step sequencer. The fader scales a made-up signal on the VU meter. The spring editor sits below, and `?material=` switches the skin.
- **What we saw:** the fader is the best-looking part; the spring editor is a ready-made way to try Motion spring values with a live curve.
- **What bit us:** without its `cssVars.theme` tokens the controls rendered as bare text. The React Compiler lint flagged several rules. The VU meter stayed at "Waiting for sound" in the hidden pane.
