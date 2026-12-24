// Exco profile — clicking an exco card expands it (shared-layout animation) into a modal
// with their photo, bio, role and contact details.
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import { cardLayoutId, avatarLayoutId } from './excoUtils'
import ExcoAvatar from './ExcoAvatar'
import { RiCloseLine, RiMailLine, RiPhoneLine, RiFileCopyLine, RiCheckLine, RiVipCrownLine } from 'react-icons/ri'

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: 0.18 + i * 0.06, duration: 0.3 } }),
}

export default function ExcoProfile({ dept, person, onClose }) {
  const closeRef = useRef(null)
  const [copied, setCopied] = useState(false)

  // Esc to close, lock page scroll, move focus into the dialog
  useEffect(() => {
    if (!person) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => closeRef.current?.focus(), 50)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      clearTimeout(t)
    }
  }, [person, onClose])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard not available — the mailto button still works */
    }
  }

  const isPresident = person?.role === 'President'

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {person && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-[60] bg-nass-black/45 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={onClose}
            />

            {/* Dialog */}
            <div className="fixed inset-0 z-[61] flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                key="dialog"
                layoutId={cardLayoutId(dept, person.role)}
                role="dialog"
                aria-modal="true"
                aria-labelledby="exco-profile-name"
                className="pointer-events-auto w-full max-w-lg max-h-[90vh] overflow-y-auto bg-off-white border border-olive/20 shadow-2xl"
                style={{ borderRadius: 20 }}
                transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              >
                {/* Banner */}
                <div className="relative h-28 bg-gradient-to-br from-gold/80 via-gold/35 to-surface">
                  <div className="absolute inset-0 dot-grid opacity-60" aria-hidden="true" />
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Close profile"
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-nass-black flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5F00]"
                  >
                    <RiCloseLine size={20} />
                  </button>
                </div>

                <div className="px-6 sm:px-8 pb-8 -mt-14">
                  {/* Photo */}
                  <div className="relative w-28 h-28">
                    <motion.div layoutId={avatarLayoutId(dept, person.role)} className="w-28 h-28 rounded-full ring-4 ring-off-white">
                      <ExcoAvatar person={person} gradient={isPresident} className="w-28 h-28" textClass="text-3xl" />
                    </motion.div>
                    {isPresident && (
                      <span className="absolute top-0 right-0 w-9 h-9 rounded-full bg-nass-black text-gold flex items-center justify-center" aria-hidden="true">
                        <RiVipCrownLine size={17} />
                      </span>
                    )}
                  </div>

                  <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
                    <p className="font-mono text-xs uppercase tracking-widest text-olive mt-4">{person.role}</p>
                    <h2 id="exco-profile-name" className="font-display text-2xl font-bold text-nass-black mt-1 leading-tight">
                      {person.name}
                    </h2>
                    <p className="text-sm text-nass-black/50 mt-1">{person.department || dept.name} · {person.level}</p>
                  </motion.div>

                  {person.bio && (
                    <motion.section variants={fadeUp} initial="hidden" animate="show" custom={1} className="mt-6">
                      <h3 className="font-mono text-[11px] uppercase tracking-widest text-olive mb-2">About</h3>
                      <p className="text-sm text-nass-black/75 leading-relaxed">{person.bio}</p>
                    </motion.section>
                  )}

                  {person.duties && (
                    <motion.section variants={fadeUp} initial="hidden" animate="show" custom={2} className="mt-5">
                      <h3 className="font-mono text-[11px] uppercase tracking-widest text-olive mb-2">The Role</h3>
                      <p className="text-sm text-nass-black/75 leading-relaxed">{person.duties}</p>
                    </motion.section>
                  )}

                  <motion.section variants={fadeUp} initial="hidden" animate="show" custom={3} className="mt-6 pt-5 border-t border-olive/15">
                    <h3 className="font-mono text-[11px] uppercase tracking-widest text-olive mb-3">Contact</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <a
                          href={`mailto:${person.email}`}
                          className="flex-1 min-w-0 flex items-center gap-3 rounded-xl border border-olive/20 bg-white/70 hover:border-[#7A5F00]/50 px-4 py-3 transition-colors"
                        >
                          <RiMailLine size={18} className="text-[#7A5F00] shrink-0" />
                          <span className="text-sm text-nass-black truncate">{person.email}</span>
                        </a>
                        <button
                          type="button"
                          onClick={copyEmail}
                          aria-label="Copy email address"
                          title="Copy email"
                          className="w-11 h-11 shrink-0 rounded-xl border border-olive/20 bg-white/70 hover:border-[#7A5F00]/50 text-nass-black/60 hover:text-[#7A5F00] flex items-center justify-center transition-colors"
                        >
                          {copied ? <RiCheckLine size={18} className="text-green-600" /> : <RiFileCopyLine size={17} />}
                        </button>
                      </div>
                      {person.phone && (
                        <a
                          href={`tel:${person.phone.replace(/\s+/g, '')}`}
                          className="flex items-center gap-3 rounded-xl border border-olive/20 bg-white/70 hover:border-[#7A5F00]/50 px-4 py-3 transition-colors"
                        >
                          <RiPhoneLine size={18} className="text-[#7A5F00] shrink-0" />
                          <span className="text-sm text-nass-black">{person.phone}</span>
                        </a>
                      )}
                    </div>
                  </motion.section>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
