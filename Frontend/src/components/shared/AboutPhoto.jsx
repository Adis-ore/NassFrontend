// Group photo used on the home "Who We Are" section and the About page.
import { useState } from 'react'
import { RiImageLine } from 'react-icons/ri'
import { Skeleton } from './Skeleton'

/* ─── Photo ─── */
// Put the photo at public/images/about-nass.jpg (landscape, ~1200×900 works well).
const ABOUT_PHOTO = '/images/about-nass.jpg'

export default function AboutPhoto({ className = 'aspect-[4/3]' }) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)

  return (
    <figure className={`relative ${className} rounded-2xl overflow-hidden border border-olive/20 shadow-[0_8px_40px_rgba(12,10,4,0.10)] bg-surface-2`}>
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-gold/20 via-surface to-surface-2 dot-grid">
          <RiImageLine size={44} className="text-[#7A5F00]/40" />
          <span className="font-mono text-xs uppercase tracking-widest text-olive/60">NASS OAU</span>
        </div>
      ) : (
        <>
          {!loaded && <Skeleton className="absolute inset-0 rounded-none" />}
          <img
            src={ABOUT_PHOTO}
            alt="NASSITES of OAU"
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          />
        </>
      )}
    </figure>
  )
}
