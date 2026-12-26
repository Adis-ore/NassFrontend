// "Meet Our Excos" — the faculty Vice President, President and General Secretary, side by side
// on every screen. People come from src/data/faculty.js (edited in the admin), photos included.
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { RiMailLine } from 'react-icons/ri'
import AnimatedSection from '../shared/AnimatedSection'
import SectionTitle from '../shared/SectionTitle'
import ExcoAvatar from '../departments/ExcoAvatar'
import { faculty } from '../../data/faculty'

const byRole = (role) => faculty.excos.find((p) => p.role === role)
// VP | President | General Secretary — the President sits in the middle
const executives = ['Vice President', 'President', 'General Secretary'].map(byRole).filter(Boolean)

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.14, ease: 'easeOut' },
  }),
}

function ExecCard({ exec, index }) {
  const isPresident = exec.role === 'President'

  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={cardVariants}
      whileHover={{
        y: -6,
        boxShadow: isPresident ? '0 0 32px rgba(242,209,9,0.25)' : '0 0 18px rgba(242,209,9,0.12)',
        transition: { duration: 0.25 },
      }}
      className={`glass rounded-xl h-full flex flex-col items-center text-center transition-shadow min-w-0
        ${isPresident ? 'px-2 py-4 sm:p-8 border border-primary/30 glow-border shadow-glow-sm' : 'px-2 py-3 sm:p-6'}`}
    >
      <ExcoAvatar
        person={exec}
        gradient={isPresident}
        className={`shrink-0 ${isPresident ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-12 h-12 sm:w-14 sm:h-14'}`}
        textClass={isPresident ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'}
      />

      <h3
        className={`font-body sm:font-display font-bold text-text-primary mt-2.5 sm:mt-4 leading-tight sm:leading-snug
          ${isPresident ? 'text-sm sm:text-lg' : 'text-xs sm:text-base'}`}
      >
        {exec.name}
      </h3>
      <span className="font-mono text-[9px] min-[400px]:text-[10px] sm:text-xs uppercase tracking-normal sm:tracking-widest text-primary mt-1 leading-tight">
        {exec.role}
      </span>
      <span className="text-text-muted text-[11px] sm:text-sm mt-0.5 sm:mt-1">{exec.department}</span>

      {exec.email && (
        <a
          href={`mailto:${exec.email}`}
          className="mt-2 sm:mt-4 text-text-muted hover:text-[#7A5F00] transition-colors"
          aria-label={`Email ${exec.name}`}
        >
          <RiMailLine className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
        </a>
      )}
    </motion.div>
  )
}

export default function ExecutiveSpotlight() {
  return (
    <section className="section-pad bg-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Meet Our Excos" />

        {/* One row of three on every screen: VP | President | General Secretary */}
        <div className="grid grid-cols-[1fr_1.15fr_1fr] lg:flex lg:justify-center items-center gap-2 sm:gap-4 lg:gap-6">
          {executives.map((exec, i) => (
            <div key={exec.role} className={`min-w-0 ${exec.role === 'President' ? 'lg:w-72' : 'lg:w-56'}`}>
              <ExecCard exec={exec} index={i} />
            </div>
          ))}
        </div>

        <AnimatedSection delay={0.35} className="flex justify-center mt-12">
          <Link to="/executives" className="btn-ghost">
            See All Executives
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
