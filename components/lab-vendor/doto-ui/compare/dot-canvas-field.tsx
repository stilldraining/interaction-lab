"use client";

/*
 * Doto UI `dot-canvas` (registry item), forked minimally for the terrain comparison.
 * Kept from the original: the Dot {x,y,cur} list, the single canvas render loop, per-dot
 * alpha + radius + colour, filled arcs, a travelling sweep band that lifts alpha/radius.
 * Changed (stock cannot take any of this as input): size/pitch/dots are props, no UI chrome, no sfx,
 * and each dot carries its own base radius/colour and a sweep that reads `sweep(x,y,t)`.
 */
import { useEffect, useRef } from "react";

export interface FieldDot { x: number; y: number; r: number; col: string; alpha: number; id: number }

export default function DotCanvasField({
  width, height, dots, bg, frame,
}: {
  width: number; height: number; dots: FieldDot[]; bg: string;
  /** per-frame override for a dot: returns [colour, radius] or null to keep base */
  frame: (t: number, dot: FieldDot) => [string, number] | null;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    cv.width = width; cv.height = height;
    const t0 = performance.now();
    let raf = 0;
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const t = (performance.now() - t0) / 1000;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
      for (const p of dots) {
        let col = p.col, r = p.r;
        const o = frame(t, p);
        if (o) { col = o[0]; r = o[1]; }
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill();
      }
      ctx.globalAlpha = 1;
      void now;
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [width, height, dots, bg, frame]);
  return <canvas ref={ref} style={{ width, height, display: "block" }} />;
}
