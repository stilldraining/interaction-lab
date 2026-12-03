"use client";

import * as React from "react";
import { Stipple } from "@/components/lab-vendor/crucible/stipple";

const BASE: [string, string] = ["#022512", "#83dc90"];
const FLASH: [string, string] = ["#022512", "#dff0e0"];
const START = 0.72;
const LEN = 0.8;

export default function Page() {
  const maskRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const t0 = performance.now();
    let raf = 0;
    const loop = () => {
      const t = (performance.now() - t0) / 1000;
      const u = (t - START) / LEN;
      const el = maskRef.current;
      if (el) {
        if (u < 0 || u > 1) {
          el.style.opacity = "0";
        } else {
          const s = Math.sin(Math.PI * u);
          const cx = 120 + 640 * u;
          const cy = 560 + 380 * u;
          const r = 40 + 330 * Math.pow(s, 0.9);
          const m = `radial-gradient(ellipse ${r * 0.8}px ${r * 1.1}px at ${cx}px ${cy}px, #000 70%, transparent 100%)`;
          el.style.opacity = "1";
          el.style.maskImage = m;
          el.style.webkitMaskImage = m;
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="fixed left-0 top-0 isolate h-[1350px] w-[1080px] overflow-hidden bg-[#022512]">
      <Stipple colors={BASE} pixelSize={14} levels={4} speed={0.3} intensity={4} idle={false} />
      <div ref={maskRef} className="absolute inset-0 -z-0 opacity-0">
        <div className="absolute inset-0 isolate">
          <Stipple colors={FLASH} pixelSize={14} levels={2} speed={0.3} intensity={4} idle={false} className="-z-0" />
        </div>
      </div>
    </div>
  );
}
