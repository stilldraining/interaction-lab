---
name: Relic UI
use_it_for: Novelty physical objects that sound real, like a geiger counter, a tape reel or a combination-lock number input
category: [Hardware and instrument panels, Sound and sound-reactive]
tags: [skeuomorphic, ui sound, dial, fader, switch, hold to confirm, rolling digits, stationery, swipe deck, web audio]
tried: no
made_with: []
link: "https://relic-ui.vercel.app"
price: Free
---

# Relic UI

## What it is

Original animated React components on shadcn and Motion by Shubham Tambe, many of them physical objects with procedural sound. 13 stars, pushed 27 November 2026. Candidate from the shadcn registry index (`@relic-ui`), passed on by the main thread.

Source: https://github.com/relicui/relic-ui · MIT

## How to recognise it

- **On screen** (read): physical novelty objects: a combination-lock number input, vault tumblers, a geiger counter, a metronome, a tape reel, a ticket toast whose stub tears off, paper that crumples into a bin.
- **Gives it away** (read): realistic object metaphors, and procedural sound on many of them.
- **From its own demos** (read from its pages, not seen running): https://relic-ui.vercel.app

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 68 items, all on `motion`.
  - numbers: `dial-number-input` (a combination lock), `vault-code` (tumblers), `follower-ticker` (rolling digits with a milestone ring);
  - **sound** (procedural WebAudio): `geiger-counter`, `metronome-pendulum`, `tape-reel`, `rotary-tuner`, `needle-drop`;
  - controls: `console-fader`, `rocker-switch`, `pull-chain-toggle`, `hold-to-confirm-button`;
  - stacks and dismissal: `prompt-deck`, `profile-deck`, `ticket-toast` (the stub tears off), `crumple-trash`, `reach-rings`.
- **Worth trying first:** `dial-number-input`, `ticket-toast` and `crumple-trash`.
- **Not known yet:** whether its procedural WebAudio sound is convincing enough to use instead of sound files.

## What we tried
