# Library tags

*Kept by the Libraries thread. The only words allowed in an entry's `tags`.*

Tags are what agents search when they match a part of a reference to a library. A library gets **5 to 12** of them: what it draws and what you'd see, not every item it ships. The full item list stays in the entry's text, where agents can still find it.

**Rules**
- Lower case, written exactly as below. Look for an existing tag before adding one: "glass", not "glassy" or "frosted". The "Also called" column says which words map to which tag.
- A new tag needs one library that uses it and a one-line meaning, added here in the same commit.
- Never repeat a category name as a tag (the 25 categories are in [by-need.md](by-need.md)).
- **Notion holds at most 100 options on one property** (tested 3 December 2026: a list of 130 is refused). There are 99 tags below. Past 100, merge two before adding one.
- The first three groups use the reference library's own words ([references/README.md](../references/README.md), "Tags"), lower-cased, so a reference's `drawn_with`, `material` and `motion_feel` match library tags directly.

## Drawn with (10)

From the reference library's `drawn_with` list.

| Tag | Means | Also called |
|---|---|---|
| plain ui | Ordinary interface elements: boxes, text, borders | DOM, components |
| dots | Round marks on a grid or scattered | dot grid, stipple, dotted |
| pixels | Square cells, hard-edged | pixel grid, blocks, mosaic |
| glyphs | Characters or small symbol marks laid out as a field | ASCII art, characters, symbols |
| particles | Many small moving bodies | sparks, specks, swarm |
| shader | Drawn per pixel on the GPU | GLSL, fragment shader |
| splats | Gaussian splats | 3DGS, point splats |
| 3d mesh | Lit 3D geometry | 3D model, GLTF |
| vector | Paths and shapes | SVG shapes, lines |
| image | Photos or bitmaps as the content | photo, texture, video |

## Material (8)

From the reference library's `material` list.

| Tag | Means | Also called |
|---|---|---|
| flat | Solid fills, no depth | minimal |
| glass | See-through, blurred or refracting surfaces | glassy, frosted, liquid glass, acrylic |
| matte | Soft, non-shiny surfaces with gentle shading | clay, soft, puffy, claymorphism |
| glow | Light coming off things | neon, bloom, emissive |
| metal | Shiny metal surfaces | steel, brushed metal |
| paper | Paper, print and stationery surfaces | print, card stock, risograph look |
| skeuomorphic | Modelled on real physical objects | tactile, real-object, hardware look |
| gradient | Smooth colour blends as the surface | mesh gradient, aurora, colour wash |

## Motion feel (6)

From the reference library's `motion_feel` list.

| Tag | Means | Also called |
|---|---|---|
| springy | Overshoots and settles | bouncy, elastic, jelly |
| smooth | Eases without overshoot | eased, fluid motion |
| snappy | Fast, crisp transitions | quick, instant |
| stepped | Moves in discrete steps | on twos, 12 fps, frame-by-frame, choppy on purpose |
| simulated | Driven by a simulation (physics, fluid, noise) | physics-driven, procedural |
| still | Doesn't move | static |

## Runs on (10)

A fixed list. Agents need it: heavy WebGL can hang the Claude app, and the parts of one piece have to run together.

| Tag | Means |
|---|---|
| css | CSS and DOM only |
| svg | SVG drawing or filters |
| canvas 2d | The 2D canvas API |
| webgl | WebGL 1 (or a library on it, such as OGL) |
| webgl2 | WebGL 2 |
| webgpu | WebGPU |
| three.js | three.js or React Three Fiber |
| gsap | Needs GSAP (we use Motion; GSAP pieces need it installed) |
| web audio | Makes or plays sound with the Web Audio API |
| remotion | Renders video frames with Remotion |

## What you'd see (65)

