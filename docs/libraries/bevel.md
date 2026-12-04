---
name: Bevel
use_it_for: Skeuomorphic hardware controls with synthesised click sounds, such as latching keys, faders, guarded switches and a mechanical number wheel
category: [Hardware and instrument panels, Sound and sound-reactive]
tags: [skeuomorphic, grain, knob, fader, switch, dial, rolling digits, split-flap, led, ui sound, web audio]
tried: yes
made_with: []
link: "https://bevel-ui.vercel.app"
price: Free
---

# Bevel

## What it is

Skeuomorphic React components on Base UI and Tailwind v4 by hiteshbandhu, each modelled on a real object or patent. 6 stars, pushed November 2026.

Source: https://github.com/hiteshbandhu/bevel · MIT

## How to recognise it

- **On screen** (seen): skeuomorphic hardware: keycaps that press down and stay down while busy, drum-style number wheels, faders, switches, warm amber and leather materials.
- **Gives it away** (seen): visible key travel with a side face, a warm amber primary key, and subtle grain on surfaces. With sound on, short synthesised clicks.
- **Our frames** (seen): the keys and the spend wheel in `/lab/instrument-panel`.

## What it can do, and what it can't

**What we saw** (seen, in `/lab/instrument-panel`):
- **Number Wheel:** each digit is a printed drum that turns to its figure, with fixed plates for "£" and ",". Black or ivory `tone`. It rolled from £4,812.40 to £4,839.24 after a deploy.
- **Key:** a keycap that goes down on press and **latches down while `pending`**, popping back when the work ends. Variants: primary (amber), secondary, ghost and danger.
- **Feedback:** `<BevelFeedback sound>` synthesises clicks, detents, thunks and toggles with Web Audio (filtered noise and a low thump), with no audio files. Keys play `click` on pointer down: a real press played one Web Audio burst, while a scripted `.click()` plays nothing.
- **Its CSS is large:** the `bevel` foundation, `key` and `number-wheel` added `--bevel-*` and `--key-*` tokens, `.dark` overrides, `@utility bevel-*` materials and per-component rules to `globals.css`. With Doto's theme, this batch added about 1,100 lines there. They're new names only, so none of ours changed.

**From the registry pass** (read from its site, repo and registry index, 2 December 2026):
- **Registry:** 58 items plus demos; every component needs the `bevel` foundation item (CSS tokens).
  - numbers and boards: `number-wheel`, `split-flap`;
  - **sound:** `feedback`, which gives opt-in Web Audio synthesised sound and haptics (`<BevelFeedback sound haptics>`), used by the key, lever, switch and knob items;
  - controls: `motorized-fader`, `detent-knob`, `annunciator`, `guarded-switch`, `key` (latches down while its action runs), `dial`, `engine-telegraph`, `dip-switch`, `toggle-lever`;
  - blocks: `agent-console`, `release-hall`, `review-desk`, `billing-desk`.
- **Needs:** `@base-ui/react` and `lucide-react`; no animation library.
- **Worth trying first:** `number-wheel`, `key` and `feedback`, for physical controls with sound built in.

## What we tried

### 2026-12-02: Instrument panel in the lab

- **Versions:** shadcn 4.21.4, in Next 16.4. It added `@base-ui/react` (pinned 1.9.0).
- **Install:** `npx shadcn@latest add @bevel/number-wheel @bevel/key @bevel/feedback`.
- **Route:** `app/lab/instrument-panel/`, at http://localhost:3010/lab/instrument-panel: an instrument panel built from registry batch 1 (Crucible, Doto UI, Tactile UI, Cult UI, Bevel, Soundza and the SmoothUI stepper).
- **The scene:** sound is off until its switch is on. Burst, Abort and Deploy are Bevel keys (Deploy latches while the deploy runs), and November spend is a Number Wheel.
- **Files:** went into `components/ui/` and `lib/`; we moved them to `components/lab-vendor/bevel/`.
- **What we saw:** the number wheel rolled from £4,812.40 to £4,839.24 after a deploy; a real key press played one Web Audio burst, while a scripted `.click()` played nothing.
- **What bit us:** its CSS is large (about 1,100 lines in `globals.css` with Doto's theme). `key` breaks the `set-state-in-effect` lint rule; a one-line disable fixed it.
- **CSS moved to its lab page** (2 December 2026): `globals.css` is built into every published piece, so library styles stay scoped. Its CSS was copied as installed into `components/lab-vendor/bevel/bevel.css`, a small Tailwind entry (`@reference "../../../app/globals.css"`, then `@import "tailwindcss/utilities.css" layer(utilities) source(none)` and `@source` on its folder and lab route, with no preflight) so its own utilities still compile. Only its lab pages import it. `/lab/instrument-panel` imports it; Making removed the originals (ba80716).
