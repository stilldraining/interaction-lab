"use client"

import { Pencil } from "lucide-react"
import { motion } from "motion/react"

import { GroupAvatar } from "@/components/create-group/create-group-avatar"
import {
  groupPalette,
  initials,
} from "@/components/create-group/create-group-data"
import { groupRingSpring } from "@/components/create-group/create-group-motion"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

// The group's name (with a live initials avatar) and its colour.
export function GroupName({
  name,
  onName,
  color,
  onColor,
  onSubmit,
}: {
  name: string
  onName: (name: string) => void
  color: number
  onColor: (color: number) => void
  onSubmit: () => void
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex h-10 items-center gap-2 rounded-full bg-group-fill pr-1.5 pl-3.5">
        <Pencil className="size-4 shrink-0 text-group-muted" />
        <Input
          value={name}
          onChange={(event) => onName(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && onSubmit()}
          placeholder="Group name"
          aria-label="Group name"
          autoFocus
          maxLength={40}
          className="h-auto flex-1 rounded-none border-0 bg-transparent p-0 text-[14px] text-group-ink shadow-none placeholder:text-group-muted focus-visible:ring-0 md:text-[14px] dark:bg-transparent"
        />
        <GroupAvatar
          text={initials(name)}
          tone={color}
          className="size-[30px] [&_[data-slot=avatar-fallback]]:text-[11px]"
        />
      </div>
      <RadioGroup
        aria-label="Group colour"
        value={String(color)}
        onValueChange={(value) => onColor(Number(value))}
        className="flex items-center justify-between gap-0 px-1"
      >
        {groupPalette.map((swatch, index) => (
          <span
            key={swatch}
            className="relative grid size-[34px] place-items-center"
          >
            {index === color && (
              <motion.span
                layoutId="group-swatch-ring"
                className="absolute inset-0 rounded-full border-2 border-group-ink"
                transition={{ layout: groupRingSpring }}
              />
            )}
            <RadioGroupItem
              value={String(index)}
              aria-label={`Colour ${index + 1}`}
              className="size-[23px] cursor-pointer border-0 data-checked:bg-transparent [&_[data-slot=radio-group-indicator]]:hidden"
              // Palette colours are data, so they're set inline.
              style={{ backgroundColor: swatch }}
            />
          </span>
        ))}
      </RadioGroup>
    </div>
  )
}
