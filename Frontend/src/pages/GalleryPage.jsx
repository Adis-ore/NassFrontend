import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RiImageLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiCloseLine,
  RiMapPinLine,
  RiCalendarEventLine,
} from 'react-icons/ri'
import PageHero from '../components/shared/PageHero'
import { HERO_BG } from '../data/images'
import SectionTitle from '../components/shared/SectionTitle'
import AnimatedSection from '../components/shared/AnimatedSection'

// ─── Gallery data ─────────────────────────────────────────────────────────────
// Each photo says where it was taken and (if any) which event it is from. `eventSlug` links the
// photo to its page under /events. Managed in the admin (Gallery) once the backend is connected.
// SAMPLE DATA.
const GALLERY_ITEMS = [
  { id: 1,  title: 'NASS Week 2024 Opening Ceremony', category: 'Events', event: 'NASS Week 2024', location: 'Faculty of Science, OAU', date: 'Jul 2024' },
  { id: 2,  title: 'Science Quiz Finals — Chemistry vs Physics', category: 'Events', event: 'NASS Science Quiz Championship', eventSlug: 'nass-science-quiz-championship', location: 'Senate Building, OAU', date: 'Jun 2024' },
  { id: 3,  title: 'NASS Football Team Victory', category: 'Sports', event: 'Inter-Faculty Games 2024', location: 'OAU Sports Complex', date: 'Mar 2024' },
  { id: 4,  title: 'Athletics Day 2024', category: 'Sports', event: 'NASS Departmental Games', eventSlug: 'departmental-games-opening-ceremony', location: 'OAU Sports Complex', date: 'Jun 2024' },
  { id: 5,  title: 'Chemistry Lab Open Day', category: 'Departments', event: 'Chemistry Open Day', location: 'Department of Chemistry', date: 'May 2024' },
  { id: 6,  title: 'Geology Field Mapping Exercise', category: 'Departments', location: 'Ile-Ife outcrops', date: 'Apr 2024' },
  { id: 7,  title: 'NASS Executive Inauguration 2024', category: 'Executives', event: 'Executive Inauguration', location: 'Oduduwa Hall, OAU', date: 'Sep 2024' },
  { id: 8,  title: "President's Valedictory Address", category: 'Executives', event: 'NASS Dinner & Awards Night', eventSlug: 'nass-annual-dinner-awards-night', location: 'UITH Conference Hall, Ile-Ife', date: 'Jul 2024' },
  { id: 9,  title: 'Morning Lectures — Faculty Atrium', category: 'Campus Life', location: 'Faculty Atrium, OAU', date: 'Feb 2024' },
  { id: 10, title: 'NASS Dinner & Awards Night', category: 'Events', event: 'NASS Dinner & Awards Night', eventSlug: 'nass-annual-dinner-awards-night', location: 'UITH Conference Hall, Ile-Ife', date: 'Jul 2024' },
  { id: 11, title: 'Basketball Championship Finals', category: 'Sports', event: 'NASS Departmental Games', eventSlug: 'departmental-games-opening-ceremony', location: 'OAU Sports Complex', date: 'Jun 2024' },
  { id: 12, title: 'Biochemistry Research Showcase', category: 'Departments', event: 'Annual Science Exhibition', eventSlug: 'annual-science-exhibition', location: 'Faculty Atrium, OAU', date: 'Jul 2024' },
  { id: 13, title: 'NASS Week Closing Ceremony', category: 'Events', event: 'NASS Week 2024', location: 'Faculty of Science, OAU', date: 'Jul 2024' },
  { id: 14, title: 'Alumni Homecoming 2024', category: 'Events', event: 'NASS Alumni Meetup', eventSlug: 'nass-alumni-meetup-mentorship-fair', location: 'Great Hall, OAU', date: 'Jun 2024' },
  { id: 15, title: 'Microbiology Outreach Programme', category: 'Campus Life', event: 'Free Health Screening', location: 'Ile-Ife community', date: 'Apr 2024' },
  { id: 16, title: 'Faculty of Science Convocation Walk', category: 'Campus Life', location: 'OAU Main Campus', date: 'Dec 2024' },
  { id: 17, title: 'NASS Secretariat Open Day', category: 'Campus Life', location: 'NASS Secretariat', date: 'Oct 2024' },
  { id: 18, title: 'Zoology Field Trip', category: 'Departments', location: 'OAU Biological Garden', date: 'Nov 2024' },
]

