// OAU crest then the NASS badge, followed by the "NASS OAU" wordmark — used in the navbar and footer
import { Link } from 'react-router-dom'

export default function BrandLogos({ className = '', wordmark = true }) {
  return (
    <Link to="/" className={`flex items-center gap-2 group ${className}`} aria-label="NASS OAU — Home">
      <img src="/images/oau-logo.png" alt="" width="181" height="177" className="h-10 w-auto object-contain" />
      <span className="w-px h-8 bg-olive/25" aria-hidden="true" />
      <img src="/images/nass-logo.png" alt="" width="256" height="256" className="h-10 w-10 rounded-full object-cover" />
      {wordmark && (
        <span className="hidden min-[400px]:inline font-display font-black text-base leading-none ml-0.5">
          <span className="text-[#7A5F00]">NASS</span>
          <span className="text-olive text-sm ml-1">OAU</span>
        </span>
      )}
    </Link>
  )
}
