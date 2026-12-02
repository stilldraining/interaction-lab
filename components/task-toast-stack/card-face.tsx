import type { ReactNode } from "react"

import { tones, type TaskCard } from "@/components/task-toast-stack/cards"

import "./toast-mono.css"

// The body text, with `code` spans as small mono chips.
function Body({ text }: { text: string }) {
  return (
    <p className="mt-1 text-[13.5px] leading-[21px] text-toast-body">
      {text.split("`").map((part, i) =>
        i % 2 ? (
          <code
            key={i}
            className="rounded-[4px] bg-toast-chip px-[5px] py-px font-['Toast_Mono',ui-monospace,monospace] text-[12.5px] text-toast-chip-ink"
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

function Header({ badge, model }: { badge: ReactNode; model: string }) {
  return (
    <div className="flex items-center justify-between">
      {badge}
      <span className="text-[12.5px] text-toast-muted">{model}</span>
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
            className="flex size-[38px] items-center justify-center rounded-[9px] border"
            style={{ backgroundColor: tone.fill, borderColor: tone.line }}
          >
            <span className="size-2 rounded-full" style={{ backgroundColor: tone.dot }} />
          </span>
        }
      />
      <h3 className="mt-[19px] text-[15px] leading-5 font-medium text-toast-title">{card.title}</h3>
      <Body text={card.body} />
      <div className="mt-auto flex items-end justify-between">{actions}</div>
    </div>
  )
}

// The result, revealed behind the ring: a green check, the title, "Done" and "Just now".
export function DoneFace({ card }: { card: TaskCard }) {
  return (
    <div className="absolute inset-0 flex flex-col p-5">
      <Header
        model={card.model}
        badge={
          <span className="flex size-[38px] items-center justify-center rounded-[9px] border border-toast-green-line bg-toast-green-bg">
            <svg viewBox="0 0 16 16" className="size-[17px]" aria-hidden>
              <circle cx="8" cy="8" r="8" className="fill-toast-green" />
              <path d="M4.9 8.2 7 10.2l4.1-4.3" fill="none" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="stroke-toast-tick" />
            </svg>
          </span>
        }
      />
      <h3 className="mt-[19px] text-[15px] leading-5 font-medium text-toast-title-done">{card.title}</h3>
      <p className="mt-1 text-[13.5px] leading-[21px] text-toast-green">Done</p>
      <p className="mt-auto pb-[7px] text-[13.5px] text-toast-muted">Just now</p>
    </div>
  )
}
