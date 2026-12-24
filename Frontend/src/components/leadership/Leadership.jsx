// Shared leadership sections — used by department pages and the faculty Executives page.
// - ExcoSection: President card + the rest in ranking order; tap a card for the profile pop-up
// - HouseSection: leadership of the house (Speaker, Deputy Speaker, Clerk, Chief Whip)
// - HonourablesSection: members of the house
import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { RiVipCrownLine, RiMailLine } from 'react-icons/ri'
import SectionTitle from '../shared/SectionTitle'
import AnimatedSection from '../shared/AnimatedSection'
import ExcoProfile from '../departments/ExcoProfile'
import ExcoAvatar from '../departments/ExcoAvatar'
import { initials, cardLayoutId, avatarLayoutId } from '../departments/excoUtils'

// 2 per row on phones, 3 on tablets, 4 on desktop (gap-4 = 1rem)
const CARD_WIDTH = 'w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.667rem)] lg:w-[calc(25%-0.75rem)]'

const CLICKABLE =
  'cursor-pointer hover:border-[#7A5F00]/45 hover:shadow-[0_6px_24px_rgba(12,10,4,0.08)] transition-[border-color,box-shadow] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5F00] focus-visible:ring-offset-2'

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.4 } }),
}

// `unit` = { slug, name } of the department or the faculty (used for animation ids and labels)
export function ExcoSection({ unit, excos, label, title, subtitle }) {
  const [president, ...rest] = excos
  const [selected, setSelected] = useState(null)
  const close = useCallback(() => setSelected(null), [])

  return (
    <section>
      <SectionTitle center label={label} title={title} subtitle={subtitle} />

      {/* President */}
      <AnimatedSection className="flex justify-center mb-10">
        <motion.button
          type="button"
          layoutId={cardLayoutId(unit, president.role)}
          onClick={() => setSelected(president)}
          aria-label={`View profile: ${president.name}, ${president.role}`}
          style={{ borderRadius: 16 }}
          className={`glass p-8 text-center w-full max-w-sm border-gold/60 shadow-gold-sm ${CLICKABLE}`}
        >
          <div className="relative w-24 h-24 mx-auto">
            <motion.div layoutId={avatarLayoutId(unit, president.role)} className="w-24 h-24 rounded-full">
              <ExcoAvatar person={president} gradient className="w-24 h-24" textClass="text-2xl" />
            </motion.div>
            <span className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-nass-black text-gold flex items-center justify-center" aria-hidden="true">
              <RiVipCrownLine size={16} />
            </span>
          </div>
          <p className="font-mono text-xs uppercase tracking-widest text-olive mt-5">{president.role}</p>
          <h3 className="font-display text-xl font-bold text-nass-black mt-1">{president.name}</h3>
          <p className="text-sm text-nass-black/50 mt-1">{president.department || unit.name} · {president.level}</p>
        </motion.button>
      </AnimatedSection>

      {/* Everyone else, in ranking order */}
      <div className="flex flex-wrap justify-center gap-4">
        {rest.map((exco, i) => (
          <motion.div
            key={exco.role}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={cardVariants}
            className={CARD_WIDTH}
          >
            <motion.button
              type="button"
              layoutId={cardLayoutId(unit, exco.role)}
              onClick={() => setSelected(exco)}
              aria-label={`View profile: ${exco.name}, ${exco.role}`}
              style={{ borderRadius: 12 }}
              className={`glass w-full h-full p-5 text-center flex flex-col items-center ${CLICKABLE}`}
            >
              <motion.div layoutId={avatarLayoutId(unit, exco.role)} className="w-14 h-14 rounded-full">
                <ExcoAvatar person={exco} className="w-14 h-14" />
              </motion.div>
              <p className="font-mono text-[11px] uppercase tracking-wide text-olive mt-3 leading-snug min-h-[2.5em] flex items-center">
                {exco.role}
              </p>
              <p className="font-semibold text-sm text-nass-black mt-1 leading-tight">{exco.name}</p>
              <p className="text-xs text-nass-black/45 mt-1">{exco.department ? `${exco.department} · ${exco.level}` : exco.level}</p>
            </motion.button>
          </motion.div>
        ))}
      </div>

      <ExcoProfile dept={unit} person={selected} onClose={close} />
    </section>
  )
}

function HouseCard({ person, role, index }) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={cardVariants}
      className={`glass rounded-xl p-5 text-center flex flex-col items-center ${CARD_WIDTH}`}
    >
      {person.photo ? (
        <img src={person.photo} alt={person.name} className="w-14 h-14 rounded-full object-cover" />
      ) : (
        <div className="w-14 h-14 rounded-full bg-gold/25 text-[#7A5F00] flex items-center justify-center font-display font-bold">
          {initials(person.name)}
        </div>
      )}
      {role && <p className="font-mono text-[11px] uppercase tracking-wide text-olive mt-3 leading-snug">{role}</p>}
      <p className={`font-semibold text-sm text-nass-black leading-tight ${role ? 'mt-1' : 'mt-3'}`}>Hon. {person.name}</p>
      {person.department && <p className="text-xs text-nass-black/45 mt-1">{person.department}</p>}
      {person.email && (
        <a
          href={`mailto:${person.email}`}
          className="mt-2 inline-flex items-center gap-1 text-xs text-nass-black/50 hover:text-[#7A5F00] transition-colors max-w-full"
        >
          <RiMailLine size={13} className="shrink-0" />
          <span className="truncate">{person.email}</span>
        </a>
      )}
    </motion.div>
  )
}

export function HouseSection({ leaders, label = 'The House', title = 'Leadership of the House', subtitle }) {
  return (
    <section>
      <SectionTitle center label={label} title={title} subtitle={subtitle} />
      <div className="flex flex-wrap justify-center gap-4">
        {leaders.map((p, i) => <HouseCard key={p.role} person={p} role={p.role} index={i} />)}
      </div>
    </section>
  )
}

export function HonourablesSection({ members, subtitle }) {
  return (
    <section>
      <SectionTitle center label="Members of the House" title="Honourables" subtitle={subtitle} />
      <div className="flex flex-wrap justify-center gap-4">
        {members.map((p, i) => <HouseCard key={p.email || i} person={p} index={i} />)}
      </div>
    </section>
  )
}
