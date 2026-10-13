"use client"

import { motion } from "motion/react"
import { useState } from "react"

import { GroupAvatar } from "@/components/create-group/create-group-avatar"
import { initials, people } from "@/components/create-group/create-group-data"
import {
  groupRowDelay,
  groupRowHidden,
  groupRowShown,
  groupRowStagger,
  groupSlideSpring,
  groupSwapTransition,
} from "@/components/create-group/create-group-motion"
import { Checkbox } from "@/components/ui/checkbox"

// The five people. Rows arrive top to bottom; a highlight slides to the hovered row.
export function GroupPeople({
  selected,
  onToggle,
}: {
  selected: string[]
  onToggle: (id: string) => void
}) {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <div className="flex flex-col" onMouseLeave={() => setHovered(null)}>
      {people.map((person, index) => {
        const checked = selected.includes(person.id)
        const id = `group-person-${person.id}`
        return (
          <motion.label
            key={person.id}
            htmlFor={id}
            className="relative flex h-[42px] cursor-pointer items-center gap-2.5 px-2 whitespace-nowrap"
            onMouseEnter={() => setHovered(person.id)}
            initial={groupRowHidden}
            animate={groupRowShown}
            transition={{
              ...groupSwapTransition,
              delay: groupRowDelay + index * groupRowStagger,
            }}
          >
            {hovered === person.id && (
              <motion.span
                layoutId="group-hover"
                className="absolute inset-0 bg-group-fill"
                style={{ borderRadius: 21 }}
                transition={{ layout: groupSlideSpring }}
              />
            )}
            <GroupAvatar
              text={initials(person.name)}
              tone={person.color}
              data-row-avatar={person.id}
            />
            <span className="relative text-[13px] font-medium text-group-ink">
              {person.name}
            </span>
            <span className="relative -ml-1 text-xs text-group-muted">
              {person.role}
            </span>
            <Checkbox
              id={id}
              checked={checked}
              onCheckedChange={() => onToggle(person.id)}
              className="relative ml-auto size-5 rounded-full border-[1.5px] border-group-ring shadow-none transition-colors duration-200 data-checked:border-group-ink data-checked:bg-group-ink data-checked:text-white [&_svg]:size-3! [&_svg]:stroke-3"
            />
          </motion.label>
        )
      })}
    </div>
  )
}
