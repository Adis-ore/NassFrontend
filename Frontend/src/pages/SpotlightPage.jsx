// Spotlight: recognition for NASSITES doing well. Latest story up top, then a filterable grid.
// Clicking a card expands it into the full story (shared-layout animation).
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import { RiCloseLine, RiArrowRightLine, RiStarSmileLine } from 'react-icons/ri'

import PageHero from '../components/shared/PageHero'
import AnimatedSection from '../components/shared/AnimatedSection'
import { HERO_BG } from '../data/images'
import { SPOTLIGHT_CATEGORIES, SPOTLIGHT_SEED, byNewest } from '../lib/spotlight'

const STORIES = SPOTLIGHT_SEED.filter((s) => s.published).sort(byNewest)
const FILTERS = ['All', ...SPOTLIGHT_CATEGORIES]

const cardId = (s) => `spotlight-card-${s.id}`
const photoId = (s) => `spotlight-photo-${s.id}`

const formatDate = (iso) =>
  iso ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''

const initials = (name = '') => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

// Photo that falls back to the person's initials
function StoryPhoto({ story, className = '', textClass = 'text-3xl' }) {
  const [failed, setFailed] = useState(false)
  if (story.photo && !failed) {
    return <img src={story.photo} alt={story.name} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />
  }
  return (
    <div className={`bg-gradient-to-br from-gold/70 via-gold/30 to-surface flex items-center justify-center ${className}`} role="img" aria-label={story.name}>
      <span className={`font-display font-bold text-nass-black/70 ${textClass}`}>{initials(story.name)}</span>
    </div>
  )
}

function CategoryBadge({ category, className = '' }) {
  return (
    <span className={`inline-block w-fit font-mono text-[9px] sm:text-[10px] uppercase tracking-widest rounded-full px-2 sm:px-2.5 py-0.5 bg-gold text-nass-black ${className}`}>
      {category}
    </span>
  )
}

