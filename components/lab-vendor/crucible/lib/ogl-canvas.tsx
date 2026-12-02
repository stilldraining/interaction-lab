"use client";
/* eslint-disable react-hooks/refs, react-hooks/set-state-in-effect -- installed from Crucible UI's registry as-is; see docs/libraries. */

import * as React from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";

import { cn } from "@/lib/utils";
import { clampDpr, useDprCap } from "@/components/lab-vendor/crucible/hooks/use-dpr-cap";
import { useReducedMotion } from "@/components/lab-vendor/crucible/hooks/use-reduced-motion";
import { useVisibilityPause } from "@/components/lab-vendor/crucible/hooks/use-visibility-pause";

/** A single OGL uniform. Mirrors OGL's `{ value }` convention. */
export interface Uniform<T = unknown> {
  value: T;
}

/** Caller-supplied uniform map, merged over the auto-managed uniforms. */
export type UniformMap = Record<string, Uniform>;

export interface OglCanvasProps extends React.ComponentPropsWithoutRef<"div"> {
  /**
   * GLSL ES 1.00 fragment shader source. Must declare `precision` and write
   * `gl_FragColor`. Receives the auto-managed uniforms plus anything in
   * `uniforms`, and the `vUv` varying (0–1 across the canvas).
   */
  fragment: string;
  /**
   * Optional vertex shader override. Defaults to a fullscreen-triangle
   * pass-through that forwards `uv` as `vUv`. Rarely needed.
   */
  vertex?: string;
  /**
   * Caller uniforms merged over the built-ins. Values are read on every commit,
   * so passing a fresh object with updated `.value`s live-updates the shader.
   * Reserved names `uTime`, `uResolution`, `uPointer`, `uPointerActive` are managed for you.
   */
  uniforms?: UniformMap;
  /**
   * devicePixelRatio ceiling. The effective DPR is
   * `min(window.devicePixelRatio, dpr)`. Default 2.
   */
  dpr?: number;
  /** Freeze the RAF loop, holding the last rendered frame. */
  paused?: boolean;
  /**
   * Fired once the GL context is live and the FIRST frame has been rendered —
   * use it to fade the canvas in from a placeholder so the shader never pops in
   * suddenly after its chunk loads and initializes.
   */
  onReady?: () => void;
  /**
   * `uTime` (seconds) used for the single static frame rendered when the user
   * prefers reduced motion. Pick a value that looks good frozen. Default 4.
   */
  reducedMotionTime?: number;
  /**
   * Idle autoplay. When truthy, a ghost pointer takes over after ~1.5s with no
   * real pointer, drifting on a slow seeded Lissajous path so pointer-reactive
   * shaders never look dead in thumbnails and heroes; the real pointer takes
   * over instantly. `true` = presence 0.75 (fed to `uPointerActive`), or pass a
   * 0–1 number. Off by default so existing consumers are unchanged.
   */
  ghost?: boolean | number;
}

/** Ghost takes over this long after the last real pointer movement. */
const GHOST_DELAY_MS = 1500;

