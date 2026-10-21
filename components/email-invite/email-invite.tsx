"use client"

import { motion, MotionConfig, useReducedMotion } from "motion/react"
import { useEffect, useLayoutEffect, useRef, useState } from "react"

import {
  isEmail,
  startingMembers,
  type Member,
} from "@/components/email-invite/email-invite-data"
import {
  InviteField,
  type InvitePhase,
} from "@/components/email-invite/email-invite-field"
import {
  inviteFlight,
  inviteLandMs,
  inviteSentHoldMs,
  inviteSettleMs,
} from "@/components/email-invite/email-invite-motion"
import { InviteStack } from "@/components/email-invite/email-invite-stack"

type Box = { left: number; top: number; width: number; height: number }

// A member stack and an "+ Invite" button that opens into an email field. Sending
// turns Send blue, then it flies to the front of the stack as the new member's
// avatar, and the field closes.
export function EmailInvite() {
  const [members, setMembers] = useState<Member[]>(startingMembers)
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [phase, setPhase] = useState<InvitePhase>("idle")
  // The invited member while the dot is in flight, and the landing gloss.
  const [hidden, setHidden] = useState<string | null>(null)
  const [sheen, setSheen] = useState<string | null>(null)
  const [flight, setFlight] = useState<{ from: Box; to: Box; id: string }>()
  const reduced = useReducedMotion()

  const wrapRef = useRef<HTMLDivElement>(null)
  const sendRef = useRef<HTMLButtonElement>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const later = (fn: () => void, ms: number) =>
    timers.current.push(setTimeout(fn, ms))

  const valid = isEmail(email)

  // The address stays until the field has blurred it out; it's cleared on opening.
  const close = () => {
    setOpen(false)
    setPhase("idle")
  }
  const openField = () => {
    setEmail("")
    setOpen(true)
  }

  // The dot has landed: show the avatar, gloss it, close the field, settle later.
  const land = (id: string) => {
    setFlight(undefined)
    setHidden(null)
    setSheen(id)
    close()
    later(
      () =>
        setMembers((all) =>
          all.map((m) => (m.id === id ? { ...m, fresh: false } : m))
        ),
      inviteSettleMs
    )
  }

  const send = () => {
    if (!valid || phase !== "idle") return
    setPhase("sent")
    later(() => {
      const id = `${Date.now()}`
      const member: Member = {
        id,
        initial: email.trim()[0].toUpperCase(),
        tone: members.length % 5,
        fresh: true,
      }
      // Reserve its place at the front of the stack (invisible), then fly to it.
      setMembers((all) => [member, ...all])
      if (reduced) return land(id)
      setHidden(id)
      setPhase("flying")
    }, inviteSentHoldMs)
  }

  // Once the reserved avatar is in the layout, measure both ends of the flight.
  useLayoutEffect(() => {
    if (!hidden || flight) return
    const wrap = wrapRef.current
    const target = wrap?.querySelector(`[data-invite-avatar="${hidden}"]`)
    const source = sendRef.current
    if (!wrap || !target || !source) return
    const base = wrap.getBoundingClientRect()
    const box = (el: Element): Box => {
      const r = el.getBoundingClientRect()
      return {
        left: r.left - base.left,
        top: r.top - base.top,
        width: r.width,
        height: r.height,
      }
    }
    setFlight({ from: box(source), to: box(target), id: hidden })
    // Land on the visual arrival, not when the spring has fully come to rest.
    const id = hidden
    later(() => land(id), inviteLandMs)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hidden, flight])

  return (
    <MotionConfig reducedMotion="user">
      <div ref={wrapRef} className="relative">
        <div className="flex items-center gap-2 rounded-full bg-invite-shell p-1 shadow-invite-shell">
          <InviteStack
            members={members}
            open={open}
            hidden={hidden}
            sheen={sheen}
          />
          <InviteField
            open={open}
            email={email}
            valid={valid}
            phase={phase}
            sendRef={sendRef}
            onOpen={openField}
            onClose={close}
            onEmail={setEmail}
            onSend={send}
          />
        </div>

        {/* The blue dot, from Send to its place in the stack. */}
        {flight && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute grid place-items-center overflow-hidden bg-invite-sent text-[11px] font-semibold text-white"
            style={{ borderRadius: 999 }}
            initial={flight.from}
            animate={flight.to}
            transition={inviteFlight}
          >
            <motion.span
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="absolute text-[13px]"
            >
              Sent
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2, delay: 0.2 }}
            >
              {members.find((m) => m.id === flight.id)?.initial}
            </motion.span>
          </motion.div>
        )}
      </div>
    </MotionConfig>
  )
}