// Inline gradient strings — avoids Tailwind purge issues with dynamic classes
const GRADIENTS = [
  'linear-gradient(135deg, rgba(242,209,9,0.30) 0%, #1C1A10 100%)',
  'linear-gradient(135deg, rgba(35,102,26,0.20) 0%, #2B2814 100%)',
  'linear-gradient(135deg, rgba(242,209,9,0.20) 0%, #1C1A10 100%)',
  'linear-gradient(135deg, rgba(242,209,9,0.20) 0%, #2B2814 100%)',
  'linear-gradient(135deg, rgba(35,102,26,0.30) 0%, #1C1A10 100%)',
  'linear-gradient(135deg, rgba(242,209,9,0.25) 0%, #2B2814 100%)',
  'linear-gradient(135deg, rgba(242,209,9,0.30) 0%, #1C1A10 100%)',
  'linear-gradient(135deg, rgba(242,209,9,0.20) 0%, #1C1A10 100%)',
  'linear-gradient(135deg, rgba(35,102,26,0.15) 0%, #2B2814 100%)',
  'linear-gradient(135deg, rgba(242,209,9,0.20) 0%, #1C1A10 100%)',
  'linear-gradient(135deg, rgba(242,209,9,0.30) 0%, #2B2814 100%)',
  'linear-gradient(135deg, rgba(35,102,26,0.25) 0%, #1C1A10 100%)',
  'linear-gradient(135deg, rgba(242,209,9,0.15) 0%, #2B2814 100%)',
  'linear-gradient(135deg, rgba(242,209,9,0.15) 0%, #1C1A10 100%)',
  'linear-gradient(135deg, rgba(35,102,26,0.20) 0%, #2B2814 100%)',
  'linear-gradient(135deg, rgba(242,209,9,0.20) 0%, #1C1A10 100%)',
  'linear-gradient(135deg, rgba(35,102,26,0.30) 0%, #2B2814 100%)',
  'linear-gradient(135deg, rgba(242,209,9,0.20) 0%, #2B2814 100%)',
]

