// Executives page — NASS OAU faculty executives (in ranking order), faculty Leadership of the House,
// and each department's President. Data lives in src/data/faculty.js (edited in the admin).
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageHero from '../components/shared/PageHero'
import { HERO_BG } from '../data/images'
import SectionTitle from '../components/shared/SectionTitle'
import { ExcoSection, HouseSection } from '../components/leadership/Leadership'
import ExcoAvatar from '../components/departments/ExcoAvatar'
import { departments } from '../data/departments'
import { faculty } from '../data/faculty'
import { CURRENT_SESSION } from '../data/siteSettings'

const MotionLink = motion(Link)

// Each department's President (first exco in ranking order) — from the shared department data,
// so a change in the admin shows here too
const deptPresidents = departments.map((d) => ({ ...d.excos[0], dept: d.name, slug: d.slug }))

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
}

export default function ExecutivesPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-bg min-h-screen"
    >
      <PageHero
        image={HERO_BG.executives}
        title="Our Leadership"
        subtitle={`The ${CURRENT_SESSION} Executive Council and Leadership of the House of NASS OAU.`}
        breadcrumbs={[{ label: 'Executives' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-pad">
        <ExcoSection
          unit={faculty}
          excos={faculty.excos}
          label={`${CURRENT_SESSION} Session`}
          title="Faculty Executives"
          subtitle="The executive council serving NASSITES across all nine departments. Tap a card to learn more and get in touch."
        />

        <div className="mt-20">
          <HouseSection
            leaders={faculty.houseLeaders}
            subtitle="The faculty Leadership of the House oversees the NASS legislative arm and its sittings."
          />
        </div>

        <div className="mt-20">
        {/* Departmental Presidents */}
        <SectionTitle
          center
          label="Faculty Voices"
          title="Departmental Presidents"
          subtitle="Each department's President leads its executive council and represents it at NASS."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {deptPresidents.map((p, i) => (
            <MotionLink
              to={`/departments/${p.slug}`}
              key={p.slug}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ y: -2, boxShadow: '0 0 15px rgba(242,209,9,0.15)' }}
              aria-label={`${p.name}, President of ${p.dept}`}
              className="glass rounded-xl p-4 flex items-center gap-3"
            >
              <ExcoAvatar person={p} className="w-11 h-11 flex-shrink-0 text-sm" />
              <div className="min-w-0">
                <p className="text-text-primary text-sm font-semibold truncate">{p.name}</p>
                <p className="text-text-muted text-xs font-mono truncate">{p.dept}</p>
              </div>
            </MotionLink>
          ))}
        </div>
        </div>
      </div>
    </motion.div>
  )
}
