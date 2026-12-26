// AboutSnapshot — Two-column section: NASS photo on the left, NASS description on the right,
// side by side on every screen size.

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ExcellenceIcon, CommunityIcon, InnovationIcon } from '../illustrations/HighlightIcons'
import AnimatedSection from '../shared/AnimatedSection'
import AboutPhoto from '../shared/AboutPhoto'

/* ─── highlights data ─── */
const highlights = [
  {
    icon: ExcellenceIcon,
    title: 'Academic Excellence',
  },
  {
    icon: CommunityIcon,
    title: 'Community Impact',
  },
  {
    icon: InnovationIcon,
    title: 'Scientific Innovation',
  },
]


/* ─── Main Component ─── */
// Layout (CSS grid areas):
//   phones/tablets:  title over everything · photo | text · the three highlights in one row
//   desktop:         title over everything · photo | text with the highlights row under it
export default function AboutSnapshot() {
  return (
    <section className="section-pad">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="grid grid-cols-[3fr_2fr] sm:grid-cols-2 gap-x-3 sm:gap-x-8 lg:gap-x-16 gap-y-5 sm:gap-y-8 items-center
            [grid-template-areas:'title_title'_'photo_text'_'hl_hl'_'cta_cta']
            lg:[grid-template-areas:'title_title'_'photo_text'_'photo_hl']"
        >
          {/* Title — one line, spanning the photo and the text */}
          <AnimatedSection delay={0} className="[grid-area:title] min-w-0">
            <h2 className="font-display text-[clamp(0.8rem,4.6vw,2.25rem)] font-bold text-nass-black leading-tight whitespace-nowrap">
              The Voice of Every NASSITE
            </h2>
            <div className="mt-2 sm:mt-4 h-[3px] w-10 sm:w-16 bg-gradient-to-r from-gold to-yellow-500 rounded-full" />
          </AnimatedSection>

          {/* Photo */}
          <AnimatedSection delay={0.05} className="[grid-area:photo] lg:self-start">
            <AboutPhoto className="aspect-square" />
          </AnimatedSection>

          {/* Text */}
          <AnimatedSection delay={0.15} className="[grid-area:text] flex flex-col gap-3 sm:gap-5 min-w-0 lg:self-end">
            <p className="text-nass-black/60 text-xs sm:text-sm lg:text-base leading-relaxed">
              The umbrella body of over 2,000 NASSITES across nine departments at Obafemi Awolowo University.
              {/* Tablets and desktop have room for more */}
              <span className="hidden sm:inline">
                {' '}We champion academic excellence, give every science student a voice before the faculty
                and the university, and bring the departments together through NASS Week, the departmental
                games, outreach and research events.
              </span>
            </p>
            <p className="hidden lg:block text-nass-black/60 text-base leading-relaxed">
              Whether you study Biochemistry or Statistics, NASS is your home on campus: a place to learn,
              lead, compete and connect with the scientists before and after you.
            </p>

            <Link to="/about" className="max-sm:!hidden btn-gold w-fit !text-xs !px-6 !py-3 whitespace-nowrap">
              Learn More →
            </Link>
          </AnimatedSection>

          {/* Highlights — one row of three */}
          <div className="[grid-area:hl] grid grid-cols-3 gap-2 sm:gap-4 lg:self-start">
            {highlights.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.12, ease: 'easeOut' }}
                  className="glass rounded-xl p-2.5 sm:p-4 flex flex-col items-center text-center gap-1.5 sm:gap-2 min-w-0"
                >
                  <Icon className="w-9 h-9 sm:w-12 sm:h-12 shrink-0" />
                  <p className="font-semibold text-nass-black text-[11px] sm:text-sm leading-tight">
                    {item.title}
                  </p>
                </motion.div>
              )
            })}
          </div>

          {/* Phones: Learn More gets its own row under the highlights */}
          <Link to="/about" className="sm:!hidden [grid-area:cta] justify-self-center btn-gold !text-[11px] !px-6 !py-2.5 whitespace-nowrap">
            Learn More →
          </Link>
        </div>
      </div>
    </section>
  )
}
