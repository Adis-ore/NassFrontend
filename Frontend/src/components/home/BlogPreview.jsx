import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  RiCalendarLine,
  RiUserLine,
  RiArrowRightLine,
} from 'react-icons/ri'
import AnimatedSection from '../shared/AnimatedSection'
import SectionTitle from '../shared/SectionTitle'
import { BLOG_POSTS } from '../../data/posts'
import PostCover from '../blog/PostCover'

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
        <SectionTitle title="Latest from NASS" />

        {/* Always one row of three; on phones each card shows just the picture, category and a
            short, readable title (3 lines) */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6">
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
              className="glass rounded-xl overflow-hidden flex flex-col min-w-0 border border-transparent hover:border-primary/30 transition-colors group"
            >
              {/* Image placeholder */}
              <PostCover post={post} className="h-20 sm:h-32 md:h-44" iconClass="w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16" />

              {/* Content */}
              <div className="p-2.5 sm:p-4 md:p-5 flex flex-col flex-1 min-w-0">
                <span className="bg-primary/10 text-primary font-mono text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded inline-block w-fit max-w-full truncate">
                  {post.category}
                </span>

                <h3 className="font-body sm:font-display text-[13px] sm:text-sm md:text-base font-bold text-text-primary mt-1.5 sm:mt-2 leading-snug line-clamp-3 md:line-clamp-2 break-words group-hover:text-primary transition-colors">
                  {post.title}
                </h3>

                <div className="hidden md:flex gap-3 mt-2 text-text-muted text-xs">
                  <span className="flex items-center gap-1">
                    <RiCalendarLine size={13} />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <RiUserLine size={13} />
                    {post.author}
                  </span>
                </div>


                <span className="hidden md:flex text-primary text-sm items-center gap-1 mt-auto pt-3 group-hover:gap-2 transition-all duration-200 w-fit">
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
