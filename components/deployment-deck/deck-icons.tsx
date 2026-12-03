// The clip's stage glyphs, drawn from its full-resolution frames: small filled
// duotone icons. The light parts take currentColor, the rest the same colour at
// lower opacity, so a row's grey or the failure's red recolours the whole glyph.

export type GlyphProps = { className?: string }

const mid = 0.5
const low = 0.32

export function CogGlyph({ className }: GlyphProps) {
  const teeth = Array.from({ length: 12 }, (_, i) => i * 30)
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden>
      <g fill="currentColor">
        {teeth.map((a) => (
          <rect key={a} x="7.1" y="0.9" width="1.8" height="2.6" rx="0.5" transform={`rotate(${a} 8 8)`} />
        ))}
      </g>
      <circle cx="8" cy="8" r="4.8" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="8" cy="8" r="3.6" fill="currentColor" opacity={0.18} />
      <path d="M8 8 L10.6 6.6 A3 3 0 0 1 10.6 9.4 Z M8 8 L6.2 10.4 A3 3 0 0 1 5.2 7.2 Z" fill="currentColor" opacity={mid} />
    </svg>
  )
}

export function TrayGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden>
      <path d="M3.6 2.2h8.8a1.4 1.4 0 0 1 1.35 1.05L14.6 7.6H1.4l.85-4.35A1.4 1.4 0 0 1 3.6 2.2Z" fill="currentColor" opacity={mid} />
      <path d="M1.2 8.6h3.6l1 1.6h4.4l1-1.6h3.6v3.9a1.5 1.5 0 0 1-1.5 1.5H2.7a1.5 1.5 0 0 1-1.5-1.5Z" fill="currentColor" />
      <path d="M8 2.9v4.2M5.9 5.3 8 7.3l2.1-2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function BoxGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden>
      <path d="M3.4 1.6h9.2a1.6 1.6 0 0 1 1.5 1.1l.7 2.5H1.2l.7-2.5a1.6 1.6 0 0 1 1.5-1.1Z" fill="currentColor" opacity={0.78} />
      <path d="M1.3 5.6h13.4v7.2a1.7 1.7 0 0 1-1.7 1.7H3a1.7 1.7 0 0 1-1.7-1.7Z" fill="currentColor" opacity={mid} />
      <path d="M7.25 1.6h1.5v4.6h-1.5Z" fill="currentColor" opacity={low} />
      <rect x="6.2" y="11" width="3.6" height="1.3" rx="0.5" fill="currentColor" opacity={0.85} />
    </svg>
  )
}

export function LayersGlyph({ className }: GlyphProps) {
  const layer = (y: number) => `M8 ${y}l6.2 3.1a.6.6 0 0 1 0 1.1L8 ${y + 7.3}l-6.2-3.1a.6.6 0 0 1 0-1.1Z`
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden>
      <path d={layer(6.2)} fill="currentColor" opacity={low} />
      <path d={layer(4.1)} fill="currentColor" opacity={mid} />
      <path d={layer(1.3)} fill="currentColor" />
    </svg>
  )
}

export function RocketGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden>
      <path d="M14.6 1.4c-3.8-.2-6.9 1.5-8.9 4.9l4 4c3.4-2 5.1-5.1 4.9-8.9Z" fill="currentColor" opacity={mid} />
      <path d="M5.2 6.9 2.5 6.6 1.3 8.4l3.1 1.1ZM9.1 10.8l.3 2.7-1.8 1.2-1.1-3.1Z" fill="currentColor" />
      <path d="M4.5 10.2 3 11.7c-.5.6-.7 1.9-.8 3.1 1.2-.1 2.5-.3 3.1-.8l1.5-1.5Z" fill="currentColor" opacity={0.85} />
      <circle cx="10.4" cy="5.6" r="1.25" fill="currentColor" />
    </svg>
  )
}

// Deployed: a white disc with a dark check. The disc fills from its centre.
export function CheckDisc({ fill, check }: { fill: number; check: number }) {
  return (
    <svg viewBox="0 0 16 16" className="size-[18px]" aria-hidden>
      <circle cx="8" cy="8" r="7.25" fill="none" stroke="currentColor" strokeOpacity={0.55} strokeWidth="1" />
      <circle cx="8" cy="8" r={7.5 * fill} fill="currentColor" />
      <path
        d="M4.9 8.3 7 10.3l4.2-4.4"
        fill="none"
        stroke="#161616"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={check}
      />
    </svg>
  )
}
