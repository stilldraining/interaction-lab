import type { Transition } from "motion/react"

// Motion for the email invite. See reference/email-invite/SPEC.md. Tune here.

// The field widening and the stack compressing.
export const inviteSpring: Transition = {
  type: "spring",
  visualDuration: 0.35,
  bounce: 0.15,
}

// The field's open width, px. Closed, it fits "+ Invite".
export const inviteOpenWidth = 230

// How far avatars overlap, px: closed they fan out, open they tuck behind the first.
export const inviteOverlap = { closed: 8, open: 24 }

// Icons, "by email" and Send swap through a blur.
export const inviteHidden = { opacity: 0, filter: "blur(4px)" }
export const inviteShown = { opacity: 1, filter: "blur(0px)" }
export const inviteIn: Transition = {
  duration: 0.25,
  ease: "easeOut",
  delay: 0.1,
}
export const inviteOut: Transition = { duration: 0.15, ease: "easeIn" }

// Sent: Send turns blue and holds this long before it flies to the stack.
export const inviteSentHoldMs = 250

// The blue dot's flight from Send to the front of the stack.
export const inviteFlight: Transition = {
  type: "spring",
  visualDuration: 0.42,
  bounce: 0.12,
}

// When the dot has visibly landed (the spring settles a little later).
export const inviteLandMs = 420

// A gloss across the new avatar as it lands.
export const inviteSheen: Transition = { duration: 0.6, ease: "easeInOut" }

// The new avatar stays blue this long, then eases to its pastel.
export const inviteSettleMs = 1200

export const invitePress = { scale: 0.97 }
