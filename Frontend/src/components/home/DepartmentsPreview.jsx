import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { RiArrowRightLine } from 'react-icons/ri'
import AnimatedSection from '../shared/AnimatedSection'
import SectionTitle from '../shared/SectionTitle'
import { departments } from '../../data/departments'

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
        label="Our Departments"
        title="Explore the Sciences"
        subtitle="Nine distinguished departments united by a passion for scientific excellence and discovery."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
        {departments.map((dept, i) => {
          const Icon = dept.icon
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
              className="glass rounded-xl p-6 flex flex-col group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A5F00]"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center shrink-0 mb-4 group-hover:bg-gold/25 transition-colors duration-300">
                <Icon size={24} className="text-[#7A5F00]" />
              </div>

              {/* Dept name */}
              <h3 className="font-display text-lg font-bold text-nass-black leading-snug">
                {dept.name}
              </h3>

              {/* Category */}
              <span className="font-mono text-xs text-olive uppercase tracking-wider mt-1">
                {dept.category}
              </span>

              {/* Description */}
              <p className="text-sm text-nass-black/50 mt-2 leading-relaxed flex-1">
                {dept.short}
              </p>


              {/* Divider */}
              <div className="w-full h-px bg-olive/15 mt-4 mb-3" />

              {/* View Department link */}
              <span className="inline-flex items-center gap-1.5 text-[#7A5F00] text-sm font-semibold group-hover:gap-3 transition-all duration-200 w-fit">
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
