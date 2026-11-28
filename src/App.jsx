import { useEffect, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'

// Secondary pages load on demand so the home page downloads less up front.
const About = lazy(() => import('./pages/About'))
const Careers = lazy(() => import('./pages/Careers'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Terms = lazy(() => import('./pages/Terms'))
const Disclaimer = lazy(() => import('./pages/Disclaimer'))
const Insights = lazy(() => import('./pages/Insights'))
const Article = lazy(() => import('./pages/Article'))

function PageFallback() {
  return <div className="min-h-[70vh]" aria-busy="true" />
}

const page = (Component) => (
  <Suspense fallback={<PageFallback />}>
    <Component />
  </Suspense>
)

export default function App() {
  useEffect(() => {
    // Prevent the browser from fighting SPA / hash scroll (common jump-to-top on mobile).
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={page(About)} />
          <Route path="/careers" element={page(Careers)} />
          <Route path="/insights" element={page(Insights)} />
          <Route path="/insights/:slug" element={page(Article)} />
          <Route path="/privacy" element={page(Privacy)} />
          <Route path="/terms" element={page(Terms)} />
          <Route path="/disclaimer" element={page(Disclaimer)} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
