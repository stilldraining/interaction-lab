# Comparison: toast and card stacks, against a1x45h's task-card stack

*Libraries thread, 3 December 2026.* The third test of the method in [DEFINITION.md](../../DEFINITION.md), "Choosing which libraries make it 1:1". Reference: a1x45h's task-toast stack ([concept](../../references/a1x45h-2125954480701329717/task-toast-stack.md)), which Making built in `components/task-toast-stack/`. The side-by-side frames stay local.

## Fixed before building

These were set in the agents' shared brief before any candidate was built. The brief and the frames are local; this file was written with the results.

- **The moment:** a **Skip**: 12.60 to 13.25 s of the clip, **20 frames at 30 fps**. It's the stack's own motion: the front card falls with an ease-in, tilts and blurs while staying on top, and the sheet behind comes forward. The Done ring is a shader, not stack behaviour, so it's left out.
- **Rendering, identical for every candidate:**
  - headless Chrome 158, a 720 × 552 CSS px viewport at scale 1.6667 (the clip's 1200 × 920);
  - the page clock is frozen before load and stepped at 30 fps;
  - a real "Skip" button is clicked at 0.26 s, so the first movement falls on frame 10 as in the clip.
- **Time allowed:** **45 minutes and about 70 tool calls** for every candidate, built by fresh agents with the same brief. That includes "write it ourselves" with Motion; its agent didn't see Making's code.
- **The defining property, measured first:** along a strip through the card's middle, the front card's bottom edge over time (the fall), how blurred that edge is, and the top edge of the sheets behind.
- **Then a blind review:** a fresh reviewer saw six sheets and full-size frames under random letters.

## Ruled out at screening

By their own demos and descriptions, these are a single toast that morphs, with no deck that one card falls out of:

- **[Ding](../ding.md):** one spring toast that morphs in place.
- **[Kinematic](../kinematic.md):** one live-activity surface that morphs between states.
- **[Cloudlet](../cloudlet.md):** a toaster that collapses to a pill and morphs into an "Island". Its stack lives in an npm package (`@cloudlet/toast` 1.6.0) we didn't install for this reason.

## Results

Bottom edge of the front card in video px. Rest is frames 1–9, the fall is frames 10–18, and the next card is in place at frame 19.

| Candidate | Fall (bottom edge, f10 → f18) | Blur near the end | Blind review |
|---|---|---|---|
| **Reference** | 672 → 750, ease-in; new card at 666 by f19 | wide (22 px) | — |
| **Shipped** (Making, Motion) | 670 → 748; new card at 665 by f19 | blurred body | **1st, 9/10** |
| Ours, same budget (Motion) | 668 → 713 | slight (6 px) | 2nd, 6.5/10 |
| [affectUI](../affect-ui.md) Notification Stack | 669 → 734, cut at f17 | strong (16–18 px) | 3rd, 5.5/10 |
| [SmoothUI](../smoothui.md) Time Machine | 697, then 663: a pop, not a fall | none | 4th, 4/10 |
| [easeUI](../easeui.md) notification-stack | fades in place; next card rises from ~90 px below | none | 5th, 3/10 |
| [@abushaidislam](../abushaidislam.md) task-notification-stack | sheets below; crossfade | none | 6th, 1.5/10 |

**The winner, "strong (won comparison)": Making's shipped build, written with Motion.** The reviewer called its lead clear: it was the only candidate with the ease-in fall, the tilt, the blur held on top, and the next card landing on frame 19.

**For a card stack whose exit is a particular motion (this fall), use Motion and write the stack, not a stack kit, because every kit's exit is fixed.**
- affectUI cuts its fall with a 320 ms timer and puts sheets below unless overridden.
- SmoothUI's Time Machine exit is a scale-up and fade.
- easeUI fades in place in 0.15 s.
- @abushaidislam's exit is a "snooze" slide.

A kit is worth it only when the reference's motion is the kit's own.

**What this win covers:** the Skip fall only. The frames didn't judge the stack at rest or on hover, and the user rejected Making's round 2 for exactly those: the cards behind should be a messy, slightly tilted stack that spreads more on hover. So the win is for the library, not the round-2 build. Motion can be tuned to any rest and hover state; the kits' fixed exits can't.

**Against what Making shipped:** the comparison agrees. Making built its own because it was closer than SmoothUI's Time Machine, and this confirms it. A fresh Motion build on the same budget came second, short on the fall's length and the blur, so Making's extra tuning is what earned the lead.

**Not this:**
- **affectUI:** its fall is the closest of the kits (a tilt and a heavy blur). But:
  - a hard-coded 320 ms timer removes the leaving card mid-fall;
  - it stacks sheets below with inline transforms, and overriding them needs `!important`;
  - it has no content slot;
  - its motion is CSS transitions, which don't follow a frozen clock, so its frames are less exact than the others'.
- **SmoothUI Time Machine:** its exit is fixed. The card drops by twice `offsetY` (about 25 px), scales up to 1.12 and fades over 0.25 s, with no tilt or blur, and both cards' text overlaps for two frames.
- **easeUI notification-stack:** its exit is a fade plus a scale of 0.96, fixed at 0.15 s. The next card is a fresh mount that rises from below, and the sheets are empty shapes that never move.
- **@abushaidislam task-notification-stack:** its sheets stack below the card from a bottom origin. The card is fixed at about 150 px tall, with "…" and "×" buttons. Skip is a snooze that slides 26 px and fades.

**On the method:**
- The numbers (fall distance and timing) and the blind review agreed on first and second place.
- The measure can't separate an old card that falls behind from one that falls in front; the reviewer could.
- In the clip the pointer hovers the stack, so its sheets are fanned at rest. No candidate's capture hovered, and the reviewer was told to ignore that.
