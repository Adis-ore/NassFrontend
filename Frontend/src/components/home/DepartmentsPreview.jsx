import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { RiArrowRightLine } from 'react-icons/ri'
import AnimatedSection from '../shared/AnimatedSection'
import SectionTitle from '../shared/SectionTitle'
import { departments } from '../../data/departments'
import DeptMark from '../departments/DeptMark'

const MotionLink = motion(Link)

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: 'easeOut' },
  }),
}

export default function DepartmentsPreview() {
  return (
    <section className="section-pad">
      <SectionTitle
        title="Explore the Sciences"
        subtitle="Nine departments, one community."
      />

      {/* Always 3 columns, at most 3 rows (9 departments); "View All" covers any more */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:gap-5 mt-4">
        {departments.slice(0, 9).map((dept, i) => {
          return (
            <MotionLink
              to={`/departments/${dept.slug}`}
              key={dept.slug}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={cardVariants}
              whileHover={{
                scale: 1.025,
                boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
                transition: { duration: 0.22 },
              }}
              className="glass rounded-xl px-2 py-4 min-h-[136px] sm:min-h-0 sm:p-5 lg:p-6 flex flex-col items-center justify-center sm:justify-start sm:items-start text-center sm:text-left min-w-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5F00]"
            >
              {/* Logo or icon */}
              <DeptMark dept={dept} className="w-14 h-14 sm:w-12 sm:h-12 mb-3 sm:mb-4" iconClass="w-7 h-7 sm:w-6 sm:h-6" />

              {/* Dept name */}
              <h3 className="font-body sm:font-display text-[13px] min-[400px]:text-sm sm:text-base lg:text-lg font-bold text-nass-black leading-tight sm:leading-snug break-words hyphens-auto max-w-full">
                {dept.name}
              </h3>

              {/* Category */}
              <span className="hidden sm:block font-mono text-xs text-olive uppercase tracking-wider mt-1 mb-4">
                {dept.category}
              </span>



              {/* Divider */}
              <div className="hidden sm:block w-full h-px bg-olive/15 mt-auto mb-3" />

              {/* View Department link */}
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[#7A5F00] text-sm font-semibold group-hover:gap-3 transition-all duration-200 w-fit">
                View Department
                <RiArrowRightLine size={15} />
              </span>
            </MotionLink>
          )
        })}
      </div>

      {/* View All CTA */}
      <AnimatedSection delay={0.3} className="flex justify-center mt-12">
        <Link to="/departments" className="btn-ghost">
          View All Departments
        </Link>
      </AnimatedSection>
    </section>
  )
}
