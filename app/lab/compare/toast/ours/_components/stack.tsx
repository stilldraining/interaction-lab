"use client";

import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

type Card = { dot: string; tint: string; model: string; title: string; body: ReactNode };

const code = (t: string) => (
  <span className="rounded-[4px] border border-[#2b2a2d] bg-[#212023] px-[5px] py-[1px] font-[family-name:'Geist_Mono_Variable'] text-[11px] text-[#cdcdcf]">
    {t}
  </span>
);

const CARDS: Card[] = [
  { dot: "#e0495e", tint: "#2d1b1c", model: "Haiku 5.5", title: "Fix a failing test", body: <>{code("checkout.spec.ts")} breaks on a rounding error. Paste the trace and get a one-line patch.</> },
  { dot: "#9b6df0", tint: "#231c33", model: "Opus 5.5", title: "Review a pull request", body: <>{code("#482")} touches auth and billing. A short summary first, then the risky lines to check.</> },
  { dot: "#4cc3e0", tint: "#18282d", model: "Sonnet 5.5", title: "Update dependencies", body: <>12 packages have patch releases. Bump them, run {code("pnpm test")} and flag anything that breaks.</> },
  { dot: "#e0a43a", tint: "#2d2515", model: "Haiku 5.5", title: "Write a migration", body: <>Add a nullable {code("archived_at")} column to {code("projects")}, backfill it in batches and keep it reversible.</> },
  { dot: "#3bbc51", tint: "#1b2b1e", model: "Opus 5.5", title: "Profile a slow query", body: <>The dashboard takes 4s to load. Find the query behind it and suggest the right index.</> },
  { dot: "#6670e8", tint: "#1e2033", model: "Sonnet 5.5", title: "Add rate limiting", body: <>Cap the public API at 60 requests a minute per key, with {code("X-RateLimit")} headers that show what is left.</> },
  { dot: "#e0495e", tint: "#2d1b1c", model: "Haiku 5.5", title: "Clean up feature flags", body: <>Nine flags have been on for every user since March. Remove them and the dead branches.</> },
  { dot: "#9b6df0", tint: "#231c33", model: "Opus 5.5", title: "Document the webhooks", body: <>Write a page for each event with its payload, retries and how to verify the signature.</> },
  { dot: "#4cc3e0", tint: "#18282d", model: "Sonnet 5.5", title: "Fix a memory leak", body: <>The {code("queue-worker")} grows 40 MB an hour. Find what holds on to job results and release it.</> },
];

// Resting pose per depth: 0 front, 1 and 2 blank sheets behind, 3 hidden.
const POSE = [
  { y: 0, scale: 1, rotate: 0, brightness: 1 },
  { y: -12.6, scale: 0.94, rotate: 1.4, brightness: 0.95 },
  { y: -26, scale: 0.88, rotate: -1.8, brightness: 0.9 },
  { y: -26, scale: 0.88, rotate: 0, brightness: 0.8 },
];

export function Stack() {
  const [index, setIndex] = useState(0);
  const visible = [index - 1, index, index + 1, index + 2].filter((i) => i >= 0);

  return (
    <div className="absolute left-1/2 top-1/2 h-[249px] w-[362px] -translate-x-1/2 -translate-y-1/2 font-[family-name:'Geist_Variable']">
      {visible.map((i) => {
        const depth = i - index;
        const leaving = depth < 0;
        const card = CARDS[i % CARDS.length];
        const pose = POSE[Math.min(Math.max(depth, 0), 3)];
        const front = depth === 0;
        return (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-[17px] bg-[#161518] shadow-[0_24px_30px_-18px_#09080b,inset_0_1px_0_#1f1e21]"
            style={{ zIndex: leaving ? 10 : 5 - depth, transformOrigin: "50% 0%", pointerEvents: front ? "auto" : "none" }}
            initial={false}
            animate={
              leaving
                ? { y: 82, scale: 0.99, rotate: -1.5, opacity: 0, filter: "brightness(1) blur(9px)" }
                : { y: pose.y, scale: pose.scale, rotate: pose.rotate, opacity: 1, filter: `brightness(${pose.brightness}) blur(${depth > 1 ? 1.5 : 0}px)` }
            }
            transition={
              leaving
                ? { duration: 0.4, ease: [0.6, 0, 0.95, 0.6], opacity: { delay: 0.16, duration: 0.24, ease: "linear" } }
                : { duration: 0.25, ease: [0.25, 0.8, 0.3, 1] }
            }
          >
            <motion.div
              className="flex h-full flex-col p-5"
              initial={false}
              animate={{ opacity: front || leaving ? 1 : 0 }}
              transition={{ duration: front ? 0.2 : 0.1 }}
            >
              <div className="flex items-center justify-between">
                <div
                  className="grid size-[38px] place-items-center rounded-[9px] border"
                  style={{ background: card.tint, borderColor: `${card.dot}33` }}
                >
                  <span className="size-2 rounded-full" style={{ background: card.dot }} />
                </div>
                <span className="text-[12px] text-[#515054]">{card.model}</span>
              </div>
              <h3 className="mt-[22px] text-[14px] font-medium text-[#f4f4f4]">{card.title}</h3>
              <p className="mt-[7px] text-[13px] leading-[20px] text-[#858488]">{card.body}</p>
              <div className="mt-auto flex items-center justify-between">
                <Button
                  type="button"
                  tabIndex={front ? 0 : -1}
                  onClick={() => front && setIndex((n) => n + 1)}
                  className="h-[33px] w-[56px] rounded-full border border-[#1a191c] bg-[#201f22] px-0 text-[13px] font-medium text-[#858487] shadow-none transition-colors hover:bg-[#272629] hover:text-[#e0e0e0]"
                >
                  Skip
                </Button>
                <span className="inline-flex h-[33px] w-[85px] items-center justify-center gap-[6px] rounded-full bg-[#ebeaed] text-[13px] font-medium text-[#111]">
                  <CircleCheck className="size-4" />
                  Done
                </span>
              </div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
