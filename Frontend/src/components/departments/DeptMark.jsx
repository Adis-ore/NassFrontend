// A department's badge: its logo, or its icon. Each department chooses in the admin
// (Departments → Details → "Badge on the website"). A logo that fails to load falls back to the icon.
import { useState } from 'react'

export default function DeptMark({ dept, className = 'w-12 h-12', iconClass = 'w-6 h-6' }) {
  const [failed, setFailed] = useState(false)
  const Icon = dept.icon

  if (dept.mark === 'logo' && dept.logo && !failed) {
    return (
      <img
        src={dept.logo}
        alt={`${dept.name} logo`}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`rounded-full object-contain bg-white border border-olive/15 shrink-0 ${className}`}
      />
    )
  }
  return (
    <span className={`rounded-xl bg-gold/15 flex items-center justify-center shrink-0 ${className}`} aria-hidden="true">
      {Icon && <Icon className={`text-[#7A5F00] ${iconClass}`} />}
    </span>
  )
}
