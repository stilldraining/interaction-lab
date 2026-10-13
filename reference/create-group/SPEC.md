# Create group: spec

Source: the video in `reference/x-sucodeee-2107788162982695007/` (from https://x.com/sucodeee/status/2107788162982695007, "Create a group"). It's someone else's work, so the media stays out of git and out of published pages. `MOTION.md` there has the timeline; states and transition sheets sit beside it.

The capture is 1362×1052. Measured edge to edge, the "New group" shell is 140px tall with 14px padding: the code input's 50px pill with 5px padding, so the scale is 2.8 and pixel measurements below are divided by 2.8. (A first pass guessed 3.42 from a bounding box that caught the shadow and cursor; the text came out too large for the boxes, which is how the error showed up.) Colours were sampled from the frames.

## What it is

One white shell that changes shape through a short flow:

1. **Button:** "New group" with a people icon.
2. **Add people:** a card with a header chip (icon, "Add people", a stack of chosen avatars), a close button, five people with radios, and a full-width "Next" with a count.
3. **Name the group:** the same card, shorter: a name field with a live initials avatar, six colour swatches, then "Back" and "Create group".
4. **Creating:** "Back" folds away and the button becomes a full-width spinner, "Creating".
5. **Done:** the card shrinks to a green pill: check, the group's name, the avatar stack.

## Layout and sizes (CSS px)

- **Shell:** white, soft shadow. Button: 5px padding, 50px tall, round. Card: 264px wide, 8px padding, 26px corner radius; content pinned to the top so the header stays put as the card resizes. Done: 5px padding round the 40px chip (50px tall).
- **Header:** a 40px chip in `--group-fill`, full radius: 16px icon, 14px semibold title (clipped, not ellipsised: "Name the gro…"), then the avatar stack (24px avatars, 2px white ring, overlapping by 8px), clipped by the chip's round end. A 40px round close button beside it.
- **People rows:** 42px each, five of them: 24px avatar (initials 10px semibold on its pastel), name 13px medium, role 12px muted, and a 20px radio at the right. Hovered row: a full-radius `--group-fill` highlight that slides between rows.
- **Radio:** a 1.5px `--group-ring` circle; checked, a filled `--group-ink` circle with a white check.
- **Next:** full width, 40px, full radius; label 14px semibold plus an 18px count badge. Disabled (nobody chosen): `--group-disabled`. Enabled: `--group-ink`.
- **Name field:** 40px chip in `--group-fill`: pencil icon, text (14px), placeholder "Group name", and a 30px initials avatar on the selected swatch colour at the right.
- **Swatches:** six 23px circles in the pastel palette; the selected one has a 2px `--group-ink` ring (34px across).
- **Footer:** "Back" (fill chip, chevron, 88px) and "Create group" (`--group-ink`, takes the rest; ready even before a name is typed, as in the reference).
- **Done chip:** `--group-success`, white check and name, the avatar stack at the right.

## Colours

| Token | Value | Use |
|---|---|---|
| `--group-stage` | `#f6f4f0` | page background |
| `--group-shell` | `#ffffff` | shell |
| `--group-fill` | `#ecebe4` | chips, buttons, field, hover highlight |
| `--group-ink` | `#1d1c19` | text, checked radio, primary button |
| `--group-muted` | `#8b8981` | roles, placeholder, icons |
| `--group-ring` | `#aba9a5` | empty radio |
| `--group-disabled` | `#c7c3b9` | Next with nobody chosen |
| `--group-success` | `#26bc4e` | done chip |
| Pastels | `#e1d2bc` `#caddc9` `#d6caea` `#c7d9e8` `#eac8c6` `#e8ddb1` | avatars and swatches |

## Components (shadcn mapping)

- `Button` for New group, close, Next, Back, Create group.
- `Avatar` / `AvatarFallback` for every initials circle; `AvatarGroup` for the stacks.
- `Checkbox`, restyled round, for each person's radio (multi-select).
- `Input` for the group name.
- Icons: lucide `Users`, `X`, `Check`, `Pencil`, `ChevronLeft`; a ring spinner as in the code input.

## Interactions

- New group opens the card. The close button folds it back to the button.
- Tap a row (or its radio) to choose a person; tap again to remove them. Next shows how many are chosen and is disabled at zero.
- Next goes to Name the group; Back returns with choices kept.
- Initials come from the name: the first letters of the first two words, or the first two letters of a single word ("new" → NE, "new g" → NG).
- Picking a swatch recolours the initials avatar.
- Create group (needs a name) shows Creating for about 1.2s, then Done. Tapping Done starts again.
- Reduced motion: no animation, but Creating still runs its full wait.

## Motion (measured from the reference)

| Movement | Reference |
|---|---|
| Button → card | ~0.6s. The label blurs out; the shell grows wide then tall with a small overshoot; the header chip arrives first, then the rows blur in top to bottom, then Next. The close button fades in. |
| Choosing a person | The radio fills; a copy of the avatar flies from the row up into the header stack (~0.2s); Next's count swaps digits with a blur. |
| Next → Name the group | ~0.7s. List rows blur out; the title cross-fades; the avatars stay put; Next's label becomes "Create group" and the button narrows to the right as Back grows in; the card shrinks to the new height; the field and swatches blur in. |
| Swatch | The ring moves to the chosen swatch; the initials avatar recolours. |
| Create → Creating | Back folds away; the button stretches full width; label becomes spinner + "Creating". |
| Creating → Done | ~0.8s. The header chip turns green and becomes "✓ name + avatars"; everything else blurs out; the card shrinks round the chip to the final pill; a light sheen sweeps across it. |

Built finish: the chip stays full width as it turns green (name left, avatars right) so it never jumps; the rest of the card and the close button stop holding space at once (`popLayout`), and the shell and chip share one spring (`visualDuration 0.55`, `bounce 0.05`) so the card shrinks round the chip in one smooth movement. An earlier version let the chip shrink to its content first and gave height a slower, bouncier spring, which read as janky.

Exact springs are tuned by recording ours at the same scale and framing and comparing frame by frame.
