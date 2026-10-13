# Code input: spec

Source: the video in `reference/x-sucodeee-2107420636113191248/` (from https://x.com/sucodeee/status/2107420636113191248, "Code input for SwiftUI and Web"). It's someone else's work, so the media stays out of git and out of published pages. Read the states and transition sheets there alongside this spec; `MOTION.md` there has the timeline.

The capture is 1494×1018 and looks like a 3× retina recording, so pixel measurements below are divided by 3 to get CSS pixels. Colours were sampled from the frames.

## What it is

One pill that changes shape between five states:

1. **Idle:** a button reading "Enter code" with a lock icon.
2. **Entering:** six code slots; the active slot has a dark outline and a blinking caret.
3. **Verifying:** a spinner and "Verifying".
4. **Error:** the six slots again, pink with red digits; the digits then drop out and the input resets.
5. **Verified:** green, with a check and "Verified".

Flow: tap the button → type six digits → verifying → error (and back to entering) or verified. In the demo, `123456` is the correct code, as in the video's second attempt; anything else errors, as with its first attempt (`213212`).

## Layout and sizes (CSS px)

- **Shell:** a white pill (`--code-shell`) with 5px padding around the content, fully rounded, with a soft shadow below (it fades over ~12px). Height 50px.
- **Button / status content:** a 40px-high fully rounded pill in `--code-fill`, 18px side padding, 8px between icon and label. Idle shell is about 141px wide; Verifying about 136px; Verified about 128px.
- **Slots:** six, 35×40px, 6px apart (shell about 250px wide). Fill `--code-fill`, corner radius 12px; the first slot's left side and the last slot's right side follow the shell's round ends (radius 20px).
- **Active slot:** a 2px `--code-ink` outline on the slot's shape; a 1.5×18px caret in its centre, blinking.
- **Icons:** lucide `Lock` (idle) and `Check` (verified), 16px, stroke 2. The spinner is a 16px ring: a faint full circle with a darker quarter arc turning.

## Typography

- Labels ("Enter code", "Verifying", "Verified"): 15px, semibold (600), Inter.
- Digits: 16px, semibold (600), tabular figures.

## Colours

| Token | Value | Use |
|---|---|---|
| `--code-stage` | `#f6f4f0` | page background behind the demo |
| `--code-shell` | `#ffffff` | outer pill |
| `--code-fill` | `#ecebe4` | button, status pill and empty slots |
| `--code-ink` | `#121109` | text, digits, outline, caret, spinner arc |
| `--code-error-fill` | `#fae3e4` | slots in the error state |
| `--code-error-ink` | `#da2b4d` | digits in the error state |
| `--code-success` | `#26bc4e` | verified pill (text and icon white) |

Shadow (guess from the gradient under the pill): `0 1px 2px rgb(0 0 0 / 0.05), 0 6px 14px rgb(0 0 0 / 0.06)`.

## Components (shadcn mapping)

- `Button`-like idle state: a native `button` styled to the spec, since shadcn's `Button` variants don't fit a pill inside a pill. (The shell is a container, not a control.)
- Code entry: shadcn **InputOTP** and **InputOTPGroup** (keyboard, paste, focus, autofill and accessibility from `input-otp`). The slots are rendered from the same `OTPInputContext`, because shadcn's `InputOTPSlot` prints the character directly and can't animate it.
- Icons: lucide.

## Interactions

- Tap or press Enter/Space on the button to open the input; focus moves into it.
- Typing fills slots left to right; Backspace removes the last digit; pasting a 6-digit code fills all slots.
- Six digits submit automatically.
- After an error the input clears and is ready to type again; after "Verified", tapping the pill resets to the button (demo only).
- The button squashes slightly while pressed.
- Reduced motion: no animation, blur or overshoot, but the flow keeps its timing: every code shows Verifying for its full second (right or wrong), and an error holds before it clears. Only the animation pauses collapse.

## Motion (measured from the reference, then tuned)

The same pattern runs every state change: the old content squeezes in and blurs out, the shell shrinks to an empty capsule, then springs open to the new content's width, overshooting a little before settling, while the new content grows in from 60% with a blur. In Motion terms: the shell animates its `width` (measured from the incoming content), and outgoing and incoming content share one grid cell inside `AnimatePresence` so the outgoing content fades in place. Settings live in `components/code-input/code-input-motion.ts`.

| Movement | Reference | Built |
|---|---|---|
| Idle → entering | ~500ms to settle, clear overshoot | Content out 0.15s (opacity, blur 6px, scale 0.6); shell shrinks on a spring (`visualDuration 0.18`, no bounce) to a 70px capsule; after 0.16s it opens on a spring (`visualDuration 0.45`, `bounce 0.3`); content in 0.3s from scale 0.6. Measured ~470ms |
| Typing a digit | ~125–340ms per digit | Digit rises 6px with a 4px blur, 0.18s; the outline slides on a shared `layoutId` (`visualDuration 0.22`, `bounce 0.15`). Measured ~220ms |
| Entering → verifying | slots squeeze, small blank capsule, then open | Same state-change pattern |
| Verifying → error | big overshoot as the red slots open | Same pattern; error colours from the start |
| Error clears | digits fall away right to left | After a 0.6s hold: each digit falls 10px with blur in 0.24s, one every 0.1s from the last; once the last has gone, back to grey with the first slot active |
| Verifying → verified | spinner becomes a check, "ying" → "ied", grey → green | Colours crossfade 0.3s; icon and suffix swap with a blur, 0.2s, `popLayout` |
| Spinner | turns continuously | One turn per 0.8s |

Verified by recording our version (`npm run record -- code-input`, framed and scaled to match the reference at 3×) and comparing each movement frame by frame with the reference.
