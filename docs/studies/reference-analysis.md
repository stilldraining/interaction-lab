# What the references say we want to make

*Study, 2 December 2026, of the user's 24 hand-picked posts and Ilia Zolotukhin's latest posts (docs/references/hand-picked.md). Each was read from its frames in `reference/`. The designs belong to the people credited.*

## The references, one line each

**Interface pieces: one component, alive**

| Post | What it is |
|---|---|
| a1x45h | Agent task cards stacked in depth; Done or Skip sends the top card away and the next comes forward |
| kaolti | Theme toggle: a glass knob with a pixel moon or sun and a glowing rim |
| vanjek | A "Vibe" select; choosing an option sets off a particle swarm in that option's colour |
| sashabirukoff | Timer with LED dot-matrix digits |
| tilljanek | Segmented navigation that fits many buttons into one compact bar |
| nitishkmrk | Reveal to copy |
| kshvbgde | An expense button that runs its checks one by one before it submits |
| stoicdesignn | A deployment card stack with a dot-matrix progress bar, live log line and a fail state |
| seanaiux | A dark bento dashboard on warm grey (bars, dot-grid sleep chart, focus ring, waveform); a tab change morphs the whole card |
| Jakubantalik | Voice input: a spectral pixel wave along the input's bottom edge that reacts to listening and thinking; the card tilts and blurs between states |
| bestdesignsonx (Jakub's orbs) | Status pills, each with a small particle sphere that moves differently per state: working, planning, searching, thinking |
| withAnimationUI | A "Run action" pill that steps through tasks (icon and text swap) and ends on a green "Action done" |
| recentdesign | App Store review status told as weather: sending is a paper plane through cloud, approved is sunburst, rejected is the plane burning in rain and lightning |

**Generative pieces: a field or a scene**

| Post | What it is |
|---|---|
| eddietree (both) | Pixel-art Gaussian splat dioramas: a ruined room with a figure at a CRT, overgrown with foliage |
| dakshpixelup (both) | Art direction for a deep-tech brand: dot-grid contour fields, lit regions, scanning rings with labels, set into a landing page |
| ayushsoni | An ASCII motion field |
| stackedlol | ASCII sharks swimming as a flock through a glyph field |
| Navedux | A dot-matrix butterfly with HUD target reticles; colour waves sweep the wings |
| gruffwashere | An iris drawn in glyphs that grows on screen, with coordinate labels; interactive, with sound |
| iliazolotukhin | Generative posters (pixel cell fields with readouts, an equaliser of "flames") and a brand ("alloy") with dot-filled type and isometric plates |

**Bridges and techniques**

| Post | What it is |
|---|---|
| disarto_max | Still dark UI cards set over painted and pixel-art landscapes |
| motiondotdev | Real rotational motion blur on HTML elements through Chrome's HTML-in-canvas |
| shadcn | The UI SDK announcement (text only) |

## What they have in common

1. **Everything is made of marks.** In 15 of the 24 the picture is built from discrete dots, pixels, glyphs or particles: dot-matrix progress, pixel icons, particle waves and orbs, LED digits, ASCII fields, dot-filled type, pixelated splats. This is the strongest thread in the set.
2. **Dark ground, one light.** Nearly all sit on black or near-black, with one vivid hue or a spectral gradient that seems to emit light (glow, rim light, bloom). The few light ones (withAnimationUI, vanjek) keep everything else neutral so the one colour carries.
3. **The interface shows a process, not a screen.** Most of the interface pieces are a state changing over time: listening, thinking, sending, building, checking, done, failed. They're the states of an AI or agent era (orbs, voice, run action, deploy, review).
4. **The emotion is in the material.** Weather for success and failure, a glow that breathes, cards with physical depth. The state is felt, not only labelled.
5. **Technical annotation as decoration.** Coordinates, seeds, parameter readouts and target boxes sit on top of the art (gruff, Navedux, Ilia, daksh). It reads as an instrument.
6. **Small, centred and looping.** Each is one thing on a plain stage, a few seconds long, made to be watched as a clip.

## What we want to be able to produce

Two kinds of piece, plus the bridge between them:

- **An alive component.** One interface element, centred on a plain stage, running through its states (idle, working, done or failed) in a short loop. Its life comes from a field of marks or a material, not only from layout motion.
- **A generative piece.** A field or scene made of marks (dots, glyphs, splats), often with technical labels, composed like a poster.
- **UI over art.** A component set over a generative or painted backdrop (disarto), where the two kinds meet.

## What that asks of the libraries

The capabilities that come up again and again, which is where goal 2 should look first:

- Drawing fields of dots, pixels and glyphs fast: canvas, WebGL, ASCII renderers, dot fonts.
- Particles that hold a shape and react to state.
- Shaders for light, glow, gradients and weather (cloud, rain, sunburst).
- Splats and 3D for dioramas.
- UI motion for state changes: text swaps, morphs, stacks, step sequences.
- Sound timed to the motion.
