"use client"

import { CircleCheck } from "lucide-react"
import { useState } from "react"

import TimeMachineStack from "@/components/lab-vendor/smoothui/compare/time-machine-stack"

const CARDS = [
  { dot: "#e0495e", tint: "#2d1b1c", model: "Haiku 5.5", title: "Fix a failing test", pre: "", code: "checkout.spec.ts", post: " breaks on a rounding error. Paste the trace and get a one-line patch." },
  { dot: "#8b6cf0", tint: "#241c36", model: "Opus 5.5", title: "Review a pull request", pre: "", code: "#482", post: " touches auth and billing. A short summary first, then the risky lines to check." },
  { dot: "#4cc3e0", tint: "#1b2c33", model: "Sonnet 5.5", title: "Fix a memory leak", pre: "The ", code: "queue-worker", post: " grows 40 MB an hour. Find what holds on to job results and release it." },
  { dot: "#e0a43a", tint: "#33281a", model: "Haiku 5.5", title: "Write a migration", pre: "Add a nullable ", code: "archived_at", post: " column to projects, backfill it in batches and keep it reversible." },
  { dot: "#3bbc51", tint: "#1d2b1e", model: "Opus 5.5", title: "Profile a slow query", pre: "", code: "", post: "The dashboard takes 4s to load. Find the query behind it and suggest the right index." },
  { dot: "#6670e8", tint: "#1e2036", model: "Sonnet 5.5", title: "Add rate limiting", pre: "Cap the public API at 60 requests a minute per key, with ", code: "X-RateLimit", post: " headers." },
]

const SHEET_BG = ["#1a191c", "#141316", "#131215"]

export function SmoothToast() {
  const [index, setIndex] = useState(0)

  const items = CARDS.map((c, i) => {
    const rel = Math.max(i - index, 0)
    const bg = SHEET_BG[Math.min(rel, 2)]
    return {
      id: String(i),
      content: (
        <div
          className="relative h-[248px] w-full font-[family-name:'Geist_Variable'] transition-colors duration-250"
          style={{ backgroundColor: bg }}
        >
          <div className={rel === 0 ? "opacity-100" : "opacity-0"}>
            <div className="absolute top-5 left-5 flex size-[38px] items-center justify-center rounded-[9px] border" style={{ backgroundColor: c.tint, borderColor: `${c.dot}40` }}>
              <span className="size-2 rounded-full" style={{ backgroundColor: c.dot }} />
            </div>
            <span className="absolute top-[30px] right-5 text-xs text-[#515054]">{c.model}</span>
            <h3 className="absolute top-[72px] left-5 text-[14px] font-medium text-[#ececf0]">{c.title}</h3>
            <p className="absolute top-[103px] right-5 left-5 text-[13px] leading-5 text-[#858488]">
              {c.pre}
              {c.code && (
                <code className="rounded-[4px] border border-[#2b2a2d] bg-[#212023] px-1 py-px font-[family-name:'Geist_Mono_Variable'] text-[12px] text-[#cdcdcf]">{c.code}</code>
              )}
              {c.post}
            </p>
            {rel === 0 && i === index && <><button
              type="button"
              onClick={() => setIndex((n) => Math.min(n + 1, CARDS.length - 1))}
              className="absolute bottom-5 left-5 h-[33px] w-14 cursor-pointer rounded-full bg-[#201f22] text-[13px] font-medium text-[#8a8a8e] transition-colors hover:bg-[#272629] hover:text-white"
            >
              Skip
            </button>
            <button
              type="button"
              className="absolute right-5 bottom-5 flex h-[33px] w-[85px] cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#ebeaed] text-[13px] font-medium text-[#111]"
            >
              <CircleCheck className="size-4" />
              Done
            </button></>}
          </div>
        </div>
      ),
    }
  })

  return (
    <TimeMachineStack
      className="absolute top-[126.8px] left-[179.5px] !w-[361px] h-[273.2px]"
      items={items}
      index={index}
      onIndexChange={setIndex}
      offsetY={12.6}
      depth={0}
      scaleStep={0.06}
      visibleCount={3}
      perspective={1400}
    />
  )
}