const FILTER_TABS = ['All', 'Events', 'Sports', 'Departments', 'Executives', 'Campus Life']

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const filtered =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter)

  const openLightbox = (i) => {
    setLightboxIndex(i)
    setLightboxOpen(true)
  }

  const closeLightbox = () => setLightboxOpen(false)

  const prevItem = () =>
    setLightboxIndex((idx) => (idx - 1 + filtered.length) % filtered.length)

  const nextItem = () =>
    setLightboxIndex((idx) => (idx + 1) % filtered.length)

  const currentItem = filtered[lightboxIndex] ?? filtered[0]

  useEffect(() => {
    if (!lightboxOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowLeft') setLightboxIndex((idx) => (idx - 1 + filtered.length) % filtered.length)
      if (e.key === 'ArrowRight') setLightboxIndex((idx) => (idx + 1) % filtered.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxOpen, filtered.length])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <PageHero
        image={HERO_BG.gallery}
        title="Gallery"
        subtitle="Moments, memories, and milestones from NASS OAU."
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <div className="max-w-7xl mx-auto px-4 section-pad">
        <SectionTitle label="Visual Archive" title="Photo Gallery" />

        {/* ── Filter Tabs ───────────────────────────────────────────────── */}
        <AnimatedSection delay={0.05}>
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`font-mono text-xs uppercase tracking-wide px-4 py-2 rounded-lg border transition-all duration-200 ${
                  activeFilter === tab
                    ? 'bg-primary text-bg border-primary shadow-glow-sm'
                    : 'glass text-text-muted border-transparent hover:text-primary hover:border-primary/30'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* ── Image Grid ────────────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
          >
            {filtered.map((item, i) => {
              // Find original index within GALLERY_ITEMS for consistent gradient
              const originalIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id)
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: i * 0.04, ease: 'easeOut' }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => openLightbox(i)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(i) } }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open photo: ${item.title}${item.location ? `, ${item.location}` : ''}`}
                  className="relative rounded-xl overflow-hidden cursor-pointer group glow-border focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  style={{ aspectRatio: '1 / 1' }}
                >
                  {/* Gradient background */}
                  <div
                    className="absolute inset-0"
                    style={{ backgroundImage: GRADIENTS[originalIndex % GRADIENTS.length], backgroundColor: '#1C1A10' }}
                  />

                  {/* Placeholder icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <RiImageLine size={40} className="text-white/10" />
                  </div>

                  {/* Caption — always visible: title, event and where it was taken */}
                  <div className="absolute inset-x-0 bottom-0 p-3 pt-10 bg-gradient-to-t from-black/85 via-black/55 to-transparent">
                    <p className="text-white text-xs sm:text-sm font-semibold leading-snug line-clamp-2">{item.title}</p>
                    {item.event && (
                      <p className="flex items-center gap-1 text-gold text-[11px] mt-1 truncate">
                        <RiCalendarEventLine size={12} className="shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.event}</span>
                      </p>
                    )}
                    <p className="flex items-center gap-1 text-white/70 text-[11px] mt-0.5 truncate">
                      <RiMapPinLine size={12} className="shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.location}</span>
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="font-mono text-text-muted text-sm">No photos in this category yet.</p>
          </div>
        )}

      </div>

      {/* ── Lightbox ──────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 rounded-full p-3 bg-white/10 text-white hover:bg-white/20 hover:shadow-glow-sm transition-shadow z-10"
              aria-label="Close lightbox"
            >
              <RiCloseLine size={20} />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); prevItem() }}
              className="absolute left-2 sm:left-4 rounded-full p-3 bg-white/10 text-white hover:bg-white/20 hover:shadow-glow-sm transition-shadow z-10"
              aria-label="Previous"
            >
              <RiArrowLeftSLine size={24} />
            </button>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); nextItem() }}
              className="absolute right-2 sm:right-4 rounded-full p-3 bg-white/10 text-white hover:bg-white/20 hover:shadow-glow-sm transition-shadow z-10"
              aria-label="Next"
            >
              <RiArrowRightSLine size={24} />
            </button>

            {/* Lightbox content */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.2 }}
              className="max-w-3xl w-full mx-14 sm:mx-16"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image placeholder */}
              <div
                className="rounded-xl flex items-center justify-center"
                style={{ aspectRatio: '16 / 9', backgroundImage: GRADIENTS[((currentItem?.id ?? 1) - 1) % GRADIENTS.length], backgroundColor: '#1C1A10' }}
              >
                <RiImageLine size={80} className="text-white/15" />
              </div>

              {/* Title, event, place, date + counter */}
              <div className="mt-4 flex items-start justify-between gap-4 px-1">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-white">{currentItem?.title}</h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm">
                    {currentItem?.event && (
                      currentItem.eventSlug ? (
                        <Link to={`/events/${currentItem.eventSlug}`} className="flex items-center gap-1.5 text-gold hover:underline">
                          <RiCalendarEventLine size={15} aria-hidden="true" /> {currentItem.event}
                        </Link>
                      ) : (
                        <span className="flex items-center gap-1.5 text-gold">
                          <RiCalendarEventLine size={15} aria-hidden="true" /> {currentItem.event}
                        </span>
                      )
                    )}
                    <span className="flex items-center gap-1.5 text-white/75">
                      <RiMapPinLine size={15} aria-hidden="true" /> {currentItem?.location}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-white/50 mt-2">
                    {currentItem?.category}{currentItem?.date ? ` · ${currentItem.date}` : ''}
                  </p>
                </div>
                <span className="font-mono text-white/60 text-sm flex-shrink-0">
                  {lightboxIndex + 1} / {filtered.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