| Tag | Means | Also called |
|---|---|---|
| knob | A rotary control turned by drag | rotary, pot |
| fader | A sliding level control, hardware style | channel fader |
| slider | A value set by dragging along a track | range, scrubber |
| switch | An on/off control | toggle, rocker |
| wheel picker | A drum of options that rolls | drum picker, lens roller, iOS picker |
| dial | A round control with detents or a pointer | detent dial, rotary dial, compass |
| hold to confirm | A press that fills before it acts, or a slide to confirm | long press, slide to unlock |
| drag | Things you pick up and move | draggable, sortable, reorder |
| swipe deck | Cards swiped away one by one | tinder deck, card swipe |
| popover | A panel that grows out of its trigger | morphing popover, expanding modal, morph dialog |
| rolling digits | Digits that roll to a new value | odometer, number roll, slot digits, ticker number |
| split-flap | Flaps that flip to show characters | flap board, Solari board |
| seven-segment | Segment-style digits | segment display, digital clock |
| gauge | An arc or needle showing a value | speedometer, ring gauge |
| meter | A level bar that rises and falls | VU meter, level meter, progress bar |
| led | Lit indicator dots or an LED or LCD readout | LCD, indicator light, annunciator |
| waveform | Sound drawn as a line or bars | visualizer, spectrum, bars |
| loader | A loading animation | spinner, progress, thinking indicator |
| text scramble | Letters cycle through random characters before settling | decode, glitch text, shuffle text |
| text reveal | Text that blurs, slides or fades in by letter or word | split text, blur text, typewriter |
| dither | Tones made from patterns of on/off marks | Bayer, blue noise, 1-bit, ordered dither |
| halftone | Tones made from dots of varying size | Ben-Day, screentone, riso, CMYK dots |
| ascii | Tones or images made from text characters | ASCII art, code rain, character ramp |
| noise field | A drifting field driven by noise | fbm, simplex field, domain warp |
| contour | Lines of equal height | topography, isolines, terrain lines |
| flow field | Lines or marks following a vector field | streamlines, harmonograph |
| plotter | Lines that draw themselves, as from a pen plotter | self-drawing lines, line art, stroke draw |
| grain | Fine noise over the surface | film grain, noise texture |
| liquid | Flowing fluid, simulated or faked | fluid sim, ink, water, caustics |
| gooey | Blobs that merge and pull apart | metaball, goo, blob join |
| refraction | Light bent through a lens or glass | lens, magnifier, distortion lens |
| chrome | Liquid-metal reflections | liquid metal, mercury |
| iridescent | Rainbow sheen that shifts with angle | holographic, foil, oil slick, prism |
| blur | Blur used as an effect | depth blur, focus pull, motion blur |
| trail | Marks that follow the pointer and fade | cursor trail, image trail |
| magnetic | Things pulled toward or pushed from the pointer | attraction, repel, proximity hover |
| ripple | Rings spreading from a point | pulse ring, sonar, radar sweep, shockwave |
| confetti | A burst of small pieces | fireworks, burst, celebration |
| smoke | Smoke, fire or flame | flame, embers, fog |
| weather | Rain, snow or lightning | storm, snowfall |
| globe | A sphere of the earth | earth, planet |
| world map | A flat map of real places | dotted map, map tiles |
| arcs | Curves drawn between points | flight paths, connections |
| isometric | Drawn at an isometric angle | iso, 2.5D |
| tilt | Cards that tilt or flip in 3D | 3D flip, card tilt, parallax card |
| toast stack | Notifications stacked in depth | notification stack, depth stack, card pile |
| dynamic island | A pill that morphs between states | live activity, island |
| carousel | Items cycled through in a row or ring | gallery, 3D carousel, cover flow |
| marquee | A strip that scrolls on its own | ticker, scrolling text |
| scroll | Effects driven by scrolling | scroll-driven, parallax scroll, scrollytelling |
| morph | One shape or layout turning into another | shape morph, layout morph, shared element |
| dock | A row of icons that magnify or spring under the pointer | magnifying dock, app dock |
| sequencer | A grid of steps that play in time | step sequencer, step grid, piano roll |
| chart | Data drawn as bars, lines, areas or arcs with axes | graph, data viz, sparkline |
| glitch | Deliberate digital breakup: offset slices, colour splits, jitter | datamosh, RGB split, corruption |
| hud | Sci-fi heads-up display panels | telemetry, sci-fi UI, game HUD |
| crt | An old screen: scanlines, phosphor glow | scanlines, phosphor, retro monitor |
| retro desktop | An old operating system's look | Mac OS 9, System 7, Windows 95 |
| pixel art | Drawn in visible pixels on purpose | 8-bit, sprite |
| comic | Comic or manga drawing | manga, ink, speed lines |
| stationery | Paper objects | receipt, ticket, stamp, wax seal, polaroid |
| face | An animated face or avatar | avatar, agent face |
| icon | Small symbols, often animated | animated icons |
| ui sound | Sound on interaction | click sounds, synthesised sound, haptics |
| gravity | Bodies that fall, collide and stack | falling bodies, rigid bodies, matter.js |
