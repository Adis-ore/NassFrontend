// About page — who NASS OAU is, mission & vision, values, what NASS does, how it is run,
// the departments and the badge. Copy lives in src/data/about.js.
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  RiBookOpenLine,
  RiCalendarEventLine,
  RiFootballLine,
  RiMegaphoneLine,
  RiArticleLine,
  RiGraduationCapLine,
  RiGovernmentLine,
  RiScales3Line,
  RiBuilding2Line,
  RiDoubleQuotesL,
  RiFocus3Line,
  RiEyeLine,
  RiArrowRightLine,
  RiArrowRightUpLine,
} from 'react-icons/ri'
import PageHero from '../components/shared/PageHero'
import { HERO_BG } from '../data/images'
import SectionTitle from '../components/shared/SectionTitle'
import AnimatedSection from '../components/shared/AnimatedSection'
import AboutPhoto from '../components/shared/AboutPhoto'
import BgImage from '../components/shared/BgImage'
import { departments } from '../data/departments'
import { faculty } from '../data/faculty'
import { CURRENT_SESSION } from '../data/siteSettings'
import { MOTTO, INTRO, MISSION, VISION, VALUES, PILLARS, BADGE_PARTS } from '../data/about'

const MotionLink = motion(Link)

const PILLAR_ICONS = {
  academics: RiBookOpenLine,
  events: RiCalendarEventLine,
  sports: RiFootballLine,
  voice: RiMegaphoneLine,
  media: RiArticleLine,
  alumni: RiGraduationCapLine,
}

const rise = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' } }),
}

const president = faculty.excos[0]
const speaker = faculty.houseLeaders[0]

const STRUCTURE = [
  {
    icon: RiGovernmentLine,
    title: 'Faculty Executive Council',
    desc: `${faculty.excos.length} elected officers, led by the President, run NASS day to day: academics, finance, media, sports and socials.`,
    meta: `President: ${president.name}`,
    to: '/executives',
    cta: 'Meet the executives',
  },
  {
    icon: RiScales3Line,
    title: 'Leadership of the House',
    desc: 'The legislative arm. The Speaker, Deputy Speaker, Clerk and Chief Whip lead the honourables who make rules and hold the executive to account.',
    meta: `Speaker: Hon. ${speaker.name}`,
    to: '/executives',
    cta: 'See the House',
  },
  {
    icon: RiBuilding2Line,
    title: 'Departmental Associations',
    desc: `Each of the ${departments.length} departments has its own executives, house leadership and honourables, working under NASS.`,
    meta: `${departments.length} departments`,
    to: '/departments',
    cta: 'Browse departments',
  },
]

