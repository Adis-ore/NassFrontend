// An event's picture (poster, flyer or photo). Events without one — or whose picture fails to
// load — get a branded placeholder with the event's date, so cards always line up.
import { useState } from 'react'

// natural: the picture keeps its own shape at full width (no cropping and no empty bands).
export default function EventCover({ event, className = '', imgClassName = 'object-cover', natural = false }) {
  const [failed, setFailed] = useState(false)
  const showImage = event.image && !failed

  if (natural && showImage) {
    return (
      <img
        src={event.image}
        alt={`${event.name} event picture`}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`block w-full h-auto ${className}`}
      />
    )
  }

  return (
    <div className={`relative overflow-hidden bg-surface-2 ${className}`}>
      {showImage ? (
        <img
          src={event.image}
          alt={`${event.name} event picture`}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`absolute inset-0 w-full h-full ${imgClassName}`}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-gold/25 via-surface to-surface-2 dot-grid" aria-hidden="true">
          <span className="font-display text-2xl font-bold text-[#7A5F00]/50 leading-none">{event.day}</span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-olive/60 mt-1">{event.month}</span>
        </div>
      )}
    </div>
  )
}
