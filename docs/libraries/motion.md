---
name: Motion
use_it_for: "All DOM and SVG motion: springs, layout, drag"
category: [Interface motion]
tags: [plain ui, vector, springy, smooth, morph, drag, scroll, blur, rolling digits, toast stack, css, svg]
tried: yes
made_with: ["[Particle Toggle](https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR)", "[Task Toast Stack](https://claude.ai/artifact/PSsdj6epS8p8APQfmsBLaY)", "[Sonar](https://claude.ai/artifact/7nZQbg1bsq2fbretB7ec5m)", "[Deployment Deck](https://claude.ai/artifact/JdGfec9yEbNMBW3ZnCmcUy)"]
link: "https://motion.dev"
price: Free
---

# Motion

## What it is

The React animation library by Matt Perry (formerly Framer Motion). Import from `motion/react`. The Motion MCP and skill are connected. Paid extras are in [Motion+](motion-plus.md).

Source: https://github.com/motiondivision/motion · MIT

## How to recognise it

- **On screen** (seen): spring motion on DOM and SVG: elements that overshoot slightly and settle, layout changes that glide (a pill resizing to fit its label), cross-fades with a blur, and exits that finish before the element is removed.
- **Gives it away** (seen): soft, physical springs rather than CSS ease curves; shared-element moves (`layoutId`) where a highlight slides from one item to another; numbers and icons swapping with a short blur.
- **Our frames** (seen): nearly every piece. Width morph to fit content in Collapsing Sidebar, Email Invite and Pill Nav; blur text swap in Segmented Nav; a spinner drawing into a check (`pathLength`) and a slot roll of digits in Reveal to Copy; lead and trail stretch in Jelly Control and Particle Toggle.

## What it can do, and what it can't

- (seen) Springs, layout animation, drag with inertia, gestures, `pathLength`, scroll.
- (seen) Can't: shaders or canvas fields. A true rotational motion blur needs HTML-in-canvas.
- (seen) Pitfalls we've hit are in the project memory: null refs on mount, per-frame `animate` restarts.
- (seen) **Path morphs:** `animate={{ d }}` only tweens paths with matching commands. Otherwise `mixComplex` either jumps (fewer numbers at the start) or mixes the numbers by position, which warps the shape and can make arcs invalid. Seen 2 December 2026; use [flubber](flubber.md) for unrelated shapes.
- (seen) **Two `animate()` calls on one MotionValue:** the second cancels the first, even when it has a `delay`. In the task-toast stack a delayed fade-out cancelled the fade-in, so the ring never showed. Use one keyframed `animate()` with `times` instead (Making, 2 December 2026).
- (seen) **Filter keyframes:** list the same functions in the same order in every keyframe (`brightness() blur()` throughout), or they don't blend.
- (seen) **Inertia snap:** `animate(value, value.get(), { type: "inertia", velocity, modifyTarget })` left a slow release unsnapped (272° with a 5° snap) in the compass dial. Projecting the throw (`value + velocity × 0.35`), snapping it and springing there with `velocity` was dependable. See `app/lab/motion-extras/_components/compass-readout.tsx`.

## What we tried

### 2026-10-11: Every replica under components/

- **Version:** 14.x.
- **Install:** `npm i motion`.
- **Path:** `components/`: Pill Nav, Segmented Nav, Jelly Control, Action Split, Reveal to Copy, Value Slider, Halogen Timer, Vibe Select and the rest.
- **What we saw:** looks these pieces already do with Motion alone:
  - **Width morph to fit content:** Collapsing Sidebar, Email Invite, Pill Nav.
  - **Blur text swap:** Segmented Nav, Collapsing Sidebar.
  - **Spinner that draws into a check** (`pathLength`): Reveal to Copy's icon swap.
  - **Rolling digits (slot roll):** Reveal to Copy.
  - **Lead and trail stretch:** Jelly Control, Particle Toggle.
  - **Goo join** (with an SVG filter): Action Split.
- **What bit us:** null refs on mount and per-frame `animate` restarts (in the project memory); filter keyframes that didn't blend until the functions matched.

### 2026-12-02: Task-toast stack and path morphs

- **Path:** the task-toast stack (Making, `components/task-toast-stack/`): each card springs to its place (smaller, higher, blurrier, dimmer), `AnimatePresence` plays the exits, and one value drives the soap-film ring.
- **What bit us:** a delayed fade-out `animate()` cancelled the fade-in on the same MotionValue, so the ring never showed; one keyframed `animate()` with `times` fixed it. Path morphs between unrelated shapes jumped or warped; [flubber](flubber.md) handles those.

### 2026-12-02: Compass dial in the lab

- **Route:** the heading dial in `/lab/motion-extras` (`app/lab/motion-extras/_components/compass-readout.tsx`): drag to rotate with inertia and snap, using a pointer angle and a spring to a projected, snapped target.
- **What bit us:** the built-in inertia `modifyTarget` left a slow release unsnapped (272° with a 5° snap).
