"use client"

import { AnimatePresence, motion } from "motion/react"
import type { ComponentProps } from "react"

import {
  groupPalette,
  initials,
  personById,
} from "@/components/create-group/create-group-data"
import { groupSlideSpring } from "@/components/create-group/create-group-motion"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

// An initials circle on one of the pastels.
export function GroupAvatar({
  text,
  tone,
  className,
  ...props
}: { text: string; tone: number } & ComponentProps<typeof Avatar>) {
  return (
    <Avatar
      className={cn("size-6 after:border-transparent", className)}
      {...props}
    >
      <AvatarFallback
        className="text-[10px] font-semibold text-group-ink/60 transition-colors duration-300"
        // Palette colours are data, so they're set inline.
        style={{ backgroundColor: groupPalette[tone] }}
      >
        {text}
      </AvatarFallback>
    </Avatar>
  )
}

// The chosen people, overlapping. An avatar stays invisible until its flight from the
// list lands (see create-group.tsx), so it only appears when the flying copy arrives.
export function GroupAvatarStack({
  ids,
  landed,
  className,
}: {
  ids: string[]
  landed: string[]
  className?: string
}) {
  return (
    <AvatarGroup className={cn("-space-x-2", className)}>
      <AnimatePresence initial={false}>
        {ids.map((id) => {
          const person = personById(id)
          const shown = landed.includes(id)
          return (
            <motion.div
              key={id}
              layout="position"
              data-stack-avatar={id}
              className="rounded-full ring-2 ring-group-shell"
              initial={false}
              animate={{ opacity: shown ? 1 : 0, scale: shown ? 1 : 0.6 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={groupSlideSpring}
            >
              <GroupAvatar text={initials(person.name)} tone={person.color} />
            </motion.div>
          )
        })}
      </AnimatePresence>
    </AvatarGroup>
  )
}
