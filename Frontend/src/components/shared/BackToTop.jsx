// Floating "back to top" button — appears after scrolling down, smooth-scrolls to the top
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiArrowUpLine } from 'react-icons/ri'

const SHOW_AFTER_PX = 500

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          title="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-40 w-12 h-12 rounded-full bg-gold text-nass-black flex items-center justify-center shadow-lg hover:shadow-gold-md hover:-translate-y-0.5 transition-[box-shadow,transform] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-2"
        >
          <RiArrowUpLine size={22} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
