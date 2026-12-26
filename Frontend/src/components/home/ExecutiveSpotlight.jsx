// "Meet Our Excos" — the faculty Vice President, President and General Secretary, side by side
// on every screen. People come from src/data/faculty.js (edited in the admin), photos included.
import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import AnimatedSection from '../shared/AnimatedSection'
import SectionTitle from '../shared/SectionTitle'
import ExcoAvatar from '../departments/ExcoAvatar'
import ExcoProfile from '../departments/ExcoProfile'
import { cardLayoutId, avatarLayoutId } from '../departments/excoUtils'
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

// The card itself is the button: tapping it expands into the exco's profile pop-up (same one as
// the Executives page), where their email and phone live.
function ExecCard({ exec, index, onOpen }) {
  const isPresident = exec.role === 'President'

  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={cardVariants}
      className="h-full"
    >
      <motion.button
        type="button"
        layoutId={cardLayoutId(faculty, exec.role)}
        onClick={() => onOpen(exec)}
        aria-label={`View profile: ${exec.name}, ${exec.role}`}
        style={{ borderRadius: 12 }}
        className={`glass w-full h-full flex flex-col items-center text-center min-w-0 cursor-pointer
          hover:-translate-y-1 hover:shadow-[0_6px_24px_rgba(12,10,4,0.10)] transition-[transform,box-shadow] duration-200
          focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5F00] focus-visible:ring-offset-2
          ${isPresident ? 'px-2 py-4 sm:p-8 border border-primary/30 glow-border shadow-glow-sm' : 'px-2 py-3 sm:p-6'}`}
      >
        <motion.div
          layoutId={avatarLayoutId(faculty, exec.role)}
          className={`rounded-full shrink-0 ${isPresident ? 'w-20 h-20 min-[400px]:w-24 min-[400px]:h-24 sm:w-32 sm:h-32' : 'w-16 h-16 min-[400px]:w-20 min-[400px]:h-20 sm:w-24 sm:h-24'}`}
        >
          <ExcoAvatar
            person={exec}
            gradient={isPresident}
            className={isPresident ? 'w-20 h-20 min-[400px]:w-24 min-[400px]:h-24 sm:w-32 sm:h-32' : 'w-16 h-16 min-[400px]:w-20 min-[400px]:h-20 sm:w-24 sm:h-24'}
            textClass={isPresident ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-2xl'}
          />
        </motion.div>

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
      </motion.button>
    </motion.div>
  )
}

export default function ExecutiveSpotlight() {
  const [selected, setSelected] = useState(null)
  const close = useCallback(() => setSelected(null), [])

  return (
    <section className="section-pad bg-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Meet Our Excos" />

        {/* One row of three on every screen: VP | President | General Secretary */}
        <div className="grid grid-cols-[1fr_1.15fr_1fr] lg:flex lg:justify-center items-center gap-2 sm:gap-4 lg:gap-6">
          {executives.map((exec, i) => (
            <div key={exec.role} className={`min-w-0 ${exec.role === 'President' ? 'lg:w-72' : 'lg:w-56'}`}>
              <ExecCard exec={exec} index={i} onOpen={setSelected} />
            </div>
          ))}
        </div>

        <ExcoProfile dept={faculty} person={selected} onClose={close} />

        <AnimatedSection delay={0.35} className="flex justify-center mt-12">
          <Link to="/executives" className="btn-ghost">
            See All Executives
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
