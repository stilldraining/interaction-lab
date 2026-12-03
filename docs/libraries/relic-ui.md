---
name: Relic UI
url: https://relic-ui.vercel.app
repo: https://github.com/relicui/relic-ui
licence: MIT
cost: free
layers: [behaviour, motion, sound]
install: null
status: candidate
verdict: try
good_for: [physical objects with procedural WebAudio sound (geiger counter and metronome and tape reel and rotary tuner), combination-lock number input, ticket toast that tears off, crumple to delete, card decks]
tried_on: null
example: null
---

# Relic UI

## What it is

Original animated React components on shadcn and Motion by Shubham Tambe, many of them physical objects with procedural sound. 13 stars, pushed 27 November 2026.

## How to recognise it

- **On screen:** physical novelty objects: a combination-lock number input, vault tumblers, a geiger counter, a metronome, a tape reel, a ticket toast whose stub tears off, paper that crumples into a bin.
- **Gives it away:** realistic object metaphors, and procedural sound on many of them.
- **From its own demos** (read from its pages, not seen running): https://relic-ui.vercel.app

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 68 items, all on `motion`.
  - numbers: `dial-number-input` (a combination lock), `vault-code` (tumblers), `follower-ticker` (rolling digits with a milestone ring);
  - **sound** (procedural WebAudio): `geiger-counter`, `metronome-pendulum`, `tape-reel`, `rotary-tuner`, `needle-drop`;
  - controls: `console-fader`, `rocker-switch`, `pull-chain-toggle`, `hold-to-confirm-button`;
  - stacks and dismissal: `prompt-deck`, `profile-deck`, `ticket-toast` (the stub tears off), `crumple-trash`, `reach-rings`.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@relic-ui`), passed on by the main thread.

## When to reach for it

Novelty physical objects that sound real. Try `dial-number-input`, `ticket-toast` and `crumple-trash`.

**Shortlist #7** (3 December 2026), for "Hardware controls and instrument panels" in the [By need](README.md#by-need) table. The trial should answer: Is its procedural WebAudio sound convincing enough to use instead of sound files?