export default function AboutPage() {
  const stats = [
    { value: departments.length, label: 'Departments' },
    { value: '2,000+', label: 'NASSITES' },
    { value: faculty.excos.length, label: 'Faculty executives' },
    { value: CURRENT_SESSION, label: 'Current session' },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="bg-bg min-h-screen">
      <PageHero
        image={HERO_BG.about}
        title="About NASS OAU"
        subtitle="The Nigerian Association of Science Students, Obafemi Awolowo University chapter."
        breadcrumbs={[{ label: 'About' }]}
      />

      {/* ── Who we are ─────────────────────────────────────────────── */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <AnimatedSection>
            <SectionTitle label="Who We Are" title="One association for every NASSITE" />
            <div className="-mt-4 space-y-4">
              {INTRO.map((p) => (
                <p key={p.slice(0, 20)} className="text-nass-black/60 leading-relaxed">{p}</p>
              ))}
            </div>
            <blockquote className="mt-8 relative pl-6 border-l-[3px] border-gold">
              <RiDoubleQuotesL size={22} className="text-gold absolute -left-0.5 -top-7" aria-hidden="true" />
              <p className="font-display text-lg font-bold text-nass-black leading-snug">{MOTTO}</p>
              <cite className="not-italic font-mono text-xs uppercase tracking-widest text-olive mt-2 block">Our motto</cite>
            </blockquote>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <AboutPhoto />
          </AnimatedSection>
        </div>

        {/* Stats */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={rise}
                className="glass rounded-xl p-5 text-center"
              >
                <p className="font-display text-lg min-[420px]:text-2xl md:text-3xl font-bold gradient-text-gold">{s.value}</p>
                <p className="font-mono text-[11px] uppercase tracking-widest text-nass-black/50 mt-2">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission & vision ───────────────────────────────────────── */}
      <section className="section-pad bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle center label="Why We Exist" title="Mission & Vision" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatedSection>
              <article className="h-full rounded-2xl bg-nass-black text-white p-8 relative overflow-hidden">
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gold/15 blur-2xl" aria-hidden="true" />
                <div className="w-11 h-11 rounded-xl bg-gold text-nass-black flex items-center justify-center">
                  <RiFocus3Line size={22} />
                </div>
                <h3 className="font-display text-xl font-bold text-gold mt-5">Our Mission</h3>
                <p className="text-white/75 leading-relaxed mt-3 relative">{MISSION}</p>
              </article>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <article className="h-full rounded-2xl bg-gold text-nass-black p-8 relative overflow-hidden">
                <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-white/30 blur-2xl" aria-hidden="true" />
                <div className="w-11 h-11 rounded-xl bg-nass-black text-gold flex items-center justify-center">
                  <RiEyeLine size={22} />
                </div>
                <h3 className="font-display text-xl font-bold mt-5">Our Vision</h3>
                <p className="text-nass-black/80 leading-relaxed mt-3 relative">{VISION}</p>
              </article>
            </AnimatedSection>
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={rise}
                className="glass rounded-xl p-5"
              >
                <span className="font-mono text-xs text-olive">0{i + 1}</span>
                <h4 className="font-display text-base font-bold text-nass-black mt-1">{v.title}</h4>
                <p className="text-sm text-nass-black/55 leading-relaxed mt-2">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What we do ─────────────────────────────────────────────── */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle center label="What We Do" title="Serving NASSITES all session long" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PILLARS.map((p, i) => {
              const Icon = PILLAR_ICONS[p.key]
              return (
                <MotionLink
                  key={p.key}
                  to={p.to}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  variants={rise}
                  whileHover={{ y: -5 }}
                  className="glass rounded-xl p-6 flex flex-col group"
                >
                  <div className="w-11 h-11 rounded-xl bg-gold/20 text-[#7A5F00] flex items-center justify-center group-hover:bg-gold group-hover:text-nass-black transition-colors">
                    <Icon size={21} />
                  </div>
                  <h3 className="font-display text-base font-bold text-nass-black mt-4 group-hover:text-[#7A5F00] transition-colors">{p.title}</h3>
                  <p className="text-sm text-nass-black/55 leading-relaxed mt-2 flex-1">{p.desc}</p>
                  <span className="flex items-center gap-1 text-olive text-sm font-semibold mt-4 group-hover:gap-2 transition-all">
                    {p.cta} <RiArrowRightLine size={15} />
                  </span>
                </MotionLink>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── How NASS is run ────────────────────────────────────────── */}
      <section className="section-pad bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            center
            label="Our Structure"
            title="How NASS is run"
            subtitle="Like a government: an executive that acts, a house that legislates and departments that bring it close to every student."
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {STRUCTURE.map((s, i) => (
              <motion.article
                key={s.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={rise}
                className="glass rounded-2xl p-6 flex flex-col"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-nass-black text-gold flex items-center justify-center shrink-0">
                    <s.icon size={21} />
                  </div>
                  <h3 className="font-display text-base font-bold text-nass-black leading-snug">{s.title}</h3>
                </div>
                <p className="text-sm text-nass-black/60 leading-relaxed mt-4 flex-1">{s.desc}</p>
                <p className="font-mono text-xs text-olive mt-4">{s.meta}</p>
                <Link to={s.to} className="btn-ghost !inline-flex items-center justify-center gap-1.5 text-xs mt-5">
                  {s.cta} <RiArrowRightLine size={14} />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Departments ────────────────────────────────────────────── */}
      <section className="section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle center label="Our Departments" title={`${departments.length} departments, one faculty`} />
          <AnimatedSection className="flex flex-wrap justify-center gap-3">
            {departments.map((d) => (
              <Link
                key={d.slug}
                to={`/departments/${d.slug}`}
                className="glass rounded-full pl-2 pr-4 py-2 flex items-center gap-2.5 hover:border-[#7A5F00]/40 group transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-gold/25 text-[#7A5F00] font-mono text-xs font-bold flex items-center justify-center">
                  {d.symbol}
                </span>
                <span className="text-sm font-semibold text-nass-black group-hover:text-[#7A5F00] transition-colors">{d.name}</span>
                <RiArrowRightUpLine size={14} className="text-nass-black/30 group-hover:text-[#7A5F00] transition-colors" aria-hidden="true" />
              </Link>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ── The badge ──────────────────────────────────────────────── */}
      <section className="section-pad bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-10 lg:gap-16 items-center">
          <AnimatedSection className="flex justify-center">
            <motion.img
              src="/images/nass-logo.png"
              alt="The NASS OAU badge"
              width="256"
              height="256"
              className="w-56 h-56 sm:w-64 sm:h-64 rounded-full shadow-[0_12px_48px_rgba(28,26,16,0.18)]"
              initial={{ rotate: -8, scale: 0.9, opacity: 0 }}
              whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            />
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <SectionTitle label="Our Badge" title="What the NASS badge stands for" />
            <dl className="-mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {BADGE_PARTS.map((b) => (
                <div key={b.title} className="border-l-2 border-gold pl-4">
                  <dt className="font-semibold text-nass-black text-sm">{b.title}</dt>
                  <dd className="text-sm text-nass-black/55 leading-relaxed mt-1">{b.desc}</dd>
                </div>
              ))}
            </dl>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Get involved ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-nass-black">
        <BgImage src={HERO_BG.getInvolved} overlay="dark" />
        <div className="absolute inset-0 dot-grid opacity-10" aria-hidden="true" />
        <AnimatedSection className="relative max-w-3xl mx-auto px-4 py-20 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-gold/80">Get involved</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-3">You are already a NASSITE</h2>
          <p className="text-white/65 mt-4 leading-relaxed">
            Come to an event, grab past questions from the NASS App, or reach out to your departmental
            executives. NASS works best when every science student takes part.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
            <Link to="/events" className="btn-gold !inline-flex items-center gap-2">
              Upcoming events <RiArrowRightLine size={16} />
            </Link>
            <Link to="/resources" className="inline-flex items-center gap-2 rounded-lg border border-white/25 text-white px-6 py-3 text-sm font-display font-bold uppercase tracking-wide hover:border-gold hover:text-gold transition-colors">
              Get the NASS App
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 text-white/70 hover:text-gold text-sm px-4 py-3 transition-colors">
              Contact us
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </motion.div>
  )
}
