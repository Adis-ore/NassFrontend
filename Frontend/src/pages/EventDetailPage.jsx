// Event page — /events/:slug. Opened from the home "Upcoming Events" cards and the Events page.
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  RiCalendarLine,
  RiTimeLine,
  RiMapPinLine,
  RiTicket2Line,
  RiCalendarEventLine,
  RiLinkM,
  RiCheckLine,
  RiArrowLeftLine,
  RiArrowRightSLine,
} from 'react-icons/ri'
import PageHero from '../components/shared/PageHero'
import { HERO_BG } from '../data/images'
import AnimatedSection from '../components/shared/AnimatedSection'
import NotFoundPage from './NotFoundPage'
import { EVENTS, MONTH_NAMES, TYPE_BADGE, getEvent } from '../data/events'
import EventCover from '../components/events/EventCover'

const MONTH_INDEX = Object.keys(MONTH_NAMES)

// "10:00 AM" + day/month/year -> Date (local time)
function eventStart(e) {
  const [, h, m, ap] = e.time.match(/(\d+):(\d+)\s*(AM|PM)/i) || [null, '0', '0', 'AM']
  let hours = Number(h) % 12
  if (ap.toUpperCase() === 'PM') hours += 12
  return new Date(Number(e.year), MONTH_INDEX.indexOf(e.month), Number(e.day), hours, Number(m))
}

// Download an .ics file so the event can be added to any calendar app (assumes 2 hours long)
function downloadIcs(e) {
  const pad = (n) => String(n).padStart(2, '0')
  const fmt = (d) =>
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`
  const esc = (v) => v.replace(/[\\,;]/g, (c) => `\\${c}`).replace(/\n/g, '\\n')
  const start = eventStart(e)
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000)
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//NASS OAU//Events//EN',
    'BEGIN:VEVENT',
    `UID:${e.slug}@nass-oau`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${esc(e.name)}`,
    `LOCATION:${esc(e.location)}`,
    `DESCRIPTION:${esc(e.desc)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: `${e.slug}.ics` })
  a.click()
  URL.revokeObjectURL(url)
}

function Fact({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
        <Icon size={17} />
      </div>
      <div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-text-muted">{label}</p>
        <p className="text-text-primary text-sm font-semibold mt-0.5">{children}</p>
      </div>
    </div>
  )
}

export default function EventDetailPage() {
  const { slug } = useParams()
  const [copied, setCopied] = useState(false)
  const event = getEvent(slug)
  if (!event) return <NotFoundPage />

  const date = eventStart(event).toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  })
  const others = EVENTS.filter((e) => e.slug !== slug).slice(0, 3)

  const copyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="bg-bg min-h-screen">
      <PageHero
        image={event.image ? [event.image, HERO_BG.events] : HERO_BG.events}
        title={event.name}
        subtitle={`${event.day} ${MONTH_NAMES[event.month]} ${event.year} · ${event.location}`}
        breadcrumbs={[{ label: 'Events', href: '/events' }, { label: event.name }]}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8">
          {/* About */}
          <AnimatedSection>
            {/* The full poster / flyer, uncropped */}
            {event.image && (
              <EventCover
                event={event}
                className="w-full aspect-[16/10] rounded-2xl border border-border mb-6"
                imgClassName="object-contain"
              />
            )}
            <span className={`font-mono text-xs uppercase px-2 py-0.5 rounded border ${TYPE_BADGE[event.type] ?? ''}`}>
              {event.type}
            </span>
            <h2 className="font-display text-2xl font-bold text-text-primary mt-4">About this event</h2>
            <p className="text-text-muted leading-relaxed mt-3">{event.desc}</p>

            <Link to="/events" className="inline-flex items-center gap-1.5 text-primary text-sm mt-8 hover:gap-2.5 transition-all">
              <RiArrowLeftLine size={15} /> All events
            </Link>
          </AnimatedSection>

          {/* Details + actions */}
          <AnimatedSection delay={0.1}>
            <div className="glass rounded-2xl p-6 flex flex-col gap-5">
              <Fact icon={RiCalendarLine} label="Date">{date}</Fact>
              <Fact icon={RiTimeLine} label="Time">{event.time}</Fact>
              <Fact icon={RiMapPinLine} label="Venue">{event.location}</Fact>

              <div className="flex flex-col gap-2 pt-2 border-t border-border">
                {event.ticketUrl && (
                  <a
                    href={event.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold !inline-flex items-center justify-center gap-2"
                  >
                    <RiTicket2Line size={17} /> Get Tickets
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => downloadIcs(event)}
                  className="btn-ghost !inline-flex items-center justify-center gap-2 text-sm"
                >
                  <RiCalendarEventLine size={16} /> Add to Calendar
                </button>
                <button
                  type="button"
                  onClick={copyLink}
                  className="inline-flex items-center justify-center gap-2 text-sm text-text-muted hover:text-primary transition-colors py-1"
                >
                  {copied ? <RiCheckLine size={15} className="text-primary" /> : <RiLinkM size={15} />}
                  {copied ? 'Link copied' : 'Copy link'}
                </button>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* More events */}
        <AnimatedSection className="mt-16">
          <h3 className="font-display text-lg font-bold text-text-primary mb-4">More upcoming events</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {others.map((e) => (
              <Link
                key={e.slug}
                to={`/events/${e.slug}`}
                className="glass rounded-xl p-4 flex items-center gap-4 border border-transparent hover:border-primary/30 transition-colors group"
              >
                <div className="text-center flex-shrink-0 min-w-[44px]">
                  <div className="gradient-text font-display text-2xl font-bold leading-none">{e.day}</div>
                  <div className="font-mono text-[11px] text-text-muted uppercase mt-1">{e.month}</div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-text-primary text-sm font-semibold line-clamp-2 group-hover:text-primary transition-colors">{e.name}</p>
                  <p className="font-mono text-xs text-text-muted mt-0.5">{e.time}</p>
                </div>
                <RiArrowRightSLine size={18} className="text-text-muted group-hover:text-primary flex-shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </motion.div>
  )
}
