# Interaction Atlas: rich UI is small parts, stacked

> **Retired, 2 December 2026.** The reference library (`docs/references/`) has taken its place, organised per concept. Two things carry over:
> - **The seven studies** are starting notes for the inbox when it analyses those posts (kshvbgde, a1x45h, stoicdesignn, dakshpixelup x2, motiondotdev, kyleanthony). Anything taken from here gets re-checked against the frames.
> - **The "Have" column** of the parts catalogue says which existing pieces already do something (a width morph in Collapsing Sidebar, for example). The Libraries thread folds these into the catalogue's "what we made with it".
>
> Its layers live on as the analysis template's property sections. Nothing else here is current, and nothing here is a plan.

*Study, 1 December 2026. Written from frame-by-frame studies of each post's video. None of their media is included; the designs belong to the people credited.*

None of the seven pieces is one clever effect. Each is four to six single-interaction parts, one per layer, composed into one moment. Many of those parts already exist somewhere in this project. The job is to make them a kit an agent can compose.

**The five layers**

| Layer | What it covers |
|---|---|
| Behaviour | What it does: state, input, accessibility |
| Motion | How it moves |
| Material | What it's made of: surface, light, depth |
| Field | Canvas or shader layers: dots, glyphs, particles, noise |
| Sound | What it sounds like: taps, ticks, confirmations, timed to the motion |

Sound was added on 2 December 2026, after the Libraries thread catalogued Soundcn. The seven studies were read from muted frames, so none of them records a sound part yet.

## Anatomy of one piece

kshvbgde's "Submit expense" button (study 1), taken apart by layer. ✅ marks parts we already have.

| Layer | Parts |
|---|---|
| Behaviour | button · step sequence · live status |
| Motion | lens roller · width morph ✅ · spinner to check ✅ · collapse to result |
| Material | dark lens pill · white chips · depth-of-field blur |
| Field | none needed |
| Sound | not studied (frames only); a tick per check and a confirm on done would fit |

## The seven studies

### 1. A button that shows its checks

