# Email invite: spec

Source: the video in `reference/x-sucodeee-2106836743257542853/`, from https://x.com/sucodeee/status/2106836743257542853. It was found on Collect UI, credited to @sucodeee. It's someone else's work, so the media stays out of git and out of published pages. `MOTION.md` there has the timeline.

The video is 1328 × 938, about 3× scale (a 28px avatar is 87 video px). Same author and visual language as Create Group. Sizes below are CSS px.

## What it is

A white pill holding a stack of member avatars and an "+ Invite" button.

1. **Invite:** the button widens into an email field. The plus becomes an envelope, and the word "Invite" stays put while "by email" blurs in after it, forming the placeholder "Invite by email". A blue caret appears. The avatar stack compresses until only the front avatar shows in full, with slivers of the others behind it. A grey Send button blurs in at the right of the field.
2. **Typing:** Send turns near-black once the address is valid.
3. **Send:** Send turns blue and reads "Sent". The blue button then shrinks to a dot and flies to the front of the stack, where it becomes the new member's avatar (blue, with their initial). The field closes back to "+ Invite" and the stack fans out again. A light sheen sweeps across the new avatar, and about a second later it settles from blue to a pastel like the others.
4. **Escape or the button's ✕:** closes without inviting. (The video doesn't show dismissal; this is ours.)

## Layout and sizes

- **Shell:** white, fully rounded, 4px padding, 8px between the stack and the button or field, with the soft Create Group shadow. About 173px wide closed and 286px open.
- **Avatars:** 28px circles with a 2px white ring and 11px / 600 initials in `#685e54`.
  - Closed, they overlap by 8px.
  - Open, by 24px, leaving 4px slivers.
  - The first avatar sits in front.
- **Button and field:** 40px tall, fully rounded, fill `#ecebe4`, 14px from the left edge to the icon.
  - **Icon:** 16px.
  - **Label:** "Invite", 14px / 500.
  - **Widths:** about 83px closed, 230px open.
- **Send:** 32px tall, 14px side padding, 13px / 600 white text, 4px inside the field's right edge.
- **Page:** `#f6f4f0`.

## Colours

`--invite-stage #f6f4f0`, `--invite-shell #ffffff`, `--invite-fill #ecebe4`, `--invite-ink #181712`, `--invite-muted #8b8981`, `--invite-letter #685e54`, `--invite-disabled #c9c4bb`, `--invite-sent #3142f2`. The avatar pastels are `#e6dcd0`, `#d8e3d8`, `#e0d8e9`, `#d6e0ea` and `#eadbd3`.

## Components

- shadcn `Avatar` (with `AvatarFallback`), `Button` (Send) and `Input` (the email field).
- lucide `Plus` and `Mail`.

## Motion (from the frames; guesses noted)

| Move | Plan |
|---|---|
| Open | Field width spring (0.35s, bounce 0.15). Avatar overlap springs 8 → 24px. Icon swaps through a blur. "by email" and Send blur in after 0.1s. |
| Send ready | Send fades grey → ink (0.2s) |
| Sent | Send turns blue and reads "Sent" (0.2s). It holds for 0.25s. |
| Flight | A blue dot leaves the Send button's place and flies to the reserved front-of-stack slot: spring 0.42s, bounce 0.12, shrinking from the button to a 28px circle. "Sent" fades out as it goes. |
| Close | Once it lands: the field closes (the reverse of open), the stack fans back out, and the new avatar is in front |
| Sheen | A white diagonal gloss crosses the new avatar (0.6s) as it lands |
| Settle | 1.2s later, the new avatar eases from blue to its pastel (0.7s). A guess; the video shows it fading over about a second. |
| Reduced motion | No flight or sheen; states change directly |
