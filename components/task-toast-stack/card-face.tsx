import type { ReactNode } from "react"

import { tones, type TaskCard } from "@/components/task-toast-stack/cards"
import { cn } from "@/lib/utils"

import "./toast-fonts.css"

// The body text, with `code` spans as small mono chips.
function Body({ text }: { text: string }) {
  return (
    <p className="mt-[6px] text-[14.25px] leading-[21px] text-toast-body">
      {text.split("`").map((part, i) =>
        i % 2 ? (
          <code
            key={i}
            className="rounded-[4px] border border-toast-chip-line bg-toast-chip px-[4px] py-px leading-none font-['Toast_Mono',ui-monospace,monospace] text-[13px] font-normal text-toast-chip-ink"
          >
            {part}
          </code>
        ) : (
          part
        )
      )}
    </p>
  )
}

function Header({ badge, model, hideModel }: { badge: ReactNode; model: string; hideModel?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      {badge}
      <span className={cn("text-[13px] text-toast-muted", hideModel && "invisible")}>{model}</span>
    </div>
  )
}

// The task: status badge, model, title, body, and the two buttons pinned to the bottom.
export function OpenFace({ card, actions }: { card: TaskCard; actions: ReactNode }) {
  const tone = tones[card.tone]
  return (
    <div className="absolute inset-0 flex flex-col p-5">
      <Header
        model={card.model}
        badge={
          <span
            className="flex size-[38px] items-center justify-center rounded-[11px] border"
            style={{ backgroundColor: tone.fill, borderColor: tone.line }}
          >
            <span className="size-2 rounded-full" style={{ backgroundColor: tone.dot }} />
          </span>
        }
      />
      <h3 className="mt-[23px] text-[15.5px] leading-5 font-[450] text-toast-title">{card.title}</h3>
      <Body text={card.body} />
      <div className="mt-auto flex items-end justify-between">{actions}</div>
    </div>
  )
}

// The result, revealed behind the ring: a green check, the title, "Done" and "Just now".
// It's drawn in layers so each can have its own focus: the model name stays sharp,
// the text sharpens behind the ring, and the badge blooms in last (a green glow,
// then the box and a soft check, then crisp).
export type DoneLayer = "text" | "model" | "badge"
export function DoneFace({ card, layer }: { card: TaskCard; layer: DoneLayer }) {
  const rest = layer !== "text" ? "invisible" : undefined
  const badge = layer !== "badge" ? "invisible" : undefined
  return (
    <div className="absolute inset-0 flex flex-col p-5">
      <Header
        model={card.model}
        hideModel={layer !== "model"}
        badge={
          <span className={cn("flex size-[38px] items-center justify-center rounded-[11px] border border-toast-green-line bg-toast-green-bg", badge)}>
            <svg viewBox="0 0 16 16" className="size-[17px]" aria-hidden>
              <circle cx="8" cy="8" r="8" className="fill-toast-green" />
              <path d="M4.9 8.2 7 10.2l4.1-4.3" fill="none" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="stroke-toast-tick" />
            </svg>
          </span>
        }
      />
      <h3 className={cn("mt-[23px] text-[15.5px] leading-5 font-[450] text-toast-title-done", rest)}>{card.title}</h3>
      <p className={cn("mt-[6px] text-[14.5px] leading-[21px] text-toast-green", rest)}>Done</p>
      <p className={cn("mt-auto pb-[7px] text-[14.5px] text-toast-muted", rest)}>Just now</p>
    </div>
  )
}