const DEFAULT_VERTEX = /* glsl */ `
precision highp float;
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

interface Internals {
  renderer: Renderer;
  mesh: Mesh;
  program: Program;
  uTime: Uniform<number>;
  uResolution: Uniform<[number, number]>;
  uPointer: Uniform<[number, number]>;
  /** Eased 0–1 presence of a real pointer over the canvas (0 once it leaves). */
  uPointerActive: Uniform<number>;
  /** Un-smoothed target the pointer lerps toward. */
  pointerTarget: [number, number];
  /** Un-smoothed target for `uPointerActive`. */
  pointerActiveTarget: number;
  loseContext: (() => void) | null;
}

/**
 * OGL's Program.setShaders early-returns on a failed link WITHOUT creating
 * `uniformLocations` — rendering such a program throws deep inside OGL. Treat
 * "unlinked" as "skip the frame": the GLSL warning is already in the console.
 */
function programLinked(program: Program): boolean {
  return (program as unknown as { uniformLocations?: unknown }).uniformLocations !== undefined;
}

/** Write caller uniform values into the live program, creating missing keys. */
function syncUniforms(program: Program, uniforms: UniformMap | undefined) {
  if (!uniforms) return;
  for (const key in uniforms) {
    const incoming = uniforms[key];
    const existing = program.uniforms[key];
    if (existing) existing.value = incoming.value;
    else program.uniforms[key] = { value: incoming.value };
  }
}

/**
 * ogl-canvas — a reusable client harness for fullscreen fragment-shader
 * backgrounds. Runs a single fullscreen triangle through your shader, manages
 * `uTime` / `uResolution` / `uPointer` / `uPointerActive` (eased 0–1 pointer presence) uniforms, clamps DPR, pauses offscreen
 * and on hidden tabs, and freezes at one frame under prefers-reduced-motion.
 * Full WebGL teardown on unmount.
 *
 * Build a background on top of it: supply a `fragment` and any `uniforms`.
 */
export function OglCanvas({
  fragment,
  vertex = DEFAULT_VERTEX,
  uniforms,
  dpr = 2,
  paused = false,
  reducedMotionTime = 4,
  ghost = false,
  onReady,
  className,
  ...rest
}: OglCanvasProps) {
  const internalsRef = React.useRef<Internals | null>(null);
  const [ready, setReady] = React.useState(false);
  // Latest onReady, called from the setup effect without re-triggering GL init.
  const onReadyRef = React.useRef(onReady);
  onReadyRef.current = onReady;
  // GL init can fail outright (context cap reached, blocked WebGL) and a live
  // context can be evicted later — both degrade to a static ember wash rather
  // than a crash or a black hole.
  const [failed, setFailed] = React.useState(false);

  const reducedMotion = useReducedMotion();
  const ghostStrength = ghost === true ? 0.75 : typeof ghost === "number" ? Math.max(0, Math.min(1, ghost)) : 0;
  const ghostRef = React.useRef(ghostStrength);
  ghostRef.current = ghostStrength;
  // performance.now() of the last real pointer activity; -Infinity = never.
  const lastRealPointerRef = React.useRef(-Infinity);
  // A real pointer resting over the canvas (even motionless) keeps the ghost away.
  const hoveringRef = React.useRef(false);
  // Latest caller uniforms, read inside the setup effect without re-triggering it.
  const uniformsRef = React.useRef(uniforms);
  uniformsRef.current = uniforms;

  // useVisibilityPause restarts its clock at 0 whenever its `paused` option
  // flips. Fold the time already shown into a base offset on every flip so
  // un-pausing resumes the shader where it froze instead of snapping to t=0.
  const loopPaused = paused || reducedMotion;
  const timeBaseRef = React.useRef(0);
  const lastElapsedRef = React.useRef(0);
  const prevLoopPausedRef = React.useRef(loopPaused);
  if (prevLoopPausedRef.current !== loopPaused) {
    prevLoopPausedRef.current = loopPaused;
    timeBaseRef.current += lastElapsedRef.current;
    lastElapsedRef.current = 0;
  }

  const tick = React.useCallback((elapsed: number) => {
    const it = internalsRef.current;
    if (!it || !programLinked(it.program)) return;
    lastElapsedRef.current = elapsed;
    const p = it.uPointer.value;
    const t = it.pointerTarget;
    const g = ghostRef.current;
    if (g > 0 && !hoveringRef.current && performance.now() - lastRealPointerRef.current > GHOST_DELAY_MS) {
      // Slow, non-repeating-looking drift that stays clear of the edges.
      const gt = timeBaseRef.current + elapsed;
      t[0] = 0.5 + 0.32 * Math.sin(gt * 0.23) * Math.cos(gt * 0.071);
      t[1] = 0.5 + 0.26 * Math.sin(gt * 0.17 + 1.3);
      it.pointerActiveTarget = g;
    }
    // Organic easing toward the real pointer.
    p[0] += (t[0] - p[0]) * 0.06;
    p[1] += (t[1] - p[1]) * 0.06;
    it.uPointerActive.value += (it.pointerActiveTarget - it.uPointerActive.value) * 0.06;
    it.uTime.value = timeBaseRef.current + elapsed;
    it.renderer.render({ scene: it.mesh });
  }, []);

  // The container is both the RAF gate (IntersectionObserver, via the hook) and
  // the ResizeObserver target. The loop is suppressed while paused or reduced.
  const containerRef = useVisibilityPause<HTMLDivElement>(tick, {
    paused: loopPaused,
  });

  // Host-imposed DPR ceiling (galleries of thumbnails cap fill rate).
  const dprCap = useDprCap();

  // Setup / teardown. Rebuilds only when the shader program or DPR changes.
  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // The canvas is created per mount, never reused: once WEBGL_lose_context
    // has killed a canvas's context (our teardown), that canvas can only ever
    // return the same dead context again — under StrictMode's double-mount a
    // reused JSX canvas would come back permanently black and OGL would crash
    // rendering an unlinked program.
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.className = "absolute inset-0 block h-full w-full";
    container.appendChild(canvas);

    const effectiveDpr = clampDpr(dprCap, dpr);

    let renderer: Renderer;
    let gl: Renderer["gl"];
    try {
      renderer = new Renderer({
        canvas,
        dpr: effectiveDpr,
        alpha: true,
        antialias: false, // fullscreen fragment pass — MSAA buys nothing
        premultipliedAlpha: false,
      });
      gl = renderer.gl;
      gl.clearColor(0, 0, 0, 0);
    } catch (err) {
      console.warn("[crucible] WebGL unavailable — rendering static fallback.", err);
      canvas.remove();
      setFailed(true);
      return;
    }

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFailed(true);
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    const uTime: Uniform<number> = { value: 0 };
    const uResolution: Uniform<[number, number]> = {
      value: [gl.drawingBufferWidth || 1, gl.drawingBufferHeight || 1],
    };
    const uPointer: Uniform<[number, number]> = { value: [0.5, 0.5] };
    // Shaders that react to the pointer should scale that reaction by this, so
    // the effect releases when the pointer leaves instead of parking at center.
    const uPointerActive: Uniform<number> = { value: 0 };

    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime,
        uResolution,
        uPointer,
        uPointerActive,
        ...(uniformsRef.current ?? {}),
      },
    });

    const geometry = new Triangle(gl);
    const mesh = new Mesh(gl, { geometry, program });

    const loseExt = gl.getExtension("WEBGL_lose_context");

    const internals: Internals = {
      renderer,
      mesh,
      program,
      uTime,
      uResolution,
      uPointer,
      uPointerActive,
      pointerTarget: [0.5, 0.5],
      pointerActiveTarget: 0,
      loseContext: loseExt ? () => loseExt.loseContext() : null,
    };
    internalsRef.current = internals;

    const renderStatic = () => {
      if (!programLinked(program)) return;
      uTime.value = reducedMotion ? reducedMotionTime : uTime.value;
      renderer.render({ scene: mesh });
    };

    // setSize reallocates the drawing buffer — skip no-op calls (the observer's
    // initial callback repeats the size the synchronous mount call just set).
    let sizedW = -1;
    let sizedH = -1;
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = container;
      if (w === sizedW && h === sizedH) return;
      sizedW = w;
      sizedH = h;
      renderer.setSize(Math.max(w, 1), Math.max(h, 1));
      uResolution.value[0] = gl.drawingBufferWidth;
      uResolution.value[1] = gl.drawingBufferHeight;
      // Keep the frame correct even while the loop is idle (paused/reduced).
      if (programLinked(program)) renderer.render({ scene: mesh });
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();
    renderStatic();

    const onPointerMove = (e: PointerEvent) => {
      const r = container.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      internals.pointerTarget[0] = (e.clientX - r.left) / r.width;
      // Flip Y so "up" on screen is 1.
      internals.pointerTarget[1] = 1 - (e.clientY - r.top) / r.height;
      internals.pointerActiveTarget = 1;
      lastRealPointerRef.current = performance.now();
      hoveringRef.current = true;
    };
    const onPointerLeave = () => {
      internals.pointerActiveTarget = 0;
      hoveringRef.current = false;
      // Let the ghost resume after the usual delay rather than snapping in.
      lastRealPointerRef.current = performance.now();
      internals.pointerTarget[0] = 0.5;
      internals.pointerTarget[1] = 0.5;
    };
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    setReady(true);
    // The first frame is on screen — let the caller fade the canvas in.
    onReadyRef.current?.();

    return () => {
      setReady(false);
      internalsRef.current = null;
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      internals.loseContext?.();
      canvas.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fragment, vertex, dpr, dprCap]);

  // Live-sync caller uniforms every commit; re-render if the loop is idle so
  // static frames reflect prop changes (paused, reduced motion).
  React.useEffect(() => {
    const it = internalsRef.current;
    if (!it || !programLinked(it.program)) return;
    syncUniforms(it.program, uniforms);
    if (paused || reducedMotion) {
      if (reducedMotion) it.uTime.value = reducedMotionTime;
      it.renderer.render({ scene: it.mesh });
    }
  });

  // Render the frozen frame whenever the static conditions change.
  React.useEffect(() => {
    const it = internalsRef.current;
    if (!it || !ready || !programLinked(it.program)) return;
    if (paused || reducedMotion) {
      if (reducedMotion) {
        it.uTime.value = reducedMotionTime;
        it.uPointer.value[0] = 0.5;
        it.uPointer.value[1] = 0.5;
      }
      it.renderer.render({ scene: it.mesh });
    }
  }, [paused, reducedMotion, reducedMotionTime, ready]);

  return (
    <div
      ref={containerRef}
      className={cn("relative block h-full w-full overflow-hidden", className)}
      {...rest}
    >
      {failed && (
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 50% 100%, rgba(255,107,53,0.16), rgba(193,18,31,0.08) 45%, transparent 75%)",
          }}
        />
      )}
    </div>
  );
}
