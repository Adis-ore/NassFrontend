import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { RiArrowRightLine } from 'react-icons/ri'

import PageHero from '../components/shared/PageHero'
import { HERO_BG } from '../data/images'
import AnimatedSection from '../components/shared/AnimatedSection'
import SectionTitle from '../components/shared/SectionTitle'
import { departments as DEPARTMENTS, CATEGORIES } from '../data/departments'

const FILTERS = ['All', ...CATEGORIES]

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.07, ease: 'easeOut' },
  }),
}

// ─── Periodic Tile Card ────────────────────────────────────────────────────────
function DeptTile({ dept, index }) {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="tile-flip w-full aspect-square max-w-[180px] mx-auto"
    >
      <Link
        to={`/departments/${dept.slug}`}
        aria-label={`View the ${dept.name} department`}
        className="tile-inner block w-full h-full rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5F00] focus-visible:ring-offset-2"
      >
        {/* Front */}
        <div className={`tile-front glass rounded-xl p-4 h-full flex flex-col justify-between bg-gradient-to-br ${dept.color}`}>
          {/* Top row */}
          <div className="flex items-center justify-between">
            <span className="font-mono text-olive text-xs">{dept.num}</span>
            <span className="w-2 h-2 bg-gold rounded-full" />
          </div>

          {/* Symbol */}
          <div className="flex-1 flex items-center justify-center">
            <span className="font-display text-5xl font-black text-[#7A5F00] text-center select-none">
              {dept.symbol}
            </span>
          </div>

          {/* Bottom — name */}
          <p className="font-mono text-nass-black/40 text-[9px] uppercase tracking-widest text-center">
            {dept.name}
          </p>
        </div>

        {/* Back */}
        <div className="tile-back rounded-xl p-4 h-full flex flex-col justify-center gap-2 bg-surface border border-olive/20">
          <p className="font-display text-sm font-bold text-nass-black text-center leading-tight">
            {dept.name}
          </p>
          <p className="font-mono text-olive text-[10px] text-center uppercase tracking-wide">
            {dept.category}
          </p>
          <p className="text-nass-black/50 text-xs text-center leading-relaxed">
            {dept.desc}
          </p>
          <p className="flex items-center justify-center gap-1 text-[#7A5F00] text-xs font-semibold mt-1">
            View department <RiArrowRightLine size={13} />
          </p>
        </div>
      </Link>
    </motion.div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function DepartmentsPage() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered =
    activeFilter === 'All'
      ? DEPARTMENTS
      : DEPARTMENTS.filter((d) => d.category === activeFilter)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <PageHero
        image={HERO_BG.departments}
        title="Our Departments"
        subtitle="Nine disciplines. One community. Infinite possibilities."
        breadcrumbs={[{ label: 'Departments' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-pad">
        <SectionTitle
          title="Explore Every Discipline"
          subtitle="Browse all nine departments under the Faculty of Science, OAU, each with its own legacy, research culture, and student community. Hover a tile for a quick look, or tap it to open the department."
        />

        {/* Filter tabs */}
        <AnimatedSection delay={0.1}>
          {/* One line on every screen; phones drop the word "Sciences" to fit */}
          <div className="flex flex-nowrap items-center justify-center gap-1.5 sm:gap-2 mb-10">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                aria-label={filter}
                className={`font-mono text-[11px] sm:text-xs uppercase tracking-wide whitespace-nowrap px-3 sm:px-4 py-2 rounded-lg border transition-all duration-200 ${
                  activeFilter === filter
                    ? 'bg-gold text-nass-black border-gold shadow-gold-sm'
                    : 'glass text-nass-black/60 border-olive/30 hover:text-olive'
                }`}
              >
                {filter.endsWith(' Sciences') ? (
                  <>
                    {filter.replace(' Sciences', '')}
                    <span className="hidden sm:inline"> Sciences</span>
                  </>
                ) : (
                  filter
                )}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Count indicator */}
        <AnimatedSection delay={0.15}>
          <p className="font-mono text-xs text-nass-black/30 text-center mb-10">
            Showing{' '}
            <span className="text-olive font-semibold">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'department' : 'departments'}
            {activeFilter !== 'All' && <span> in {activeFilter}</span>}
          </p>
        </AnimatedSection>

        {/* Grid with stagger */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
          >
            {filtered.map((dept, i) => (
              <DeptTile key={dept.slug} dept={dept} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <AnimatedSection>
            <div className="text-center py-20">
              <p className="font-mono text-nass-black/30 text-sm">
                No departments found for this category.
              </p>
            </div>
          </AnimatedSection>
        )}
      </div>
    </motion.div>
  )
}
