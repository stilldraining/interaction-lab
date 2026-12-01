# Collapsing sidebar

Reference: https://x.com/cabralorenzo/status/2114286982591652299 by @cabralorenzo. Frames and video are in
`reference/x-cabralorenzo-2114286982591652299/` (not committed). The video is a 2× capture: sizes below are CSS px
(video px ÷ 2). Motion was measured with `npm run analyse` on row 700 (`analysis/card.json`).

The reference shows the author's product name. This rebuild uses a neutral placeholder ("Lumen").

## Layout
- Light stage `#eeeeee`. One dark card is centred, with its left edge fixed. Only the right edge moves.
- Card: 275 × 400 expanded and 70 wide collapsed. Radius 24, no border, no shadow.
- Header: a 30px gradient avatar (coral to amber) whose centre is 35px from the top and left. The name is 17px/600 at x 64.
- Nav: five rows, each 45 tall on a 50 pitch, starting at y 75. Rows are inset 12.5px from both sides, with a 12px radius.
  - The icon is 17px at x 26.5, so its centre stays 35px from the left, which is the middle of the collapsed rail. Icons never move.
  - The label is 17px/500 at x 64.
  - Inbox has a 22px red badge reading "3", 8px after its label.
- A full-width 1px divider at y 326, then a "Collapse" row centred at y 366.
- Collapsed: labels and badge are hidden. Highlights are 45 × 45 squares. Inbox shows a 6px red dot at the icon's top right.

## Colours
- Card `#100f12`, active highlight `#1b1c1f`, divider `#1e1d20`.
- Active and hovered text and icons `#fbfcff`; the rest `#959497`.
- Badge `#dc2833` with white text. Avatar `#ee6c55` → `#e8ad4f`.

## Components
- Rows are shadcn `Button` (ghost, overridden) with lucide icons: House, Inbox, Folder, PanelTop, ToggleLeft, and PanelLeft for Collapse.
- shadcn `Badge` for the count, `Separator` for the divider, `Avatar` for the logo.

## Interactions (measured)
- **Collapse** (click Collapse):
  1. Every label (and the name) fades out together, with a slight blur: about 0.15s, ease-in.
  2. About 0.2s after the click, the width eases from 275 to 70: ease-out, 0.48s, cubic-bezier about [0.25, 0.8, 0.3, 1], no overshoot. The analyser fit `[0.22, 0.8, 0.34, 1]` at 0.45s, and the other runs gave CSS `ease` at 0.39s.
  3. The badge dot pops in as the width lands.
- **Expand** (click the collapsed rail button):
  1. The width overshoots by about 10% and settles: `easeOutBack` [0.34, 1.56, 0.64, 1] for 0.53s. The analyser matched it by name on 4 of 4 runs.
  2. Labels fade in with blur, top to bottom, starting about 0.08s after the width starts and 0.045s apart. The badge comes in with Inbox.
- **Select:** clicking a row slides the highlight to it, shared-layout style. My guess: a spring, 0.3s with bounce 0.15.
- **Hover:** the row's icon and label brighten to white. No fill appears.
- **Reduced motion:** state changes happen instantly.
