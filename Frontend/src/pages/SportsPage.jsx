// Sports page — built entirely from the sports data managed in the admin (Sports):
// each sport's record against other faculties, its team, results and fixtures, plus the
// Departmental Games table and fixtures.
import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiTrophyLine, RiTeamLine, RiCalendarLine, RiMapPinLine, RiTimeLine, RiMedalLine } from 'react-icons/ri'
import PageHero from '../components/shared/PageHero'
import SectionTitle from '../components/shared/SectionTitle'
import AnimatedSection from '../components/shared/AnimatedSection'
import SportIcon from '../components/shared/SportIcon'
import { HERO_BG, HERO_CREDITS } from '../data/images'
import { SPORTS, MATCHES, SEASON } from '../data/sports'
import { CURRENT_SESSION } from '../data/siteSettings'
import { departments } from '../data/departments'
import {
  isHeadToHead, outcome, sides, placingLabel, teamStats, departmentalStandings, results, fixtures, formatTime, PLACINGS,
} from '../lib/sports'

const DEPARTMENT_NAMES = departments.map((d) => d.name)
const visibleSports = SPORTS.filter((s) => s.visible)
const sportName = (id) => SPORTS.find((s) => s.id === id)?.name || ''

const shortDate = (iso) => new Date(`${iso}T00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
const initials = (name) => name.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase()

const OUTCOME_STYLE = {
  W: 'bg-olive/10 text-olive',
  D: 'bg-gold/20 text-[#7A5F00]',
  L: 'bg-red-50 text-red-700',
}
const MEDAL_STYLE = { 1: 'bg-gold/30 text-[#7A5F00]', 2: 'bg-surface-2 text-nass-black/70', 3: 'bg-[#E8C9A8]/60 text-[#7A4A1A]', 0: 'bg-surface text-nass-black/50' }

function FixtureList({ list, showSport = false, empty }) {
  if (list.length === 0) return <p className="font-mono text-xs text-text-muted">{empty}</p>
  return (
    <div className="flex flex-col gap-3">
      {list.map((f) => {
        const [a, b] = sides(f)
        return (
          <div key={f.id} className="glass rounded-lg p-3">
            {showSport && <p className="font-mono text-[11px] uppercase tracking-wide text-olive mb-1">{sportName(f.sportId)}{f.stage ? ` · ${f.stage}` : ''}</p>}
            <p className="text-text-primary text-sm font-semibold mb-1">
              {f.competition === 'departmental' ? `${a} vs ${b}` : `vs ${b}`}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-text-muted">
              <span className="flex items-center gap-1"><RiCalendarLine size={11} />{shortDate(f.date)}</span>
              {f.time && <span className="flex items-center gap-1"><RiTimeLine size={11} />{formatTime(f.time)}</span>}
              {f.venue && <span className="flex items-center gap-1"><RiMapPinLine size={11} />{f.venue}</span>}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function SportPanel({ sport }) {
  const stats = teamStats(sport, MATCHES)
  const recent = results(MATCHES, sport.id, 'inter-faculty').slice(0, 6)
  const upcoming = fixtures(MATCHES, sport.id, 'inter-faculty')
  const h2h = isHeadToHead(sport)

  return (
    <>
      {/* Sport header */}
      <div className="glass rounded-2xl p-6 flex items-center gap-4 mb-6">
        <SportIcon icon={sport.icon} size={40} className="text-primary flex-shrink-0" />
        <div>
          <h2 className="font-display text-2xl font-bold text-text-primary">{sport.name}</h2>
          <span className="font-mono text-xs text-text-muted uppercase tracking-widest">{CURRENT_SESSION} season · vs other faculties</span>
        </div>
      </div>

      {/* Stats */}
      <div className={`grid gap-3 mb-8 ${stats.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3 md:grid-cols-6'}`}>
        {stats.map((s) => (
          <div key={s.key} className="glass rounded-xl p-3 text-center">
            <div className="gradient-text font-display text-xl font-bold">{s.value}</div>
            <div className="text-text-muted text-xs font-mono mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-10">
        {/* Team */}
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <RiTeamLine className="text-primary" size={18} />
            <h3 className="font-display text-base font-bold text-text-primary">Team</h3>
          </div>
          {sport.roster.length === 0 ? (
            <p className="font-mono text-xs text-text-muted">The team will be announced soon.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {sport.roster.map((p) => (
                <div key={p.id} className="glass rounded-lg p-3 flex items-center gap-3">
                  <div className="w-9 h-9 bg-primary/20 text-primary rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">{initials(p.name)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-text-primary text-sm font-semibold truncate">{p.name}</div>
                    <div className="flex items-center gap-2 min-w-0">
                      {p.position && <span className="font-mono text-xs text-text-muted truncate">{p.position}</span>}
                      {p.position && <span className="text-text-muted/40 text-xs">·</span>}
                      <span className="text-text-muted text-xs truncate">{p.department}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-6 min-w-0">
          {/* Results */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              {h2h ? <RiTrophyLine className="text-primary" size={18} /> : <RiMedalLine className="text-primary" size={18} />}
              <h3 className="font-display text-base font-bold text-text-primary">Recent Results</h3>
            </div>
            {recent.length === 0 ? (
              <p className="font-mono text-xs text-text-muted">No results yet this season.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left font-mono text-xs text-text-muted pb-2 pr-3">Date</th>
                      <th className="text-left font-mono text-xs text-text-muted pb-2 pr-3">{h2h ? 'Opponent' : 'Event'}</th>
                      <th className="text-left font-mono text-xs text-text-muted pb-2 pr-3">{h2h ? 'Score' : 'Finish'}</th>
                      {h2h && <th className="text-left font-mono text-xs text-text-muted pb-2">Result</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {recent.map((r) => {
                      const o = outcome(r)
                      return (
                        <tr key={r.id} className="border-b border-border/60 last:border-0">
                          <td className="py-2 pr-3 font-mono text-xs text-text-muted whitespace-nowrap">{shortDate(r.date)}</td>
                          <td className="py-2 pr-3 text-text-primary text-xs">{r.opponent}</td>
                          {h2h ? (
                            <>
                              <td className="py-2 pr-3 font-mono text-xs text-text-primary whitespace-nowrap">{r.scoreA}–{r.scoreB}</td>
                              <td className="py-2"><span className={`font-mono text-xs font-bold rounded px-1.5 py-0.5 ${OUTCOME_STYLE[o]}`}>{o}</span></td>
                            </>
                          ) : (
                            <td className="py-2">
                              <span className={`font-mono text-xs font-bold rounded px-1.5 py-0.5 whitespace-nowrap ${MEDAL_STYLE[Number(r.placing)] || MEDAL_STYLE[0]}`}>
                                {PLACINGS.find((p) => p.value === Number(r.placing))?.medal || placingLabel(r.placing)}
                              </span>
                            </td>
                          )}
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Fixtures */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <RiCalendarLine className="text-primary" size={18} />
              <h3 className="font-display text-base font-bold text-text-primary">Upcoming Fixtures</h3>
            </div>
            <FixtureList list={upcoming} empty="No upcoming fixtures scheduled." />
          </div>
        </div>
      </div>
    </>
  )
}

function DepartmentalGames() {
  const h2hSports = SPORTS.filter((s) => s.visible && isHeadToHead(s))
  const [sportId, setSportId] = useState('')
  const table = useMemo(() => departmentalStandings(DEPARTMENT_NAMES, SPORTS.filter((s) => s.visible), MATCHES, SEASON, sportId || null), [sportId])
  const latest = results(MATCHES, sportId || null, 'departmental').filter((m) => h2hSports.some((s) => s.id === m.sportId)).slice(0, 5)
  const next = fixtures(MATCHES, sportId || null, 'departmental').filter((m) => h2hSports.some((s) => s.id === m.sportId)).slice(0, 5)

  return (
    <AnimatedSection delay={0.1}>
      <SectionTitle
        label="Departmental Games"
        title="Departmental Games Table"
        subtitle={`NASS departments competing against each other. Win ${SEASON.pointsForWin} points, draw ${SEASON.pointsForDraw}.`}
      />

      <div className="flex flex-wrap gap-2 mb-5">
        {[{ id: '', name: 'All sports' }, ...h2hSports].map((s) => (
          <button
            key={s.id || 'all'}
            onClick={() => setSportId(s.id)}
            className={`font-mono text-xs uppercase tracking-wide px-3 py-1.5 rounded-lg border transition-all ${
              sportId === s.id ? 'bg-primary text-bg border-primary' : 'glass text-text-muted border-transparent hover:text-primary hover:border-primary/30'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-6">
        <div className="glass rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-surface border-b border-border">
                  <th className="text-left font-mono text-xs text-text-muted px-4 py-3">#</th>
                  <th className="text-left font-mono text-xs text-text-muted px-4 py-3">Department</th>
                  {['P', 'W', 'D', 'L', 'Pts'].map((h) => <th key={h} className="text-center font-mono text-xs text-text-muted px-3 py-3">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {table.map((r, i) => (
                  <tr key={r.department} className={`border-b border-border/60 last:border-0 ${i % 2 === 0 ? 'bg-card/30' : ''}`}>
                    <td className="px-4 py-3">
                      {r.rank === 1 && r.pts > 0
                        ? <span className="gradient-text font-display font-bold">{r.rank}</span>
                        : <span className="font-mono text-xs text-text-muted">{r.rank}</span>}
                    </td>
                    <td className="px-4 py-3 text-text-primary font-semibold text-sm whitespace-nowrap">{r.department}</td>
                    <td className="px-3 py-3 text-center font-mono text-xs text-text-muted">{r.p}</td>
                    <td className="px-3 py-3 text-center font-mono text-xs text-olive">{r.w}</td>
                    <td className="px-3 py-3 text-center font-mono text-xs text-[#7A5F00]">{r.d}</td>
                    <td className="px-3 py-3 text-center font-mono text-xs text-red-700">{r.l}</td>
                    <td className="px-3 py-3 text-center font-mono text-xs font-bold text-text-primary">{r.pts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col gap-6 min-w-0">
          <div className="glass rounded-2xl p-6">
            <h3 className="font-display text-base font-bold text-text-primary mb-4 flex items-center gap-2"><RiTrophyLine className="text-primary" size={18} /> Latest Results</h3>
            {latest.length === 0 ? (
              <p className="font-mono text-xs text-text-muted">No results yet.</p>
            ) : (
              <ul className="flex flex-col gap-2.5">
                {latest.map((m) => {
                  const o = outcome(m)
                  return (
                    <li key={m.id} className="text-sm">
                      <p className="font-mono text-[11px] uppercase tracking-wide text-olive">{sportName(m.sportId)} · {shortDate(m.date)}</p>
                      <p className="text-text-primary">
                        <span className={o === 'W' ? 'font-bold' : ''}>{m.teamA}</span>
                        <span className="font-mono font-bold mx-2">{m.scoreA}–{m.scoreB}</span>
                        <span className={o === 'L' ? 'font-bold' : ''}>{m.teamB}</span>
                      </p>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
          <div className="glass rounded-2xl p-6">
            <h3 className="font-display text-base font-bold text-text-primary mb-4 flex items-center gap-2"><RiCalendarLine className="text-primary" size={18} /> Next Games</h3>
            <FixtureList list={next} showSport empty="No games scheduled." />
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}

export default function SportsPage() {
  const [activeId, setActiveId] = useState(visibleSports[0]?.id)
  const sport = visibleSports.find((s) => s.id === activeId) || visibleSports[0]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <PageHero
        image={HERO_BG.sports}
        imageCredit={HERO_CREDITS.sports}
        title="NASS Sports"
        subtitle={SEASON.intro}
        breadcrumbs={[{ label: 'Sports' }]}
      />

      <div className="max-w-7xl mx-auto px-4 section-pad">
        {visibleSports.length === 0 ? (
          <p className="text-center font-mono text-sm text-text-muted">Sports will be posted here soon.</p>
        ) : (
          <>
            <AnimatedSection delay={0.05}>
              <div className="flex flex-row gap-2 overflow-x-auto pb-1 mb-8 no-scrollbar" role="tablist" aria-label="Sports">
                {visibleSports.map((s) => (
                  <button
                    key={s.id}
                    role="tab"
                    aria-selected={sport.id === s.id}
                    onClick={() => setActiveId(s.id)}
                    className={`font-mono text-xs uppercase tracking-wide px-4 py-2 rounded-lg border whitespace-nowrap transition-all duration-200 flex-shrink-0 flex items-center gap-1.5 ${
                      sport.id === s.id ? 'bg-primary text-bg border-primary shadow-glow-sm' : 'glass text-text-muted border-transparent hover:text-primary hover:border-primary/30'
                    }`}
                  >
                    <SportIcon icon={s.icon} size={14} /> {s.name}
                  </button>
                ))}
              </div>
            </AnimatedSection>

            <AnimatePresence mode="wait">
              <motion.div key={sport.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                <SportPanel sport={sport} />
              </motion.div>
            </AnimatePresence>

            <DepartmentalGames />
          </>
        )}
      </div>
    </motion.div>
  )
}
