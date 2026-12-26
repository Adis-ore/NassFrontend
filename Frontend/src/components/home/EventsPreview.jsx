import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  RiMapPinLine,
  RiTimeLine,
  RiTicket2Line,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiArrowRightLine,
} from 'react-icons/ri'
import AnimatedSection from '../shared/AnimatedSection'
import SectionTitle from '../shared/SectionTitle'
import { EVENTS } from '../../data/events'
import EventCover from '../events/EventCover'

const MotionLink = motion(Link)

const typeBadge = {
  Academic: 'bg-primary/10 text-primary border border-primary/20',
  Sports: 'bg-gold/20 text-nass-black border border-gold/50',
  Social: 'bg-secondary/10 text-secondary border border-secondary/20',
  Cultural: 'bg-nass-black/5 text-nass-black border border-nass-black/20',
}

const upcoming = EVENTS.slice(0, 6)

function ScrollButton({ dir, disabled, onClick }) {
  const Icon = dir === 'left' ? RiArrowLeftSLine : RiArrowRightSLine
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === 'left' ? 'Scroll events left' : 'Scroll events right'}
      className="w-10 h-10 rounded-full glass border border-border flex items-center justify-center text-text-primary hover:text-primary hover:border-primary/40 disabled:opacity-30 disabled:pointer-events-none transition-all"
    >
      <Icon size={20} />
    </button>
  )
}

export default function EventsPreview() {
  const rowRef = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  // Track whether the row can scroll further in each direction
  useEffect(() => {
    const row = rowRef.current
    if (!row) return
    const update = () =>
      setEdges({
        start: row.scrollLeft <= 4,
        end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 4,
      })
    update()
    row.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      row.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const scrollBy = (dir) => {
    const row = rowRef.current
    if (row) row.scrollBy({ left: dir * Math.max(row.clientWidth * 0.8, 280), behavior: 'smooth' })
  }

  return (
    <section className="section-pad bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <SectionTitle title="Upcoming Events" />
          <div className="hidden sm:flex items-center gap-2 mb-12">
            <ScrollButton dir="left" disabled={edges.start} onClick={() => scrollBy(-1)} />
            <ScrollButton dir="right" disabled={edges.end} onClick={() => scrollBy(1)} />
          </div>
        </div>

        {/* Horizontally scrollable row — swipe on mobile, arrows on desktop */}
        <AnimatedSection delay={0.1}>
          <div
            ref={rowRef}
            className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {upcoming.map((event) => (
              <MotionLink
                key={event.slug}
                to={`/events/${event.slug}`}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="glass rounded-xl p-5 w-[260px] flex flex-col shrink-0 snap-start border border-transparent hover:border-primary/30 transition-colors group overflow-hidden"
              >
                {/* Picture (or placeholder) across the top of the card */}
                <EventCover event={event} className="-mx-5 -mt-5 mb-4 h-32" />

                {/* Date block */}
                <div className="flex items-start justify-between">
                  <div className="flex flex-col leading-none">
                    <span className="font-display text-3xl font-bold gradient-text">{event.day}</span>
                    <span className="font-mono text-xs text-text-muted uppercase tracking-widest mt-0.5">
                      {event.month}
                    </span>
                  </div>
                  {event.ticketUrl && (
                    <span className="flex items-center gap-1 font-mono text-[11px] text-[#7A5F00] bg-gold/15 border border-gold/30 rounded px-1.5 py-0.5">
                      <RiTicket2Line size={12} /> Tickets
                    </span>
                  )}
                </div>

                {/* Event name */}
                <h3 className="font-display text-sm font-bold text-text-primary mt-3 leading-snug group-hover:text-primary transition-colors">
                  {event.name}
                </h3>

                {/* Type badge */}
                <span className={`font-mono text-xs px-2 py-0.5 rounded w-fit mt-2 ${typeBadge[event.type] ?? ''}`}>
                  {event.type}
                </span>

                {/* Meta */}
                <div className="flex flex-col gap-1 mt-3 flex-1">
                  <span className="flex items-center gap-1.5 text-text-muted text-xs">
                    <RiMapPinLine size={13} className="shrink-0" />
                    {event.location}
                  </span>
                  <span className="flex items-center gap-1.5 text-text-muted text-xs">
                    <RiTimeLine size={13} className="shrink-0" />
                    {event.time}
                  </span>
                </div>

                <span className="flex items-center gap-1 text-primary text-xs font-semibold mt-4 group-hover:gap-2 transition-all">
                  View details <RiArrowRightLine size={14} />
                </span>
              </MotionLink>
            ))}

            {/* End-of-row card to the full list */}
            <Link
              to="/events"
              className="rounded-xl border-2 border-dashed border-border w-[200px] shrink-0 snap-start flex flex-col items-center justify-center gap-2 text-text-muted hover:text-primary hover:border-primary/40 transition-colors p-5 text-center"
            >
              <RiArrowRightLine size={24} />
              <span className="font-display text-sm font-bold">See all events</span>
            </Link>
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection delay={0.3} className="flex justify-center mt-10">
          <Link to="/events" className="btn-ghost">
            View All Events
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