[kshvbgde](https://x.com/kshvbgde/status/2126561365318066473): "this button has more due diligence than my CA"

1. A dark "Submit expense ₹4,820" pill. On click it becomes the first check, "Receipt matched", with a spinner.
2. The dark pill stays fixed in the middle like a lens, and a list of checks scrolls up through it. Above and below it the rows are white chips, more blurred and faded the further they are from the lens. That reads as depth of field, like a picker wheel.
3. Each row's spinner draws into a green tick, then the list moves up one row, about 0.35s per step. The lens widens or narrows to fit each label.
4. After six checks the list collapses into one pill: a green tick, "Approved ₹4,820".

**Likely build:** two copies of the list, light and dark, moving together, with the dark copy clipped to the lens shape. Blur and opacity are set by distance from the centre. All of it is Motion or CSS; no canvas.

**Parts:** step sequence · lens roller · width morph ✅ · spinner to check ✅ · depth blur

### 2. A compass you can flick

[Motion](https://x.com/motiondotdev/status/2126304613586382943): "rotational motion blur on HTML elements"

1. A heading dial: an arc of ticks and labels (340, 350, N, 010) under a fixed yellow needle, with a large readout ("000°") and a small compass point ("N · heading").
2. Flick it and it spins with momentum. While it's fast, ticks and labels smear into true circular blur, not a sideways one.
3. It slows, the blur clears, and it settles on a heading (234°, "SW"). The readout follows every degree.

**Build:** Motion's drag with inertia on a rotation value. The blur uses Chrome's new HTML-in-canvas API: the DOM is drawn into WebGPU, and a shader blurs along the arc by angular speed. Motion has published a guide for it. Elsewhere it falls back to no blur, or to a cheap fake from a few faded rotated copies.

**Parts:** drag to rotate · inertia and snap · rolling digits ✅ · rotational motion blur

### 3. Toasts with depth

[a1x45h](https://x.com/a1x45h/status/2125954480701329717)

1. Dark task cards ("Fix a failing test", with a coloured status dot and a model name) stacked in depth, with the edges of the cards behind peeking above.
2. **Skip:** the card drops back and down and goes out of focus, while the next card rises from the stack and sharpens into focus.
3. **Done:** the button's label collapses into a dark sparkling orb, which bursts into a thin-film rainbow ring (pink, green, blue, like a soap bubble edge) with star specks. The ring sweeps across the card and wipes it to a "Done" state with a green tick and "Just now". Then the next card comes forward.

**Build:** the stack is Motion (y, scale, blur and brightness per depth index). The ring is the only shader-grade part. A conic-gradient ring masked to a thin band, blurred, with canvas sparkles, gets close; a small fragment shader gets it exact.

**Parts:** dismiss or accept · depth stack · focus pull · iridescent wipe · sparkle particles

### 4. A deployment told as a deck

[stoicdesignn](https://x.com/stoicdesignn/status/2127646050039267684): "deployment deck cards"

1. One dark card per stage: Initializing, Cloning, Installing, Building, Deploying. Each has a timer and a spinner.
2. The active stage's progress bar is a grid of square LEDs. The filled part glows in that stage's colour (cyan, violet, magenta, amber, green) with a moving chevron of brightness running through it, and the unfilled cells twinkle grey.
3. Under the bar, a monospace log line swaps with a blur ("Resolving 1,284 packages…" becomes "Linked 1,284 packages in 2.1s").
4. When a stage finishes, it shrinks into a thin row on top of the deck and the next stage takes the front.
5. At the end, "Deployed" shows a row of duration chips and "Ready in 15s". With "Fail the build next time" ticked, the bar turns to red static: "Building failed after 2.6s".

**Build:** the deck is Motion layout. The bar is a small canvas grid, the same technique as the Halogen Timer and Vibe Select. The chevron is a moving brightness function per cell.

**Parts:** step sequence · steps stack up · blur text swap ✅ · LED dot matrix ✅ · hairline dark card

### 5. A hero made of a living field

[dakshpixelup](https://x.com/dakshpixelup/status/2127364588459200705): "more ascii" (three colourways)

1. A full-bleed grid of `+` and `×` glyphs over slow drifting noise. The noise is cut into bands, filled regions against empty ones.
2. Band edges are traced as round coloured dots in a gradient (pink, blue, yellow). Scraps of words ("network", "tt") sit inside the field.
3. Events fire at random spots: a ring of brighter glyphs expands from a point and fades, and a small HUD tag pops up beside it ("NEW HOST api-7").
4. Over it, a calm hero layout: a big two-line headline, one line of copy and a footer nav.

**Build:** our ASCII Field is most of this already (seeded noise on a canvas). Add marching-squares contours for the dot lines, a list of pulse rings that brighten cells by distance, and DOM tags placed at those cells.

**Parts:** noise glyph field ✅ · contours · pulse rings · HUD tags · grain

### 6. Generative art direction

[dakshpixelup](https://x.com/dakshpixelup/status/2122713964056637514): "early art direction for deep tech project"

1. Green: noise thresholded into a dot matrix, with outlines in a lighter green and occasional white flash sweeps across a region.
2. Violet: tiny pink, teal and violet squares scattered along curving lines, like the edges of a Voronoi or a flow field, drifting slowly.
3. Orange: a fine orange grid where white segments wander cell to cell like circuit traces (random walkers on a lattice), coloured where they cross.

**Build:** all three are one fragment shader each: noise, quantised to a grid, with a palette. Or a canvas loop like the ASCII Field. Paper shaders' dot grid and dithering cover the first look out of the box. These belong to the generative art thread.

**Parts:** threshold dot field · flow-line scatter · lattice walkers · flash sweep

### 7. Embroidered patches

[kyleanthony](https://x.com/kyleanthony/status/2126668497640161788): "Recent patch designs"

Four still images of embroidered patches. The thread has direction and sheen, the edges are merrowed borders, and the type is set like a lab badge.

**Build:** this is graphic design first, then a photo-real embroidery render, either a mockup tool or an image model. It's static, not live UI. The material could be faked in code with a stitch-direction shader, but the realistic route is image generation. It belongs to the material library as a look, not a component.

### Also: Skecher UI

[skecher-ui.com](https://skecher-ui.com/) · [CoDesign-Spa27/skecher-ui](https://github.com/CoDesign-Spa27/skecher-ui)

An open-source shadcn registry of more than 25 motion components that you install and own, for example:

```bash
npx shadcn@latest add CoDesign-Spa27/skecher-ui/apple-mail-tabs
```

It matters as a parts bin to draw from, and as a model for how parts can be packaged so an agent can install them.

## Parts catalogue

Every part seen above, with where we already have it in this project, ready to lift into a shared part.

| Part | Layer | Seen in | Have | Tool |
|---|---|---|---|---|
| Step sequence with live status | Behaviour | 1, 4 | Lab: SmoothUI stepper (MIT, components/lab-vendor/smoothui) | SmoothUI; Radix or UI SDK state; a small hook |
| Dismiss or accept stack | Behaviour | 3 | Lab: affectUI Notification Stack; SmoothUI swipe deck (MIT) | affectUI, SmoothUI; sonner toast logic, or a list |
| Drag to rotate, with inertia and snap | Behaviour | 2 | No | Motion drag; UI SDK `bindDrag` |
| Width morph to fit content | Motion | 1 | Collapsing Sidebar, Email Invite, Pill Nav | Motion |
| Spinner to check | Motion | 1, 4 | Reveal to Copy icon swap | Motion `pathLength` |
| Blur text swap | Motion | 4 | Segmented Nav, Collapsing Sidebar | Motion |
| Rolling digits | Motion | 2, 4 | Reveal to Copy slot roll | Motion |
| Lead and trail stretch | Motion | toggle | Jelly Control, Particle Toggle | Motion |
| Lens roller (picker wheel) | Motion | 1 | Lab: Kokonut UI wheel picker (MIT, components/lab-vendor/kokonutui) | Kokonut UI; Motion + clip-path |
| Depth stack with focus pull | Motion | 1, 3, 4 | Lab: SmoothUI Time Machine stack (MIT) | SmoothUI; Motion (y, scale, blur by index) |
| Completed steps stack up | Motion | 4 | No | Motion layout |
| Goo join | Motion | earlier | Action Split | SVG filter |
| Iridescent shockwave wipe | Material | 3 | No | Conic-gradient mask or a small shader |
| Glass and neon rim | Material | toggle | Particle Toggle, Jelly glass | CSS layers; Paper shaders for grain |
| Hairline dark card | Material | 3, 4 | Partly: Collapsing Sidebar | Tokens |
| Depth-of-field blur | Material | 1, 3 | No | CSS filter by distance |
| LED dot matrix | Field | 4, 6 | Halogen Timer, Vibe Select | Canvas 2D |
| Particle shape morph | Field | 3, toggle | Particle Toggle | Canvas 2D |
| Noise glyph field | Field | 5 | ASCII Field | Canvas 2D, simplex |
| Contours and pulse rings | Field | 5 | No | Marching squares on the same grid |
| Rotational motion blur | Field | 2 | No | HTML-in-canvas + WebGPU (Chrome only) |
| Generative shader fields | Field | 6 | No | Paper shaders; fragment shaders |
| Feedback sounds (tap, tick, confirm) | Sound | none yet | Partly, lab only: app/lab/soundcn (switch on/off, soft click); no step tick or done confirm yet | Soundcn (see docs/libraries/soundcn.md) |

23 parts; 11 we already have in some form, and 5 more exist as lab-only library versions (marked "Lab"). The 11 are built into single components today, not lifted out to be reused. The lab versions come from third-party libraries; any of them can be used in a piece.

## Plan: turn the project into a kit

1. **Lift the parts.** Pull the 11 parts we have out of their components into `components/lab/`. Each is one small file with its own motion settings, and each records the layer it belongs to and the tool it needs. The existing replicas then use the shared parts, so nothing is lost.
2. **Fill the gaps.** Build the missing parts that recur most: the depth stack, the lens roller, the step sequence, the iridescent wipe, contours and pulses. Each gets proved by recreating one of the studies from parts alone (studies 1, 3 and 4 first).
3. **Make it composable for agents.** Package the parts like a shadcn registry (as Skecher UI does), with a skill telling agents the layers and how parts compose, for our own use only. Then a remix is swapping parts in one layer and leaving the rest.

The output is MP4 recordings of the pieces, posted to X. The kit and its code are not published, so a library's licence never rules it out (2 December 2026).

**Where the work goes:**
- The **Replicator** thread lifts and builds the parts.
- **Generative art** takes study 6 and the field parts.
- The research brief ([alive-ui-toolkit.md](../research/alive-ui-toolkit.md)) already names the tools: Motion, Paper shaders, canvas, and UI SDK on a trial basis.