function StoryModal({ story, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!story) return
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
  }, [story, onClose])

  return (
    <AnimatePresence>
      {story && (
        <>
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-[60] bg-nass-black/45 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />
          <div className="fixed inset-0 z-[61] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              key="dialog"
              layoutId={cardId(story)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="spotlight-story-title"
              className="pointer-events-auto w-full max-w-lg max-h-[90vh] overflow-y-auto bg-off-white border border-olive/20 shadow-2xl"
              style={{ borderRadius: 20 }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            >
              <div className="relative">
                <motion.div layoutId={photoId(story)} className="w-full aspect-[4/3] overflow-hidden">
                  <StoryPhoto story={story} className="w-full h-full" textClass="text-6xl" />
                </motion.div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close story"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-nass-black flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5F00]"
                >
                  <RiCloseLine size={20} />
                </button>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.18, duration: 0.3 } }}
                className="px-6 sm:px-8 py-6"
              >
                <div className="flex items-center gap-3">
                  <CategoryBadge category={story.category} />
                  <span className="font-mono text-[11px] text-nass-black/45">{formatDate(story.date)}</span>
                </div>
                <h2 id="spotlight-story-title" className="font-display text-xl sm:text-2xl font-bold text-nass-black mt-3 leading-snug">
                  {story.title}
                </h2>
                <p className="text-sm font-semibold text-nass-black mt-3">{story.name}</p>
                <p className="text-xs text-nass-black/50">{story.department} · {story.level}</p>
                <p className="text-sm text-nass-black/75 leading-relaxed mt-4">{story.story}</p>
              </motion.div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

export default function SpotlightPage() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const close = useCallback(() => setSelected(null), [])

  const featured = STORIES[0]
  const grid = filter === 'All' ? STORIES.slice(1) : STORIES.filter((s) => s.category === filter)
  const showFeatured = featured && filter === 'All'

  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <PageHero
          image={HERO_BG.spotlight}
          title="NASS Spotlight"
          subtitle="Celebrating NASSITES doing great things."
          breadcrumbs={[{ label: 'Spotlight' }]}
        />

        <div className="max-w-7xl mx-auto px-4 section-pad">
          {STORIES.length === 0 && (
            <div className="text-center py-20">
              <RiStarSmileLine size={40} className="mx-auto text-olive/40" />
              <p className="font-mono text-text-muted text-sm mt-3">New stories are coming soon.</p>
            </div>
          )}

          {/* Latest story: photo and text side by side on every screen */}
          {showFeatured && (
            <AnimatedSection className="mb-10 sm:mb-14">
              <motion.button
                type="button"
                layoutId={cardId(featured)}
                onClick={() => setSelected(featured)}
                style={{ borderRadius: 16 }}
                className="w-full text-left glass overflow-hidden border border-olive/15 hover:border-[#7A5F00]/40 transition-colors grid grid-cols-[2fr_3fr] md:grid-cols-[2fr_3fr] group"
              >
                <motion.div layoutId={photoId(featured)} className="h-full min-h-[180px] sm:min-h-[300px] overflow-hidden">
                  <StoryPhoto story={featured} className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500" textClass="text-5xl" />
                </motion.div>
                <div className="p-4 sm:p-8 lg:p-10 flex flex-col justify-center gap-2 sm:gap-3 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-olive">Latest</span>
                    <CategoryBadge category={featured.category} />
                  </div>
                  <h2 className="font-display text-sm min-[400px]:text-base sm:text-2xl lg:text-3xl font-bold text-nass-black leading-snug group-hover:text-[#7A5F00] transition-colors">
                    {featured.title}
                  </h2>
                  <div>
                    <p className="text-xs sm:text-base font-semibold text-nass-black">{featured.name}</p>
                    <p className="text-[11px] sm:text-sm text-nass-black/50">{featured.department} · {featured.level}</p>
                  </div>
                  <p className="hidden sm:block text-sm lg:text-base text-nass-black/70 leading-relaxed line-clamp-3">{featured.story}</p>
                  <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#7A5F00] group-hover:gap-2 transition-all mt-1">
                    Read story <RiArrowRightLine size={14} />
                  </span>
                </div>
              </motion.button>
            </AnimatedSection>
          )}

          {/* Filters: one line, swipe if it doesn't fit */}
          {STORIES.length > 0 && (
            <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:justify-center mb-6 sm:mb-10">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className={`shrink-0 font-mono text-[11px] sm:text-xs uppercase tracking-wide px-3.5 sm:px-4 py-2 rounded-lg border transition-all duration-200 ${
                    filter === f
                      ? 'bg-primary text-bg border-primary shadow-glow-sm'
                      : 'glass text-text-muted border-transparent hover:text-primary hover:border-primary/30'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          )}

          {/* Stories grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5"
            >
              {grid.map((s) => (
                <motion.button
                  type="button"
                  key={s.id}
                  layoutId={cardId(s)}
                  onClick={() => setSelected(s)}
                  style={{ borderRadius: 14 }}
                  className="text-left glass overflow-hidden border border-olive/15 hover:border-[#7A5F00]/40 transition-colors flex flex-col group"
                >
                  <div className="relative">
                    <motion.div layoutId={photoId(s)} className="w-full aspect-[4/5] overflow-hidden">
                      <StoryPhoto story={s} className="w-full h-full group-hover:scale-[1.04] transition-transform duration-500" />
                    </motion.div>
                    <CategoryBadge category={s.category} className="absolute top-2 left-2 sm:top-3 sm:left-3" />
                  </div>
                  <div className="p-3 sm:p-4 flex flex-col gap-1 flex-1">
                    <h3 className="font-display text-[13px] sm:text-base font-bold text-nass-black leading-snug line-clamp-3 sm:line-clamp-2 group-hover:text-[#7A5F00] transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-nass-black/80 mt-auto pt-1">{s.name}</p>
                    <p className="text-[11px] sm:text-xs text-nass-black/50 truncate">{s.department} · {s.level}</p>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </AnimatePresence>

          {STORIES.length > 0 && grid.length === 0 && (
            <p className="text-center font-mono text-text-muted text-sm py-16">No stories in this category yet.</p>
          )}

          {/* Nominate */}
          <AnimatedSection className="mt-14 sm:mt-20">
            <div className="glass rounded-2xl border border-olive/15 px-5 py-6 sm:px-10 sm:py-8 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h2 className="font-display text-sm sm:text-xl font-bold text-nass-black">Know a NASSITE doing well?</h2>
                <p className="text-xs sm:text-sm text-nass-black/60 mt-1">Tell us and we'll share their story.</p>
              </div>
              <Link to="/contact" className="btn-gold shrink-0 whitespace-nowrap !text-[11px] !px-4 !py-2.5 sm:!text-xs sm:!px-6 sm:!py-3">
                Nominate
              </Link>
            </div>
          </AnimatedSection>
        </div>

        <StoryModal story={selected} onClose={close} />
      </motion.div>
    </MotionConfig>
  )
}
