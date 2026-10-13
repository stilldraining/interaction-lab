# Halogen timer: spec

Source: the video in `reference/x-sashabirukoff-2109689050043236593/`, from https://x.com/sashabirukoff/status/2109689050043236593 ("halogen-timer-3-square-seamless"). It's someone else's work, so the media stays out of git and out of published pages. `MOTION.md` there has the timeline.

The video is 1080 × 1080 at 30fps, a seamless 6s loop. Sizes assume it's rendered at about 2.9× (an 8px LED pitch gives 23 video px), so they are CSS px.

## What it is

A small black pill, like a Dynamic Island live activity:
- **Left:** a round matrix of red LEDs. A lit band sweeps diagonally across it, over and over.
- **Right:** a white elapsed-time readout (0:00, 0:01, …).

## Layout and sizes

- **Pill:** 146 × 56, fully rounded, fill `#19181d`, 1.5px rim `rgb(255 255 255 / 0.2)`. 14px left padding, 18px right padding.
- **LED matrix:** 5 columns on an 8px pitch, 5.5px dots. The top and bottom rows hold only the middle 3, so the shape is round: 21 dots in rows of 3, 5, 5, 5, 3.
- **Gap:** 19px between the matrix and the time.
- **Time:** 26px / 500, white, tabular digits.
- **Page:** lavender, warming to pink toward the top-right (`#c6c3fd` → `#d6cffe` → `#fde0ff`).

## Colours

| Token | Value | Use |
|---|---|---|
| `--halogen-pill` | `#19181d` | pill |
| `--halogen-lit` | `#fc001a` | lit LED |
| `--halogen-unlit` | `#5c0e1d` | unlit LED |
| `--halogen-text` | `#ffffff` | time |
| `--halogen-stage-*` | `#c6c3fd` · `#d6cffe` · `#fde0ff` | page gradient, bottom-left to top-right |

## Motion (measured from every LED, every frame)

The wave is measured, not guessed. All five cycles in the video agree within half a frame.

- **Period:** 1.2s, exactly 36 frames. The video's 6s loop is five cycles.
- **Each LED:** lit for 0.55s (16.5 frames, 46% of the cycle), dim for the rest.
- **Phase:** each LED switches on at `0.141s + 0.172s × column − 0.058s × row`, modulo 1.2s, where column 0 is left and row 0 is top. So the band starts at the bottom-left and sweeps up and to the right. The fit's worst miss is 0.48 frames.
- **Switching:** effectively instant, within one frame. We use 40ms on and 60ms off (a guess for the "halogen" feel, too fast to read as a fade).
- **Time:** counts up one second at a time, independent of the wave.

## Components

- No shadcn component fits a decorative LED readout, so it's plain markup with Tailwind.
- The pill is a `button`: tapping it pauses or resumes.

## Interactions

The reference has none, so these are ours:
- **Tap to pause:** the time stops and the LEDs cool down to dim over 0.4s. Tap again and they warm back up.
- **Reduced motion:** the LEDs hold a still frame (half lit); the time still counts.
