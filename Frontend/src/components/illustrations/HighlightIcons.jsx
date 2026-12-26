// Two-tone illustrated icons (NASS gold + ink) for the home "Who We Are" highlights.
// Hand-made SVGs, so they match the brand instead of a generic icon set.
const INK = '#1C1A10'
const GOLD = '#F2D109'
const GOLD_SOFT = 'rgba(242,209,9,0.45)'
const line = { stroke: INK, strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round' }

export function ExcellenceIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      {/* cap base */}
      <path d="M11 18.5v6.2c0 2.5 4 4.6 9 4.6s9-2.1 9-4.6v-6.2" fill={GOLD_SOFT} {...line} />
      {/* mortarboard */}
      <path d="M20 8.5 36 15.2 20 22 4 15.2Z" fill={GOLD} {...line} />
      {/* tassel */}
      <path d="M36 15.2v8.3" fill="none" {...line} />
      <circle cx="36" cy="25.2" r="1.7" fill={INK} />
      {/* shine */}
      <path d="M31 6.5l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7Z" fill={INK} />
    </svg>
  )
}

export function CommunityIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      {/* friends either side */}
      <circle cx="9" cy="16.5" r="3.3" fill={GOLD_SOFT} {...line} />
      <circle cx="31" cy="16.5" r="3.3" fill={GOLD_SOFT} {...line} />
      <path d="M3.5 30.5c0-3.4 2.4-6.2 5.6-6.4" fill="none" {...line} />
      <path d="M36.5 30.5c0-3.4-2.4-6.2-5.6-6.4" fill="none" {...line} />
      {/* centre person */}
      <path d="M11.5 32c0-4.7 3.8-8.5 8.5-8.5s8.5 3.8 8.5 8.5Z" fill={GOLD} {...line} />
      <circle cx="20" cy="13.5" r="4.8" fill={GOLD} {...line} />
    </svg>
  )
}

export function InnovationIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      {/* liquid */}
      <path d="M12.7 23.5h14.6l3.3 5.6a1.7 1.7 0 0 1-1.5 2.6H10.9a1.7 1.7 0 0 1-1.5-2.6Z" fill={GOLD} />
      {/* flask */}
      <path d="M15.5 6.5h9M17.5 6.5v8.8L9.3 29.1a2.6 2.6 0 0 0 2.2 3.9h17a2.6 2.6 0 0 0 2.2-3.9l-8.2-13.8V6.5" fill="none" {...line} />
      {/* bubbles */}
      <circle cx="17.6" cy="27.2" r="1.4" fill={INK} />
      <circle cx="22.6" cy="28.8" r="1" fill={INK} />
      <circle cx="20.4" cy="19.5" r="1.1" fill="none" {...line} strokeWidth={1.4} />
      {/* spark */}
      <path d="M31.5 7.5l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9Z" fill={INK} />
    </svg>
  )
}
