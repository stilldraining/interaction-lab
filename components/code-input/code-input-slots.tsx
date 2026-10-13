"use client"

import { REGEXP_ONLY_DIGITS, OTPInputContext } from "input-otp"
import { AnimatePresence, motion } from "motion/react"
import { useContext, type Ref } from "react"

import {
  codeDigitDropped,
  codeDigitHidden,
  codeDigitShown,
  codeDigitTransition,
  codeOutlineSpring,
} from "@/components/code-input/code-input-motion"
import { InputOTP, InputOTPGroup } from "@/components/ui/input-otp"
import { cn } from "@/lib/utils"

export const CODE_LENGTH = 6

// The first and last slots follow the shell's round ends.
const radii = (index: number) => ({
  borderTopLeftRadius: index === 0 ? 20 : 12,
  borderBottomLeftRadius: index === 0 ? 20 : 12,
  borderTopRightRadius: index === CODE_LENGTH - 1 ? 20 : 12,
  borderBottomRightRadius: index === CODE_LENGTH - 1 ? 20 : 12,
})

// shadcn's InputOTP handles typing, paste, focus and autofill. Its InputOTPSlot prints
// the character directly, so the slots here read the same context to animate it.
export function CodeInputSlots({
  value,
  onChange,
  onComplete,
  error,
  inputRef,
}: {
  value: string
  onChange: (value: string) => void
  onComplete: (value: string) => void
  error: boolean
  inputRef: Ref<HTMLInputElement>
}) {
  return (
    <InputOTP
      ref={inputRef}
      maxLength={CODE_LENGTH}
      pattern={REGEXP_ONLY_DIGITS}
      value={value}
      onChange={onChange}
      onComplete={onComplete}
      disabled={error}
      autoFocus
      aria-label="Verification code"
      containerClassName="has-disabled:opacity-100"
    >
      <InputOTPGroup className="gap-1.5 rounded-none">
        {Array.from({ length: CODE_LENGTH }, (_, index) => (
          <CodeInputSlot key={index} index={index} error={error} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  )
}

function CodeInputSlot({ index, error }: { index: number; error: boolean }) {
  const slot = useContext(OTPInputContext).slots[index]
  const shape = radii(index)

  return (
    <div
      className={cn(
        "relative h-10 w-[35px] bg-code-fill text-base font-semibold text-code-ink tabular-nums transition-colors duration-300",
        error && "bg-code-error-fill text-code-error-ink"
      )}
      style={shape}
    >
      <AnimatePresence initial={false}>
        {slot?.char && (
          <motion.span
            key={slot.char}
            className="absolute inset-0 grid place-items-center"
            initial={codeDigitHidden}
            animate={codeDigitShown}
            exit={codeDigitDropped}
            transition={codeDigitTransition}
          >
            {slot.char}
          </motion.span>
        )}
      </AnimatePresence>
      {slot?.hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="h-[18px] w-[1.5px] animate-caret-blink bg-code-ink" />
        </div>
      )}
      {slot?.isActive && (
        <motion.div
          layoutId="code-input-outline"
          className="pointer-events-none absolute inset-0 border-2 border-code-ink"
          // Radii set through style so Motion keeps them true while the outline slides.
          style={shape}
          transition={{ layout: codeOutlineSpring }}
        />
      )}
    </div>
  )
}
