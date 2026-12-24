// Resets scroll to the top whenever the route (pathname) changes
import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    // 'instant' overrides the global `scroll-behavior: smooth` so the new page opens at the top
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return null
}
