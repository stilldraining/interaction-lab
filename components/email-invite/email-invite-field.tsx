"use client"

import { Mail, Plus } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useState, type Ref } from "react"

import {
  inviteHidden,
  inviteIn,
  inviteOpenWidth,
  inviteOut,
  invitePress,
  inviteShown,
  inviteSpring,
} from "@/components/email-invite/email-invite-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export type InvitePhase = "idle" | "sent" | "flying"

// The "+ Invite" button that widens into the email field. The word "Invite" stays
// put through the change and "by email" blurs in after it, so the label becomes
// the placeholder. Send sits inside the field's right end.
export function InviteField({
  open,
  email,
  valid,
  phase,
  sendRef,
  onOpen,
  onClose,
  onEmail,
  onSend,
}: {
  open: boolean
  email: string
  valid: boolean
  phase: InvitePhase
  sendRef: Ref<HTMLButtonElement>
  onOpen: () => void
  onClose: () => void
  onEmail: (value: string) => void
  onSend: () => void
}) {
  // Closed, the field fits "+ Invite": measured from the word.
  const [wordWidth, setWordWidth] = useState<number>()
  const measureWord = (el: HTMLSpanElement | null) => {
    if (!el) return
    const observer = new ResizeObserver(() => setWordWidth(el.offsetWidth))
    observer.observe(el)
    return () => observer.disconnect()
  }
  const closedWidth =
    wordWidth === undefined ? undefined : 14 + 16 + 6 + wordWidth + 16
  const empty = email.length === 0
  const busy = phase !== "idle"

  return (
    <motion.div
      className="relative h-10 shrink-0 overflow-hidden rounded-full bg-invite-fill text-invite-ink"
      initial={false}
      animate={{ width: open ? inviteOpenWidth : (closedWidth ?? "auto") }}
      transition={inviteSpring}
      whileTap={open ? undefined : invitePress}
    >
      {/* Plus, then envelope, in the same spot. */}
      <span className="absolute top-3 left-3.5 grid size-4">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={open ? "mail" : "plus"}
            className="grid"
            initial={inviteHidden}
            animate={inviteShown}
            exit={{ ...inviteHidden, transition: inviteOut }}
            transition={{ ...inviteIn, delay: 0 }}
          >
            {open ? (
              <Mail className="size-4" strokeWidth={2.25} />
            ) : (
              <Plus className="size-4" strokeWidth={2.5} />
            )}
          </motion.span>
        </AnimatePresence>
      </span>

      {/* "Invite" (+ "by email" when open): the label, then the placeholder. */}
      <motion.span
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-0 left-9 flex h-10 items-center text-sm font-medium whitespace-nowrap transition-colors duration-200",
          open ? "text-invite-muted" : "text-invite-ink"
        )}
        initial={false}
        animate={{ opacity: open && !empty ? 0 : 1 }}
        // Closing, it waits for the typed address to blur away first.
        transition={{ duration: 0.15, delay: open ? 0 : 0.12 }}
      >
        <span ref={measureWord}>Invite</span>
        <AnimatePresence initial={false}>
          {open && (
            <motion.span
              initial={inviteHidden}
              animate={inviteShown}
              exit={{ ...inviteHidden, transition: inviteOut }}
              transition={inviteIn}
            >
              &nbsp;by email
            </motion.span>
          )}
        </AnimatePresence>
      </motion.span>

      {/* The typed address blurs out with the field as it closes. */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.form
            key="form"
            className="absolute inset-0"
            exit={{ ...inviteHidden, transition: inviteOut }}
            onSubmit={(event) => {
              event.preventDefault()
              onSend()
            }}
          >
            <Input
              autoFocus
              type="email"
              value={email}
              readOnly={busy}
              onChange={(event) => onEmail(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") onClose()
              }}
              aria-label="Invite by email"
              className="absolute inset-y-0 left-8 h-10 w-[calc(100%-6rem)] rounded-none border-0 bg-transparent px-1 text-sm font-medium text-invite-ink caret-invite-sent shadow-none focus-visible:ring-0 md:text-sm dark:bg-transparent"
            />
            <motion.span
              className="absolute top-1 right-1"
              initial={inviteHidden}
              animate={phase === "flying" ? { opacity: 0 } : inviteShown}
              transition={phase === "flying" ? { duration: 0 } : inviteIn}
            >
              <Button
                ref={sendRef}
                type="submit"
                aria-disabled={!valid || busy}
                className={cn(
                  "h-8 rounded-full px-3.5 text-[13px] font-semibold text-white transition-colors duration-200",
                  phase !== "idle"
                    ? "bg-invite-sent hover:bg-invite-sent"
                    : valid
                      ? "bg-invite-ink hover:bg-invite-ink/85"
                      : "cursor-default bg-invite-disabled hover:bg-invite-disabled"
                )}
              >
                {phase === "idle" ? "Send" : "Sent"}
              </Button>
            </motion.span>
          </motion.form>
        )}
      </AnimatePresence>
      {!open && (
        <button
          type="button"
          onClick={onOpen}
          className="absolute inset-0 cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-invite-ink/20"
        >
          <span className="sr-only">Invite</span>
        </button>
      )}
    </motion.div>
  )
}
