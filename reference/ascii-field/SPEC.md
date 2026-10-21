# ASCII field: spec

Source: the video in `reference/x-ayushsoni-io-2109879028983501259/`, from https://x.com/ayushsoni_io/status/2109879028983501259 ("ascii motion"). It's someone else's work, so the media stays out of git and out of published pages. `MOTION.md` there has the timeline.

The video is 2200 × 2200 at 60fps, about 3× scale. CSS px below.

**The reference's posters carry a real brand** (a wordmark, a logo and a tagline). The replica keeps the layout and the motion but uses neutral placeholder copy and no logo.

## What it is

Two portrait poster cards side by side. Each has a region of ASCII characters drawn from a smoothly flowing noise field:
- **Field:** where the field is low, cells are blank, so drifting organic holes and blobs form. Higher values pick denser characters and brighter colours.
- **Motion:** the shapes flow and morph continuously. There's no interaction; it's a motion study.

| Card | Background | ASCII region | Text |
|---|---|---|---|
| Left | black | lower two-thirds | wordmark and headline on top, in white |
| Right | blue `#0846f5` | upper three-quarters | small mark and line of text at the bottom, in white |

## Layout and sizes

- **Cards:** 270 × 480 (9:16), 14px radius, 22px apart, on a `#e6e6e6` page. 16px padding for the text.
- **Wordmark:** 26px / 700, tight, with a small 10px "Studio" beneath.
- **Headline:** 20px / 500, 1.1 line height, white.
- **Grid:** monospace 9px, cells 6.25 × 10.5. About 43 columns.

## Character ramp and colour

- **Ramp, low to high:** blank, `# % ! ' ? > = + $`, then letters `C A S I E F D`. The reference uses its brand's letters for the top of the ramp; ours are neutral.
- **Black card:** navy `#26264a`, then blue `#4458ff`, then pale `#d8dcef` as the value rises.
- **Blue card:** `#5f8cf5`, then `#8fc4f5`, then `#c8f2ff`.

## Components

- shadcn `Card` for the posters, server-rendered.
- The ASCII field is a small client component: a canvas drawn every frame through Motion's `useAnimationFrame`, from a 3D simplex noise.

## Motion (guesses tuned by eye against the video)

| Move | Plan |
|---|---|
| Field | Two octaves of 3D simplex noise over (column × 0.085, row × 0.13, time × 0.18), normalised to 0–1 |
| Holes | Below 0.42 the cell is blank. Above that the value maps across the ramp. |
| Speed | Shapes visibly reform over 2–4s, as in the reference |
| Cards | Each card samples a different region of the field, so they move independently |
| Reduced motion | One still frame |
