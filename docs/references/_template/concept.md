---
concept: <Concept name>
post: <author>-<id>   # the post's folder name here (local-<short-name> for a file); Notion's Post holds the link
author: "@<author>"
what_it_is: <one plain-English line>
kind: Interface
drawn_with: []
material: []
motion_feel: []
looks: []        # 1-4 words from docs/libraries/TAGS.md, "What you'd see"
record: light    # light (documented: the fields above only) or full (analysed for making)
libraries: []
status: Analysing
made: []
added: YYYY-MM-DD
notion:          # the Notion row's link, filled in once the row exists
thread:      # the piece thread's session ID, filled in by that thread when it writes or takes this file
slot:        # its dev-server slot, e.g. piece-slot-1, filled in by that thread when building starts (none until then)
task:        # replicate, remix or document: the user's choice
---

# <Concept name>

> <What it is, in one line.>

**What it's like to watch:** <one or two sentences on the experience, the way you'd describe it to someone.>

**Frames:** `reference/x-<author>-<id>/<states or media folder>/` (local only)

**Scale:** <the clip's size and its scale, for example "1200×920 at 2×, so 600×460 at 1×". If the clip is zoomed in on the piece, choose a practical working size instead and state the factor, for example "video px × 0.2, so the toggle is 236×122". Every size below is given at that scale, as CSS pixels.>

## What makes it good

<The single idea it hinges on. If you took this away, it would stop being this piece.>

## What happens

Its states and the moves between them, in order.

| # | State or move | What you see | Time | How known |
|---|---|---|---|---|
| 1 | <state> | <what's on screen> | <how long it holds> | measured, estimated or invented |
| 2 | → <move> | <what changes> | <duration, curve if known> | measured, estimated or invented |

**Always moving or following the pointer.** Motion that isn't a step from one state to the next: loops, idle movement, things that track the pointer or react to where it is.

| What moves | How it moves | Speed, period or range | How known |
|---|---|---|---|
| <what> | <continuously, on hover, following the pointer> | <values> | measured, estimated or invented |

**Not shown in the clip.** Behaviour a real, clickable piece needs that the clip never shows: what an untried button does, what happens after the last item, keyboard use, the empty or idle state. Each one is marked invented, so you can see exactly what was made up.

| Situation | What we'll make it do | Why that choice |
|---|---|---|
| <situation> | <behaviour> | <what in the clip suggests it> |

## Properties

Every property is marked **S** (structure: a remix keeps it) or **F** (feel: a remix changes it). The feel comes first, in plain words, then the exact values.

### Content
The exact text, numbers and names on screen, so a replica copies them word for word. Brand names, logos and wordmarks are listed with the stand-in that replaces them (same length, weight and shape).

| Where | Exact content | Stand-in (brands only) |
|---|---|---|
| <element> | <text, number or name as shown> | <stand-in, or blank> |

### Source assets
What the picture is made from beyond code: shapes and outlines, images, meshes, scans, fonts, and the mappings that turn them into marks (for example, brightness to dot size).

| Asset | What it is | How it maps to what you see | How known |
|---|---|---|---|
| <asset> | <outline, image, mesh, font> | <the mapping> | measured, estimated or invented |

### Behaviour
What it does: input, states, what each action causes.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| | | | | |

### Layout
Where things sit: arrangement, sizes, spacing, how it's framed on the stage. Give arcs, sweeps and rotations in degrees (for example "a 108° arc with 10° fades"), not as fractions.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| | | | | |

### Motion
How it moves: timing, curves, springs, stagger, what leads and what follows.
- **Springs per moving part.** Give spring settings (duration and bounce, or stiffness and damping) for each part separately, for example the leading and trailing edges of a knob.
- **Both axes.** For any stretch or squash, measure both width and height.
- **What drives what.** Say whether one value drives everything (for example the knob's position, so a drag scrubs the theme and icon too) or the parts animate separately.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| | | | | |

### Material
What it's made of: surface, light, colour, type.
- **Gradients as stops.** Give each gradient as colour stops with positions, not one sample. Where a value varies across a surface (for example dim cells at 16–40%, fading towards the top right), give the range and its direction.
- **Depth.** For every surface, say whether it's raised, flat or recessed, and what shows it (shadow, inner edge, highlight).

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| | | | | |

### Drawn with
Dots, pixels, glyphs, particles, shaders, splats, meshes: what the picture is built from and how those marks behave.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| | | | | |

**How the marks move.** For particles, cells or any marks that move on their own: each phase, in order.

| Phase | What the marks do | Values (speed, drag, stagger, spring, jitter, timing) | How known |
|---|---|---|---|
| <burst, release, travel, settle, colour hand-off> | <behaviour> | <values> | measured, estimated or invented |

### Sound
Claude can't listen to audio. Write "no audio track" or "has an audio track", and describe only what can be seen to go with it (for example, events that look timed to a sound). Fill in the sound properly only if you describe it.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| | | | | |

## How it's built

The recipe: what we should use to make it, not a guess at what the author used. Matched mainly by looking at the piece against the library catalogue (`docs/libraries/`), with the post's text as supporting evidence. "Custom technique" is a valid answer: describe it well enough to build from.

| Part | Library or technique | Shortlist | Compare? | How sure | What gave it away |
|---|---|---|---|---|---|
| <which part of the piece> | <library name from the catalogue, or "custom: <technique>"> | <2–3 candidates from the "by need" table, plus "write it ourselves"> | <yes, or why not: plain motion, already confirmed on a reference like this, one candidate> | confirmed, strong (won comparison), strong or guess | <the visual signature that matched, or what the post says> |
| Semantics and focus | <the real control underneath: role, keyboard, focus (for example an invisible shadcn Switch)> | | | | |
| Where state lives | <for example local state, or nuqs in the URL> | | | | |

**Sent to the Libraries thread:** <date and what was asked (libraries to learn, parts to compare), or "nothing needed">

**Comparisons:** <per compared part: the moment and time allowed (fixed before building), the candidates, the measured property, the reviewer's pick, and what each loser couldn't do. The side-by-side's local path. Or "none">

## What a remix keeps and changes

At a glance, from the marks above.

- **Keeps (structure):** <the S properties, in a line or two>
- **Changes (feel):** <the F properties, in a line or two>

## What we made from it

*(Handover and Verdict log are filled once building starts; the rest is empty until something is made.)*

### Handover
<!-- The piece thread's state, what's still different and the exact next step; written when building starts, updated every round. -->

### Verdict log
<!-- Every gate's verdict and every user verdict, dated, newest last. -->

### <YYYY-MM-DD>: <replica or remix>, <link to the artifact>
- **Matched:** <what came out as it should>
- **Fell short:** <what didn't, and how far off>
- **Fixed by:** <what closed the gap, or "still open">
- **Learned about libraries:** <what went into which catalogue entry>
