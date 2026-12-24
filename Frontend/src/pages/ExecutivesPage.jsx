// Executives page — NASS OAU faculty executives (in ranking order), faculty Leadership of the House,
// and the departmental representatives. Data lives in src/data/faculty.js (edited in the admin).
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageHero from '../components/shared/PageHero'
import { HERO_BG } from '../data/images'
import SectionTitle from '../components/shared/SectionTitle'
import { ExcoSection, HouseSection } from '../components/leadership/Leadership'
import { departments } from '../data/departments'
import { faculty } from '../data/faculty'
import { CURRENT_SESSION } from '../data/siteSettings'

const MotionLink = motion(Link)

// One NASS rep per department — names come from the shared department data (A–Z)
const deptReps = departments.map((d) => ({
  initials: d.rep.split(' ').map((p) => p[0]).join('').slice(0, 2),
  name: d.rep,
  dept: d.name,
  slug: d.slug,
}))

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
        {/* Departmental Representatives */}
        <SectionTitle center label="Faculty Voices" title="Departmental Representatives" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {deptReps.map((rep, i) => (
            <MotionLink
              to={`/departments/${rep.slug}`}
              key={rep.slug}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ y: -2, boxShadow: '0 0 15px rgba(242,209,9,0.15)' }}
              className="glass rounded-xl p-4 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
                {rep.initials}
              </div>
              <div className="min-w-0">
                <p className="text-text-primary text-sm font-semibold truncate">{rep.name}</p>
                <p className="text-text-muted text-xs font-mono truncate">{rep.dept}</p>
              </div>
            </MotionLink>
          ))}
        </div>
        </div>
      </div>
    </motion.div>
  )
}
