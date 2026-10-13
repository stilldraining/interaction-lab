# Jelly control: spec

Source: the video in `reference/x-lorenzodossi-2105219302504669671/` (from https://x.com/lorenzodossi/status/2105219302504669671, "built this jelly 🪼 segmented control"). It's someone else's work, so the media stays out of git and out of published pages. `MOTION.md` there has the timeline.

Out of scope: the page behind it (the "V4" artwork, particle visual, scrolling transcript) and the camera zooms, which come from the screen recorder. Because the recorder zooms, sizes are taken as ratios from frames where the zoom holds, then set on a 48px pill / 56px bar.

## What it is

One control with two states:

1. **Closed:** a white pill, "Play Eleven v4 samples", with a black round play button at the left.
2. **Open:** a grey track: a black round close button, three options (Realism, Multi-speaker, Native, each a play/pause icon and a label), and a black "Try it" pill at the right. The chosen option sits on a white pill and shows a pause icon while it plays.

## The jelly

The white pill is one element throughout, with its left and right edges on separate springs. When it moves, the **leading edge** (the one in the direction of travel) springs fast and the **trailing edge** follows on a slower spring, so the pill stretches across the gap and then contracts into place.

- **Switching option:** the white pill stretches from the old option to the new one, then its tail catches up (reference: lead edge arrives in ~0.1s, tail settles by ~0.25s, slight overshoot).
- **Opening:** the play button stays put and becomes the close button; the label blurs out; the white pill shrinks (jelly) into the first option while the grey track grows out from behind it; the options and Try it fade in.
- **Closing (revised 2026-10-12):** two steps. (1) Swallow, 220ms: the content blurs out in place, the circle turns back to play, and the pill stretches (jelly) to fill the whole bar. (2) Gather: the bar closes and the pill and track shrink together on the track spring, so no grey tail trails behind and the pill can't collapse and regrow. The squash eases out over 0.2s as they lock together. The label blurs back in. This replaced a single-step close in which the pill (0.2s) and track (0.6s) moved apart. Revised again: even moving together, the pill sat just inside the track and read as two nested outlines. So the track now drops its fill and inner edge (200ms) whenever the bar is closing or closed, and keeps only its blur and outer shadow. Closed, the pill is the only shape. On open, the fill fades back in as the track grows from behind the pill.

## Layout and sizes (CSS px)

- **Closed pill:** 48px tall, 10px left inset, a 28px black play circle, 16px gap, label 16px regular, about 28px right padding. Soft shadow.
- **Open bar:** 56px tall, 6px padding, grey track: a 44px black close circle; options 44px tall with 20px side padding and a 10px gap between icon and label (15px medium); a 44px black "Try it" pill; 6px between items.
- **White pill:** full radius; 44px tall in the bar, the whole pill when closed.

## Colours

| Token | Value | Use |
|---|---|---|
| `--jelly-stage` | `#f5f5f4` | page background |
| `--jelly-track` | `#e4e4e2` | open track |
| `--jelly-pill` | `#ffffff` | the white pill |
| `--jelly-ink` | `#0b0b0b` | circle buttons, Try it, active text |
| `--jelly-muted` | `#8d8d8b` | inactive options |

## Components (shadcn mapping)

- `ToggleGroup` (single) for the three options: one chosen at a time, arrow keys between them.
- `Button` for the play/close circle and Try it.
- Icons: lucide `X`; play and pause drawn to match the reference's rounded glyphs.

## Interactions

- Tap the pill (or its play button) to open; Realism starts playing.
- Tap an option to play it; tap the playing option again to pause it (its icon turns back to play).
- Hovering an inactive option darkens it.
- The close button returns to the pill.
- Reduced motion: no stretch or blur; the pill jumps to the chosen option.

## Motion (first estimates, tuned by comparing recordings)

| Movement | Plan |
|---|---|
| Lead edge | spring `visualDuration 0.18`, `bounce 0.25` |
| Trail edge | spring `visualDuration 0.4`, `bounce 0.25` |
| Track size | spring `visualDuration 0.6`, `bounce 0.15`; anchored left so the circle stays put and the track grows out to the right |
| Content swap | label/options blur out 0.15s, in 0.3s after a 0.2s delay (they land as the pill settles) |
| Circle icon | play ↔ close swaps with a blur, 0.2s; the circle (28 ↔ 44px) changes size in layout at once and Motion `layout` animates it, so the options land in place and the white pill has one steady target |

## Variants (beyond the reference)

Picked with `?motion=` and `?theme=` (nuqs). The first build is kept as `stretch` + `light`.

| | Options |
|---|---|
| `?motion=jelly` (default) | Squash and stretch. The height follows the stretch: `(length ÷ rest length)^−0.75`, held to 0.62–1.2. The rest length eases from the old option's to the new one's as the centre travels. Springs: lead 0.2s, bounce 0.3; trail 0.5s, bounce 0.35. Stretched to 2.5×, the pill thins to about 60%. As the tail lands it bulges to about 115%, then wobbles to rest in about 0.65s. |
| `?motion=stretch` | The first build: two-edge stretch, fixed height. |
| `?theme=glass` (default) | A dark stage (`--jelly-glass-stage`) with violet, pink and teal glows behind the bar. Track: white 6%, `backdrop-blur-2xl`, saturate 150%, with an inner 1px highlight. Pill: white 16% with an inner highlight. Circle and Try it are white with ink icons. Options are white at 55% and full white when active. |
| `?theme=light` | The reference look. |

A gooey SVG filter was considered for the jelly look but not used. It would merge shapes rather than deform one, and it doesn't work with backdrop blur.

## Try it (beyond the reference)

The reference never shows what Try it does, so this is our design. It is a third state, built in `jelly-control-compose.tsx`:
- **Entering:** the options blur out. The pill stretches from the chosen option across into a text field (436px, shadcn `Input`). A 44px send button (`ArrowUp`) sits where Try it was. The placeholder names the chosen option: "Type something to hear it in Realism…".
- **Send button:** disabled until there's text.
- **Sending:** Enter or the send button goes back to the options with the chosen one playing. Escape goes back without sending.
- **Closing:** the X closes everything.
- **Motion:** the same pill springs, so the move into the field squashes and stretches like any other.
