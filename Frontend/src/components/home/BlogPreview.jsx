import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  RiArticleLine,
  RiCalendarLine,
  RiUserLine,
  RiArrowRightLine,
} from 'react-icons/ri'
import AnimatedSection from '../shared/AnimatedSection'
import SectionTitle from '../shared/SectionTitle'
import { BLOG_POSTS } from '../../data/posts'

const posts = BLOG_POSTS.slice(0, 3)
const MotionLink = motion(Link)

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.12, ease: 'easeOut' },
  }),
}

export default function BlogPreview() {
  return (
    <section className="section-pad bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle label="Latest Updates" title="Latest from NASS" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <MotionLink
              to={`/blog/${post.slug}`}
              key={post.slug}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="glass rounded-xl overflow-hidden flex flex-col border border-transparent hover:border-primary/30 transition-colors group"
            >
              {/* Image placeholder */}
              <div className="bg-gradient-to-br from-surface to-card h-44 flex items-center justify-center shrink-0">
                <RiArticleLine
                  size={64}
                  className="text-primary/20 blur-[2px]"
                />
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <span className="bg-primary/10 text-primary font-mono text-xs px-2 py-0.5 rounded inline-block w-fit">
                  {post.category}
                </span>

                <h3 className="font-display text-base font-bold text-text-primary mt-2 leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>

                <div className="flex gap-3 mt-2 text-text-muted text-xs">
                  <span className="flex items-center gap-1">
                    <RiCalendarLine size={13} />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <RiUserLine size={13} />
                    {post.author}
                  </span>
                </div>

                <p className="text-sm text-text-muted mt-2 line-clamp-2 flex-1">
                  {post.excerpt}
                </p>

                <span className="text-primary text-sm flex items-center gap-1 mt-3 group-hover:gap-2 transition-all duration-200 w-fit">
                  Read More <RiArrowRightLine size={15} />
                </span>
              </div>
            </MotionLink>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection delay={0.3} className="flex justify-center mt-12">
          <Link to="/blog" className="btn-ghost">
            View All Posts
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
