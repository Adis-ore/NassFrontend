// Background photo for a section. Fades in once loaded; if the file is missing it tries the next
// source, and with none left it renders nothing (the section keeps its normal look).
// `overlay` keeps text readable: 'light' (cream wash), 'dark' or 'gold'.
import { useState } from 'react'

const OVERLAYS = {
  light: 'linear-gradient(180deg, rgba(252,252,236,0.70) 0%, rgba(252,252,236,0.80) 60%, rgba(252,252,236,0.94) 100%)',
  dark: 'linear-gradient(180deg, rgba(28,26,16,0.78) 0%, rgba(28,26,16,0.88) 100%)',
  gold: 'linear-gradient(90deg, rgba(242,209,9,0.90) 0%, rgba(242,209,9,0.82) 100%)',
  // dark gold → green, matching the newsletter band
  brand: 'linear-gradient(90deg, rgba(122,95,0,0.88) 0%, rgba(35,102,26,0.88) 100%)',
}

export default function BgImage({ src, overlay = 'light', position = 'center' }) {
  const sources = [].concat(src).filter(Boolean)
  const [index, setIndex] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const current = sources[index]
  if (!current) return null

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <img
        key={current}
        src={current}
        alt=""
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => { setLoaded(false); setIndex((i) => i + 1) }}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        style={{ objectPosition: position }}
      />
      {loaded && <div className="absolute inset-0" style={{ background: OVERLAYS[overlay] }} />}
    </div>
  )
}
