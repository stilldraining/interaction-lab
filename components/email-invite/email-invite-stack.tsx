"use client"

import { motion } from "motion/react"

import {
  inviteTones,
  type Member,
} from "@/components/email-invite/email-invite-data"
import {
  inviteOverlap,
  inviteSheen,
  inviteSpring,
} from "@/components/email-invite/email-invite-motion"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

// The member stack. The first avatar sits in front (the row is laid out reversed so
// earlier members paint on top). Open, the others tuck behind it as slivers. The
// overlap is each avatar's right margin (all but the last), so adding a member at
// the front leaves everyone else's margin alone and nothing jolts.
// `hidden` keeps a just-invited avatar invisible while the blue dot flies to it;
// `sheen` sweeps a gloss across it as it lands.
export function InviteStack({
  members,
  open,
  hidden,
  sheen,
}: {
  members: Member[]
  open: boolean
  hidden: string | null
  sheen: string | null
}) {
  const overlap = open ? inviteOverlap.open : inviteOverlap.closed

  return (
    <div className="flex shrink-0 flex-row-reverse justify-end">
      {[...members].reverse().map((member) => {
        const last = member.id === members[members.length - 1].id
        return (
          <motion.div
            key={member.id}
            layout="position"
            data-invite-avatar={member.id}
            // Hidden with a class, not an animation, so it appears in the same frame
            // the flying dot is removed.
            className={cn(
              "relative rounded-full ring-2 ring-invite-shell",
              hidden === member.id && "opacity-0"
            )}
            initial={false}
            animate={{ marginRight: last ? 0 : -overlap }}
            transition={inviteSpring}
          >
            <Avatar className="size-7 overflow-hidden after:border-transparent">
              <AvatarFallback
                className={cn(
                  "text-[11px] font-semibold transition-colors duration-700",
                  member.fresh
                    ? "bg-invite-sent text-white"
                    : cn(inviteTones[member.tone], "text-invite-letter")
                )}
              >
                {member.initial}
              </AvatarFallback>
              {sheen === member.id && (
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 w-3/5 -skew-x-12 bg-linear-to-r from-transparent via-white/70 to-transparent"
                  initial={{ x: "-120%" }}
                  animate={{ x: "220%" }}
                  transition={inviteSheen}
                />
              )}
            </Avatar>
          </motion.div>
        )
      })}
    </div>
  )
}
