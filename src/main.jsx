import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
// Self-hosted fonts (latin subset) — no render-blocking Google Fonts request
import '@fontsource/cormorant-garamond/latin-300.css'
import '@fontsource/cormorant-garamond/latin-400.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-300-italic.css'
import '@fontsource/cormorant-garamond/latin-400-italic.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource-variable/dm-sans/opsz.css'
import '@fontsource-variable/dm-sans/opsz-italic.css'
import './index.css'
import { isUrdu, applyDocumentLanguage } from './i18n/lang'

applyDocumentLanguage()
if (isUrdu) {
  // Nastaliq is only downloaded by visitors who choose Urdu.
  import('@fontsource/noto-nastaliq-urdu/arabic-400.css')
  import('@fontsource/noto-nastaliq-urdu/arabic-600.css')
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    {/* Cookieless visitor + performance stats (Vercel dashboard → Analytics / Speed Insights) */}
    <Analytics />
    <SpeedInsights />
  </React.StrictMode>,
)
