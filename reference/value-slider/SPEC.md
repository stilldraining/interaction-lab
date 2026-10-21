# Value slider: spec

Source: the video in `reference/x-justvasi-2105314978337022365/`, from https://x.com/justvasi/status/2105314978337022365 ("The value label moves behind the drag handle to avoid overlap"). It's someone else's work, so the media stays out of git and out of published pages. `MOTION.md` there has the timeline.

The video is 2850 × 1900 and heavily zoomed (about 5.7× at rest, more during a camera zoom), so sizes are taken as ratios of the track and set on a 288px track. CSS px.

## What it is

An "Opacity" slider: a light track, a grey fill up to a dark bar handle, the label at the left and the value at the right.

- **Drag:** the fill follows the pointer. While pressed, the handle turns pale.
- **Value hop:** when the handle reaches the value, the value jumps to just left of the handle (inside the fill) so they never overlap. Back below, it returns to the right end. It moves through a blur.
- **Label:** the handle can pass over "Opacity", dimming to pale while it does. Pushed all the way left (0%), the label shifts right to make room.
- **Overdrag:** pulling past either end stretches the slider elastically (rubber band). It springs back on release.
- **Type a value:** click the value to edit it. It's selected with a lime highlight. Type a number, then Enter (or click away) and the fill glides there. Escape cancels.
- **Keyboard:** Tab shows a lime ring. Arrows step by 1, Shift+Arrows by 10, and Home and End go to 0 and 100. The fill glides to each step, with the handle pale while it moves.

## Layout and sizes

- **Track:** 288 × 36, 8px radius, `#fbfbfc`. The page is `#f3f3f6`.
- **Fill:** `#e1e1e4`, same radius. It ends 8px past the handle, so at 0% a small 16px cap remains.
- **Handle:** a 4 × 18 bar with a 2px radius. `#2b2b2b`, or pale `#b4b4b8` while pressed, moving or over the label.
- **Label:** "Opacity", 13px / 500, `#1c1c1c`, 11px from the left.
- **Value:** Geist Mono 13px, `#2e2e2e`, 11px from the right. When it hops, it sits 10px left of the handle.
- **Focus ring:** 2px `#d4ec4b` around the track. The edit selection is `#e3f1a4`.

## Components

- shadcn `Slider` (Radix) as the interactive layer: pointer drag with capture, keyboard, and `role="slider"` with its value. It's invisible, over our own drawing.
- shadcn `Input` for editing the value.
- The value lives in the URL: `?opacity=60`, via nuqs.

## Motion (from the frames; guesses noted)

| Move | Plan |
|---|---|
| Fill and handle | Follow a spring on the value: `visualDuration 0.28`, `bounce 0`. Close to direct while dragging, a glide for keys and typed values. |
| Value hop | Blur crossfade, 0.15s |
| Overdrag | Stretch = 14 × (1 − e^(−overshoot / 60)) px. Springs back on release (0.4s, bounce 0.3). |
| Handle tone | 0.15s colour |
| Reduced motion | No glide or stretch |
