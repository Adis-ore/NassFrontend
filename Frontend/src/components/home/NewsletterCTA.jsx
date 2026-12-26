import { useState } from 'react'
import { motion } from 'framer-motion'
import BgImage from '../shared/BgImage'
import { HERO_BG } from '../../data/images'

export default function NewsletterCTA() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    // TODO(backend): save to the newsletter subscribers table (viewed/exported in the admin → Subscribers)
    setSubscribed(email.trim())
    setEmail('')
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-primary to-secondary">
      <BgImage src={HERO_BG.newsletter} overlay="brand" />
      {/* Dot-grid overlay */}
      <div className="dot-grid absolute inset-0 opacity-10 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 max-w-2xl mx-auto py-20 px-4 text-center text-bg"
      >
        {/* Heading */}
        <h2 className="font-display text-3xl md:text-4xl font-bold text-bg">
          Stay in the Loop
        </h2>

        {/* Subtext */}
        <p className="mt-4 text-bg/80 text-base leading-relaxed">
          NASS news and events, straight to your inbox.
        </p>

        {/* Email form / confirmation */}
        {subscribed ? (
          <p role="status" className="mt-8 bg-bg/15 border border-bg/30 rounded-lg px-4 py-3 font-semibold">
            You're subscribed! Updates will go to {subscribed}.
          </p>
        ) : (
        <form
          onSubmit={handleSubmit}
          className="flex flex-row gap-2 sm:gap-3 mt-8"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            aria-label="Email address"
            className="bg-bg/20 border border-bg/30 text-bg placeholder-bg/60 rounded-lg px-3 sm:px-4 py-3 flex-1 min-w-0 focus:outline-none focus:border-bg/60 transition-colors"
          />
          <button
            type="submit"
            className="bg-bg text-primary font-display font-bold text-xs sm:text-sm px-4 sm:px-6 py-3 rounded-lg shrink-0 hover:shadow-glow-md transition-all whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>
        )}

        {/* Privacy note */}
        <p className="text-xs opacity-70 mt-3">
          No spam. Unsubscribe anytime.
        </p>
      </motion.div>
    </section>
  )
}
