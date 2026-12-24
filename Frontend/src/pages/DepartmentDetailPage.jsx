// Department detail page — /departments/:slug — about the department + its executives (President first)
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  RiArrowLeftLine, RiArrowRightLine, RiGraduationCapLine,
  RiStackLine,
} from 'react-icons/ri'
import PageHero from '../components/shared/PageHero'
import { departmentBg } from '../data/images'
import SectionTitle from '../components/shared/SectionTitle'
import AnimatedSection from '../components/shared/AnimatedSection'
import NotFoundPage from './NotFoundPage'
import { ExcoSection, HouseSection, HonourablesSection } from '../components/leadership/Leadership'
import { departments, getDepartment, CURRENT_SESSION } from '../data/departments'

// ─── About ────────────────────────────────────────────────────────────────────
function About({ dept }) {
  const Icon = dept.icon
  const facts = [
    { icon: RiStackLine, label: 'Division', value: dept.category },
    { icon: RiGraduationCapLine, label: 'Programme', value: dept.programme },
  ]

  return (
    <div className="grid lg:grid-cols-[1.6fr_1fr] gap-10 lg:gap-14 items-start">
      <div>
        <SectionTitle label="About the Department" title={`Studying ${dept.name}`} />
        <AnimatedSection className="space-y-4 -mt-4">
          {dept.about.map((p) => (
            <p key={p.slice(0, 24)} className="text-nass-black/70 leading-relaxed">{p}</p>
          ))}
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="mt-8">
          <p className="font-mono text-xs uppercase tracking-widest text-olive mb-3">Key areas of study</p>
          <div className="flex flex-wrap gap-2">
            {dept.focus.map((f) => (
              <span key={f} className="text-sm text-nass-black/75 bg-gold/15 border border-gold/40 rounded-full px-3.5 py-1.5">
                {f}
              </span>
            ))}
          </div>
        </AnimatedSection>
      </div>

      {/* Fact card */}
      <AnimatedSection delay={0.1} className={`glass rounded-2xl p-6 sm:p-8 bg-gradient-to-br ${dept.color}`}>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/70 border border-olive/15 flex items-center justify-center shrink-0">
            <span className="font-display text-xl font-black text-[#7A5F00]">{dept.symbol}</span>
          </div>
          <div className="min-w-0">
            <p className="font-mono text-xs text-olive">{dept.num}</p>
            <p className="font-display font-bold text-nass-black leading-tight">{dept.name}</p>
          </div>
          <Icon size={28} className="text-[#7A5F00]/60 ml-auto shrink-0" />
        </div>
        <dl className="mt-6 divide-y divide-olive/15">
          {facts.map(({ icon: FIcon, label, value }) => (
            <div key={label} className="flex items-center gap-3 py-3">
              <FIcon size={18} className="text-[#7A5F00] shrink-0" />
              <dt className="text-sm text-nass-black/50 w-24 shrink-0">{label}</dt>
              <dd className="text-sm font-semibold text-nass-black">{value}</dd>
            </div>
          ))}
        </dl>
      </AnimatedSection>
    </div>
  )
}

// ─── Prev / next ──────────────────────────────────────────────────────────────
function DeptNav({ dept }) {
  const idx = departments.findIndex((d) => d.slug === dept.slug)
  const prev = departments[(idx - 1 + departments.length) % departments.length]
  const next = departments[(idx + 1) % departments.length]

  return (
    <nav aria-label="Other departments" className="pt-10 grid grid-cols-2 sm:grid-cols-3 gap-4 items-center">
      <Link to={`/departments/${prev.slug}`} className="group flex items-center gap-2 text-sm text-nass-black/60 hover:text-[#7A5F00] transition-colors">
        <RiArrowLeftLine className="shrink-0 group-hover:-translate-x-0.5 transition-transform" />
        <span className="truncate">{prev.name}</span>
      </Link>
      <div className="hidden sm:flex justify-center">
        <Link to="/departments" className="btn-ghost">All Departments</Link>
      </div>
      <Link to={`/departments/${next.slug}`} className="group flex items-center justify-end gap-2 text-sm text-nass-black/60 hover:text-[#7A5F00] transition-colors">
        <span className="truncate">{next.name}</span>
        <RiArrowRightLine className="shrink-0 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </nav>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function DepartmentDetailPage() {
  const { slug } = useParams()
  const dept = getDepartment(slug)

  if (!dept) return <NotFoundPage />

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-bg min-h-screen"
    >
      <PageHero
        image={departmentBg(dept.slug)}
        title={dept.name}
        subtitle={dept.desc}
        breadcrumbs={[{ label: 'Departments', href: '/departments' }, { label: dept.name }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-pad">
        <About dept={dept} />
      </div>

      <div className="bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-pad">
          <ExcoSection
            unit={dept}
            excos={dept.excos}
            label={`${CURRENT_SESSION} Session`}
            title="Departmental Executives"
            subtitle={`The students leading the ${dept.name} students' association this session. Tap a card to see their profile.`}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-pad">
        <HouseSection
          leaders={dept.houseLeaders}
          subtitle={`The presiding officers of the ${dept.name} departmental house for the ${CURRENT_SESSION} session.`}
        />
        <div className="mt-20">
          <HonourablesSection
            members={dept.honourables}
            subtitle={`The ${dept.honourables.length} honourables representing ${dept.name} NASSITES in the house.`}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 border-t border-olive/15">
        <DeptNav dept={dept} />
      </div>
    </motion.div>
  )
}
