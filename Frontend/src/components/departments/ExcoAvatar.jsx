import { initials } from './excoUtils'

// Photo if we have one, otherwise initials on a gold circle
export default function ExcoAvatar({ person, className = '', textClass = '', gradient = false }) {
  if (person.photo) {
    return <img src={person.photo} alt={person.name} className={`rounded-full object-cover ${className}`} />
  }
  return (
    <div
      className={`rounded-full flex items-center justify-center font-display font-bold ${
        gradient ? 'bg-gradient-to-br from-gold to-[#C9A800] text-nass-black' : 'bg-gold/25 text-[#7A5F00]'
      } ${className} ${textClass}`}
    >
      {initials(person.name)}
    </div>
  )
}
