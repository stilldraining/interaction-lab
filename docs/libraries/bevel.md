---
name: Bevel
use_it_for: Skeuomorphic controls modelled on real objects (guarded switch and annunciator and motorized fader and keycap); mechanical number wheel; split-flap board
category: [Hardware and instrument panels, Sound and sound-reactive]
tags: []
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

- **On screen:** skeuomorphic hardware: keycaps that press down and stay down while busy, drum-style number wheels, faders, switches, warm amber and leather materials.
- **Gives it away:** visible key travel with a side face, a warm amber primary key, and subtle grain on surfaces. With sound on, short synthesised clicks.
- **Our frames:** the keys and the spend wheel in `/lab/instrument-panel`.

## What it can do, and what it can't

**Tried on 2 December 2026** with `number-wheel`, `key` and `feedback` through shadcn 4.21.4, in Next 16.4.
- **Number Wheel:** each digit is a printed drum that turns to its figure, with fixed plates for "£" and ",". Black or ivory `tone`. It rolled from £4,812.40 to £4,839.24 after a deploy.
- **Key:** a keycap that goes down on press and **latches down while `pending`**, popping back when the work ends. Variants: primary (amber), secondary, ghost and danger.
- **Feedback:** `<BevelFeedback sound>` synthesises clicks, detents, thunks and toggles with Web Audio (filtered noise and a low thump), with no audio files. Keys play `click` on pointer down: a real press played one Web Audio burst, while a scripted `.click()` plays nothing.
- **Install:** files went into `components/ui/` and `lib/`; we moved them to `components/lab-vendor/bevel/`. It added `@base-ui/react` (pinned 1.9.0).
- **Its CSS is large:** the `bevel` foundation, `key` and `number-wheel` added `--bevel-*` and `--key-*` tokens, `.dark` overrides, `@utility bevel-*` materials and per-component rules to `globals.css`. With Doto's theme, this batch added about 1,100 lines there. They're new names only, so none of ours changed.
- **Its CSS now lives on its lab page, not in `globals.css`** (2 December 2026). `globals.css` is built into every published piece, so library styles stay scoped: copied as installed into `components/lab-vendor/bevel/bevel.css`, a small Tailwind entry (`@reference "../../../app/globals.css"`, then `@import "tailwindcss/utilities.css" layer(utilities) source(none)` and `@source` on its folder and lab route, with no preflight) so its own utilities still compile. Only its lab pages import it. `/lab/instrument-panel` imports it; Making removed the originals (bf649e6).
- **Lint:** `key` breaks `set-state-in-effect`; one-line disable.

**From the registry pass** (site, repo and registry index, 2 December 2026):

- **Registry:** 58 items plus demos; every component needs the `bevel` foundation item (CSS tokens).
  - numbers and boards: `number-wheel`, `split-flap`;
  - **sound:** `feedback`, which gives opt-in Web Audio synthesised sound and haptics (`<BevelFeedback sound haptics>`), used by the key, lever, switch and knob items;
  - controls: `motorized-fader`, `detent-knob`, `annunciator`, `guarded-switch`, `key` (latches down while its action runs), `dial`, `engine-telegraph`, `dip-switch`, `toggle-lever`;
  - blocks: `agent-console`, `release-hall`, `review-desk`, `billing-desk`.
- **Needs:** `@base-ui/react` and `lucide-react`; no animation library.

## What we tried

*Before the reshape:* tried on 2026-12-02; install `npx shadcn@latest add @bevel/number-wheel @bevel/key @bevel/feedback`; example `app/lab/instrument-panel/`.

`app/lab/instrument-panel/`, at http://localhost:3010/lab/instrument-panel: an instrument panel built from registry batch 1 (Crucible, Doto UI, Tactile UI, Cult UI, Bevel, Soundza and the SmoothUI stepper). Sound is off until its switch is on. Burst, Abort and Deploy are Bevel keys (Deploy latches while the deploy runs), and November spend is a Number Wheel.

## When to reach for it

Physical controls with sound built in. Try `number-wheel`, `key` and `feedback` first.
