// AboutSnapshot — Two-column section: NASS photo on the left, NASS description on the right.

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { RiAwardLine, RiTeamLine, RiLightbulbLine } from 'react-icons/ri'
import AnimatedSection from '../shared/AnimatedSection'
import SectionTitle from '../shared/SectionTitle'
import AboutPhoto from '../shared/AboutPhoto'

/* ─── highlights data ─── */
const highlights = [
  {
    icon: RiAwardLine,
    iconColor: 'text-[#7A5F00]',
    bgColor: 'bg-gold/15',
    title: 'Academic Excellence',
    desc: 'Championing scholarly distinction across all science departments',
  },
  {
    icon: RiTeamLine,
    iconColor: 'text-olive',
    bgColor: 'bg-olive/10',
    title: 'Community Impact',
    desc: 'Building bridges between science and society through outreach programmes',
  },
  {
    icon: RiLightbulbLine,
    iconColor: 'text-[#7A5F00]',
    bgColor: 'bg-gold/15',
    title: 'Scientific Innovation',
    desc: 'Fostering a culture of research, discovery, and innovation',
  },
]


/* ─── Main Component ─── */
export default function AboutSnapshot() {
  return (
    <section className="section-pad">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left column — photo */}
          <AnimatedSection delay={0}>
            <AboutPhoto />
          </AnimatedSection>

          {/* Right column — text */}
          <AnimatedSection delay={0.15} className="flex flex-col gap-6">
            <SectionTitle
              label="Who We Are"
              title="The Science Vanguard of OAU"
              center={false}
            />

            <p className="text-nass-black/50 text-base leading-relaxed -mt-4">
              NASS OAU is the umbrella body of all NASSITES at Obafemi Awolowo University —
              the foremost science student association at one of Nigeria's most prestigious
              institutions. Founded on the principles of academic excellence, community impact,
              and scientific advancement, NASS unites over 2,000 NASSITES across nine departments.
            </p>

            {/* Highlight rows */}
            <div className="flex flex-col gap-4 mt-2">
              {highlights.map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.12, ease: 'easeOut' }}
                    className="flex items-start gap-3"
                  >
                    <div className={`shrink-0 w-9 h-9 rounded-lg ${item.bgColor} flex items-center justify-center`}>
                      <Icon size={18} className={item.iconColor} />
                    </div>
                    <div>
                      <p className="font-semibold text-nass-black text-sm leading-snug">
                        {item.title}
                      </p>
                      <p className="text-nass-black/50 text-sm mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Learn More link */}
            <Link
              to="/about"
              className="font-mono text-olive text-sm w-fit mt-2 hover:text-[#7A5F00] transition-all"
            >
              Learn More →
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
