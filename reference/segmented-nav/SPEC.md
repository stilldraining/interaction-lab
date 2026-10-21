# Segmented navigation: spec

Source: the video in `reference/x-tilljanek-2105929799613243856/`, from https://x.com/tilljanek/status/2105929799613243856 ("Segmented Navigation", a free Framer Marketplace component). It's someone else's work, so the media stays out of git and out of published pages. `MOTION.md` there has the timeline.

The video is 1444 × 1080 at 60fps, about 2× scale. The screen recorder also zooms the camera in by about 1.32× while hovering. Sizes are measured at rest, or divided by that zoom, and are CSS px.

## What it is

A dark pill with ten small tick marks, one per link, built to fit many destinations into a small space.
- **Hover:** the tick under the pointer grows into a white pill labelled "LINK n". The ticks either side grow taller and lighter, fading off with distance.
- **Moving the pointer:** the effect follows it. Sweeping quickly shows the pill half-formed (a grey rounded square), and the label only arrives once it has grown.
- **Leaving:** everything shrinks back to identical ticks.
- **Click:** not shown in the video. Ours selects the link, which is stored in the URL and shown as a slightly brighter tick at rest, and shows a toast.

## Layout and sizes

| Part | Size | Colour |
|---|---|---|
| Track | 288 × 58 at rest, 64 tall on hover; about 27px side padding; fully rounded | `#191919`, 1px `#262626` edge |
| Gap between items | 21px, constant (the track widens as items grow) | |
| Tick at rest | 5 × 19, fully rounded | `#333333` |
| Two away | 7.5 × 24 | `#616161` |
| Next door | 9 × 28 | `#a1a1a1` |
| Hovered | about 69 × 36, 12px radius | white, with "LINK n" in 13px / 500, uppercase, `#111` |
| Selected, at rest (ours) | tick | `#5c5c5c` |

The page is black.

## Components

- A `nav` of shadcn `Button`s, one per link, each with an `aria-label` ("Link 4"). The pointer and the keyboard focus both drive the effect.
- A sonner toast on click.
- The selection lives in the URL: `?link=4`, via nuqs.

## Motion (from the frames; guesses noted)

| Move | Plan |
|---|---|
| Size and shape | Each item springs to its size for its distance from the hovered one: `visualDuration 0.25`, `bounce 0.15`. The reference moves in about 0.2–0.25s. |
| Colour | 0.2s ease |
| Label | Blurs in 0.12s after an item becomes the hovered one (0.2s), so quick sweeps show only the half-formed pill |
| Track height | 58 → 64 on hover, same spring |
| Grow in place | The track stays centred, so a growing item would drift out from under the pointer. The track shifts (`x`, same spring) by exactly that drift, computed from the known sizes (`segOffset`), so the hovered item stays centred where it sits at rest, as on a dock. |
| Picking | The hovered item is the one whose box is nearest the pointer, and it keeps the hover until the pointer is 8px past its edge |
| Reduced motion | Sizes change instantly |
