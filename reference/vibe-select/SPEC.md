# Vibe select: spec

Source: the video in `reference/x-vanjek-2107120208964116634/`, from https://x.com/vanjek/status/2107120208964116634 ("Monday shenanigans"). It's someone else's work, so the media stays out of git and out of published pages. `MOTION.md` there has the timeline.

The video is a screen recording at about 2.4× (a 96px trigger equals 40 CSS px). Sizes below are in CSS px.

## What it is

A "Vibe" select, a pill trigger with a white menu:
- **Opening:** the menu pours out of the trigger as square pixels in the current vibe's colour, which fade to the menu's white as they land.
- **Choosing:** the menu breaks up into pixels in the new vibe's colour. They swirl up and sink into the trigger's label, which reforms as the new name.

Vibes and pixel colours: Aurora Veil (violet), Ember Rite (orange), Obsidian Omen (near-black), Tidecaller (blue) and Verdant Sigil (green). The video shows the last three; the first two colours are our guesses.

## Layout and sizes

- **Trigger:** 234 × 40, fully rounded, white, 1px `#d6d6d6` border, faint shadow. Inside: 16px side padding, "Vibe" in muted grey (14px / 400), a 10px gap, the value in ink (14px / 400), and a chevron at the right (14px, flips when open).
- **Menu:** 8px below, the trigger's width, 10px radius, 6px padding, soft shadow. Rows are 35px with 12px side padding, 14px / 500, muted grey. The chosen row is ink with a check at the right, and the hovered row has a `#f1f1f1` fill (6px radius).
- **Page:** `#f7f7f7`, with the control in the upper third.

## Colours

The `--vibe-*` tokens in `globals.css`: stage `#f7f7f7`, ink `#111`, muted `#6f6f6f`, line `#d6d6d6`, hover `#f1f1f1`. Per vibe: aurora `#a24bff`, ember `#ff5a1f`, obsidian `#1c1c1c`, tide `#1f7ae0` and verdant `#43d119`.

## Components

- **Dots UI** (`dots-swarm`, as asked): `SwarmSelect` Root, Trigger, Value, Icon, Portal, Viewport, Item, ItemText and ItemIndicator, with Radix underneath for keyboard, focus and value.
  - Its skin (`dots-swarm/ui.css`) is imported in a CSS layer under our utilities.
- **Menu content:** the plain Radix `Select.Content`, from the same Radix copy.
  - `SwarmSelect.Content` has a fixed built-in handoff (small round dots that fade early) that can't be sized or recoloured to match the reference.
  - So the handoff is ours: `vibe-swarm.ts`.
- **State:** the value is in the URL (`?vibe=`, nuqs).

## Motion (our pixel swarm; numbers live in `vibe-swarm.ts`)

| Move | Plan |
|---|---|
| Pixels | 3px squares snapped to a 3px grid, in 3 tones of the vibe colour (×0.82, ×1, and ×1.18 toward white) |
| Spill (open), 0.72s | Pixels leave the trigger's lower edge and fly to cells in the menu. Lower rows leave later, so the shape sweeps down. Mid-flight, the swarm bows out sideways (0.45 × distance from the centre) and dips up to 40px in the middle, giving the reference's wedge. Each pixel fades from the vibe colour to white as it lands. The real menu fades in over the last third while the pixels fade out. |
| Gather (choose or dismiss), 0.68s | The menu's area breaks into pixels: white, turning the new vibe colour within the first 30% of each flight. They swirl (±32px) and lift, and 70% aim at the label, the rest at the whole trigger. The label is hidden and fades back in over the last quarter. |
| Reduced motion | No swarm; the menu and label simply appear |

These are guesses from the frames, to be tuned. The reference's pixels look a little larger and blockier at times, and its label briefly appears pixelated as it reforms.
