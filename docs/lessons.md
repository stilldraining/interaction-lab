# Lessons

What the piece threads have learned that isn't yet built into a step of the brief or a tool. Piece threads read this at the start and at the start of every round ([briefs/piece.md](briefs/piece.md)); it isn't part of the brief the user agreed.

**How lessons get here:** threads send lessons to Main with their messages; only Main writes this file ([briefs/main.md](briefs/main.md), "Lessons"). Each lesson is dated, names the piece it came from, and is written as a check. A lesson is dropped once a step or a tool does the job. A lesson that would change an agreed step goes to the user as a question first. Taste notes are the user's own words, exactly as they said them, never paraphrased.

*Started 2026-12-04. Of the ten lessons in the old piece brief, eight are now built into the agreed steps and tools (by-eye numbers, rest and hover, a steady clock, random ranges, boosted copies, measuring by script, reviewers contradicting each other, reviewing what the user will look at). The first two below are the ones left; the rest came in after.*

## Checks
1. **Compare colours like the clip was encoded.** X clips are H.264 with 4:2:0 chroma, which greys small coloured dots. Encode your own frames the same way before comparing colour, or you'll chase a difference that isn't there. *(Green dot terrain, 2026-12-03; replica and remix.)*
2. **Put canvases on whole pixels.** A centred canvas at a half-pixel position (a 900 px viewport put the terrain at top 112.5) shifts element screenshots by 2 px. Pick a capture viewport that lands it on whole pixels (`frames:canvas` warns about it). *(Green dot terrain, 2026-12-03; replica and remix.)*
3. **Check one cell's pixels against the clip before tuning colours.** A cell grid drawn half a pixel off the clip's grid smeared every 2 px core into three half-lit pixels, so reviewers called it "hazy" and it looked like a colour problem; it was alignment. *(Tracked pixel butterfly, 2026-12-04.)*
4. **Start a timed piece's clock on the clip's frame 1.** By default `frames:piece` lets the page run 800 ms before its first frame, so a piece's flaps and clicks never line up with the clip. Run it with `PIECE_FROM_MOUNT=1` (scripts/README.md, "Whole-millisecond steps") and replay the clip's pointer path in `--steps`; then every comparison is frame for frame. *(Tracked pixel butterfly, 2026-12-04.)*
5. **Judge brightness and cell textures on full-size crops at the clip's own scale, not shrunk sheets.** The clip's glow spreads over whole cells, so near-white counts on shrunk sheets and at full size pointed opposite ways *(Tracked pixel butterfly, 2026-12-04)*. Captures at 1× resampled a clip's 3× LED grid into column stripes, so a correct ordered dither got swapped for a wrong random one *(Deployment deck, 2026-12-04)*. Give reviewers full-size crops of bright areas and of any dither or cell pattern.
6. **Never use `setTimeout(fn, Infinity)` to mean "never".** Infinity overflows the timer and it fires at once: a run that "stopped" by setting its later delays to Infinity jumped straight to the last stage. Skip the scheduling instead. *(Deployment deck, 2026-12-04; fixed in 5fa34d4.)*

## Taste
The user's words about pieces, exactly as they said them, dated, with the piece. Earlier ones are in [NOTES.md](NOTES.md), "Your taste, from feedback on the pieces we built".

*(None yet.)*
