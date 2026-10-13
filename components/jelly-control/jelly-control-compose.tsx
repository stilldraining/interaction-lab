"use client"

import { ArrowUp } from "lucide-react"
import { motion } from "motion/react"
import { useState, type Ref } from "react"

import {
  jellyHidden,
  jellyIn,
  jellyOut,
  jellyPress,
  jellyShown,
} from "@/components/jelly-control/jelly-control-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

// "Try it": the bar becomes a text field on the pill and a send button where Try it
// was. `fieldRef` is the pill's target. Sending (or Escape) hands back to the options.
export function JellyCompose({
  label,
  fieldRef,
  fieldClass,
  solidClass,
  onSend,
  onCancel,
  hidden,
}: {
  label: string
  fieldRef: Ref<HTMLDivElement>
  fieldClass: string
  solidClass: string
  onSend: (text: string) => void
  onCancel: () => void
  // Blurs out in place (the bar is closing) while still holding its space.
  hidden?: boolean
}) {
  const [text, setText] = useState("")
  const ready = text.trim().length > 0

  return (
    <motion.form
      className="relative z-10 flex items-center gap-1.5"
      initial={jellyHidden}
      animate={hidden ? jellyHidden : jellyShown}
      exit={{ ...jellyHidden, transition: jellyOut }}
      transition={hidden ? jellyOut : jellyIn}
      onSubmit={(event) => {
        event.preventDefault()
        if (ready) onSend(text.trim())
      }}
    >
      <div ref={fieldRef} className="flex h-11 w-109 items-center rounded-full">
        <Input
          autoFocus
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") onCancel()
          }}
          aria-label={`Text to hear in ${label}`}
          placeholder={`Type something to hear it in ${label}…`}
          className={cn(
            "h-11 rounded-full border-0 bg-transparent px-5 text-[15px] font-medium shadow-none focus-visible:ring-0 md:text-[15px] dark:bg-transparent",
            fieldClass
          )}
        />
      </div>
      <Button
        asChild
        size="icon"
        className={cn(
          "size-11 shrink-0 rounded-full transition-[background-color,opacity] disabled:opacity-40",
          solidClass
        )}
      >
        <motion.button
          type="submit"
          aria-label="Send"
          disabled={!ready}
          whileTap={ready ? jellyPress : undefined}
        >
          <ArrowUp className="size-4.5" strokeWidth={2.5} />
        </motion.button>
      </Button>
    </motion.form>
  )
}
