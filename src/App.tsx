import { lazy, Suspense, useEffect, useRef } from 'react'
import { MotionConfig, useReducedMotion } from 'motion/react'
import { Route, Routes, useLocation } from 'react-router'
import Lenis from 'lenis'
import Home from './pages/Home'
import Footer from './Footer'

// Inner pages load on demand so the home page ships less JavaScript.
const DevicesPage = lazy(() => import('./pages/DevicesPage'))
const CommunityPage = lazy(() => import('./pages/CommunityPage'))
const SciencePage = lazy(() => import('./pages/SciencePage'))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'))
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'))
const FaqPage = lazy(() => import('./pages/FaqPage'))
const DownloadPage = lazy(() => import('./pages/DownloadPage'))
const BlogPage = lazy(() => import('./pages/BlogPage'))
const PostPage = lazy(() => import('./pages/PostPage'))
import './App.css'
import './Layout.css'

export default function App() {
  const lenis = useSmoothScroll()
  return (
    <MotionConfig reducedMotion="user">
      <ScrollOnNavigate lenis={lenis} />
      <main className="page">
        <Suspense fallback={<div className="page-loading" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/devices" element={<DevicesPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/science" element={<SciencePage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/download" element={<DownloadPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<PostPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
    </MotionConfig>
  )
}

/** Lenis inertial scrolling; skipped entirely when the visitor prefers reduced motion. */
function useSmoothScroll() {
  const reduce = useReducedMotion()
  const ref = useRef<Lenis | null>(null)
  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.12 })
    ref.current = lenis
    return () => {
      lenis.destroy()
      ref.current = null
    }
  }, [reduce])
  return ref
}

/** New page: start at the top. A link with a hash (e.g. /#how): glide to that section once it renders. */
function ScrollOnNavigate({ lenis }: { lenis: React.RefObject<Lenis | null> }) {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      if (lenis.current) lenis.current.scrollTo(0, { immediate: true })
      else window.scrollTo(0, 0)
      return
    }
    // Lazy pages mount after navigation, so poll briefly until the target exists.
    let tries = 0
    const t = setInterval(() => {
      const el = document.getElementById(hash.slice(1))
      if (!el && ++tries < 25) return
      clearInterval(t)
      if (!el) return
      if (lenis.current) lenis.current.scrollTo(el, { offset: -12 })
      else el.scrollIntoView({ block: 'start' })
    }, 80)
    return () => clearInterval(t)
  }, [pathname, hash, lenis])
  return null
}
