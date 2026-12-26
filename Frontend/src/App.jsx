// App root — React Router setup with AnimatePresence page transitions, Navbar, Footer
import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

import Navbar from './components/shared/Navbar'
import Footer from './components/shared/Footer'
import ScrollToTop from './components/shared/ScrollToTop'
import BackToTop from './components/shared/BackToTop'
import { PageSkeleton } from './components/shared/Skeleton'

import HomePage from './pages/HomePage'

// Home loads with the first bundle; every other page is fetched on demand and
// shows a skeleton while its code downloads.
const DepartmentsPage = lazy(() => import('./pages/DepartmentsPage'))
const DepartmentDetailPage = lazy(() => import('./pages/DepartmentDetailPage'))
const BlogPage = lazy(() => import('./pages/BlogPage'))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'))
const EventsPage = lazy(() => import('./pages/EventsPage'))
const EventDetailPage = lazy(() => import('./pages/EventDetailPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ExecutivesPage = lazy(() => import('./pages/ExecutivesPage'))
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'))
const SportsPage = lazy(() => import('./pages/SportsPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const SpotlightPage = lazy(() => import('./pages/SpotlightPage'))
const AlumniPage = lazy(() => import('./pages/AlumniPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  const location = useLocation()

  return (
    <div className="flex flex-col min-h-screen bg-off-white">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 pt-16">
        <AnimatePresence mode="wait" initial={false}>
          <Suspense key={location.pathname} fallback={<PageSkeleton />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/departments" element={<DepartmentsPage />} />
            <Route path="/departments/:slug" element={<DepartmentDetailPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/events/:slug" element={<EventDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/executives" element={<ExecutivesPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/sports" element={<SportsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/spotlight" element={<SpotlightPage />} />
            <Route path="/alumni" element={<AlumniPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          </Suspense>
        </AnimatePresence>
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
