import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'
import { siteConfig } from '../siteConfig'
import { t, isUrdu } from '../i18n/lang'

// The chat panel is only downloaded when someone opens it.
const ChatWidget = lazy(() => import('./ChatWidget'))

/** WhatsApp glyph (Simple Icons, CC0). */
export function WhatsAppIcon({ size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

/** wa.me link for a practice area (specialist's number if set, else the default). */
export function whatsappLink(areaTitle, situation) {
  const wa = siteConfig.whatsapp
  const area = siteConfig.practiceAreas.find((p) => p.title === areaTitle)
  const number = (area && wa.byArea?.[area.num]) || wa.number
  const topic = situation || area?.title
  const text = isUrdu
    ? `السلام علیکم، میں نے آپ کی ویب سائٹ sarmast-law.com دیکھی ہے۔${topic ? ` مجھے اس معاملے پر بات کرنی ہے: ${topic}۔` : ' مجھے قانونی مشاورت درکار ہے۔'}`
    : `Assalam-o-Alaikum, I found you on sarmast-law.com.${topic ? ` I'd like to discuss a matter: ${topic}.` : " I'd like to speak with an advocate."}`
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}

function WhatsAppPicker({ onClose }) {
  const scenarios = siteConfig.matterFinder.scenarios
  return (
    <motion.div
      role="dialog"
      aria-label={t('Chat on WhatsApp')}
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className="absolute bottom-[calc(100%+12px)] end-0 w-[min(20rem,calc(100vw-2rem))] border border-[rgba(201,168,76,0.3)] bg-[#0E0D0B]/[0.98] backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
    >
      <div className="flex items-start justify-between gap-3 px-4 pt-4 pb-3 border-b border-[rgba(201,168,76,0.15)]">
        <div>
          <p className="flex items-center gap-2 text-[0.66rem] tracking-[0.18em] uppercase text-[#25D366]">
            <WhatsAppIcon size={14} /> WhatsApp
          </p>
          <p className="mt-1.5 text-[0.84rem] leading-[1.5] text-parchment">{t('What is your matter about?')}</p>
          <p className="mt-0.5 text-[0.72rem] leading-[1.5] text-[#8A8270]">{t("We'll connect you with the right advocate.")}</p>
        </div>
        <button type="button" onClick={onClose} aria-label={t('Close')} className="shrink-0 p-1.5 -m-1 text-[#8A8270] hover:text-parchment bg-transparent border-0 cursor-pointer">
          <X size={16} />
        </button>
      </div>
      <ul className="max-h-[min(22rem,55vh)] overflow-y-auto py-1.5">
        {scenarios.map((s) => (
          <li key={s.prompt}>
            <a
              href={whatsappLink(s.area, s.prompt)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex items-center justify-between gap-3 px-4 py-2.5 min-h-[44px] no-underline text-[0.8rem] text-[#C9BFA8] hover:bg-[rgba(37,211,102,0.08)] hover:text-parchment transition-colors"
            >
              <span>{s.prompt}</span>
              <span className="text-[#25D366] opacity-70" aria-hidden="true">{isUrdu ? '←' : '→'}</span>
            </a>
          </li>
        ))}
        <li>
          <a
            href={whatsappLink(null)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center justify-between gap-3 px-4 py-2.5 min-h-[44px] no-underline text-[0.8rem] text-[#C9A84C] hover:bg-[rgba(37,211,102,0.08)] transition-colors"
          >
            <span>{t('Something else / general enquiry')}</span>
            <span className="text-[#25D366] opacity-70" aria-hidden="true">{isUrdu ? '←' : '→'}</span>
          </a>
        </li>
      </ul>
      <p className="px-4 py-2.5 border-t border-[rgba(201,168,76,0.12)] text-[0.68rem] text-[#8A8270]" dir="ltr">
        {siteConfig.whatsapp.display}
      </p>
    </motion.div>
  )
}

export default function FloatingContact() {
  const [panel, setPanel] = useState(null) // null | 'whatsapp' | 'chat'
  const [chatLoaded, setChatLoaded] = useState(false)
  const [nudge, setNudge] = useState(false)
  const reduce = useReducedMotion()
  const rootRef = useRef(null)

  // One gentle "need help?" hint per session, after the visitor has looked around.
  useEffect(() => {
    let seen = false
    try { seen = sessionStorage.getItem('sla-nudge') === '1' } catch { /* ignore */ }
    if (seen) return undefined
    const id = window.setTimeout(() => {
      setNudge(true)
      try { sessionStorage.setItem('sla-nudge', '1') } catch { /* ignore */ }
    }, 25000)
    return () => window.clearTimeout(id)
  }, [])

  // Close the WhatsApp picker on outside click / Escape.
  useEffect(() => {
    if (panel !== 'whatsapp') return undefined
    const onDown = (e) => { if (rootRef.current && !rootRef.current.contains(e.target)) setPanel(null) }
    const onKey = (e) => { if (e.key === 'Escape') setPanel(null) }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey) }
  }, [panel])

  const openChat = () => { setNudge(false); setChatLoaded(true); setPanel('chat') }
  const toggleWhatsApp = () => { setNudge(false); setPanel((p) => (p === 'whatsapp' ? null : 'whatsapp')) }

  return (
    <>
      <div
        ref={rootRef}
        className={`fixed z-[90] end-4 sm:end-6 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] sm:bottom-6 flex flex-col items-end gap-3 ${panel === 'chat' ? 'max-sm:hidden' : ''}`}
      >
        <AnimatePresence>
          {nudge && panel === null && (
            <motion.button
              type="button"
              onClick={openChat}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="max-w-[15rem] text-start px-4 py-3 border border-[rgba(201,168,76,0.35)] bg-[#0E0D0B]/95 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.5)] text-[0.8rem] leading-[1.5] text-parchment cursor-pointer"
            >
              {t('Have a question? Ask us here — or message us on WhatsApp.')}
            </motion.button>
          )}
        </AnimatePresence>

        <div className="relative">
          <AnimatePresence>{panel === 'whatsapp' && <WhatsAppPicker onClose={() => setPanel(null)} />}</AnimatePresence>
          <button
            type="button"
            onClick={toggleWhatsApp}
            aria-label={t('Chat on WhatsApp')}
            aria-expanded={panel === 'whatsapp'}
            className="group relative w-[52px] h-[52px] rounded-full flex items-center justify-center text-white bg-[#25D366] border-0 cursor-pointer shadow-[0_10px_30px_rgba(37,211,102,0.28),0_4px_14px_rgba(0,0,0,0.45)] hover:scale-105 transition-transform"
          >
            <WhatsAppIcon size={26} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => (panel === 'chat' ? setPanel(null) : openChat())}
          aria-label={panel === 'chat' ? t('Close chat') : t('Ask us a question')}
          aria-expanded={panel === 'chat'}
          className="relative w-[52px] h-[52px] rounded-full flex items-center justify-center text-[#0A0A08] border-0 cursor-pointer shadow-[0_10px_30px_rgba(201,168,76,0.25),0_4px_14px_rgba(0,0,0,0.45)] hover:scale-105 transition-transform"
          style={{ background: 'linear-gradient(135deg, #E8D49A 0%, #C9A84C 55%, #A07C30 100%)' }}
        >
          {panel === 'chat' ? <X size={22} /> : <MessageCircle size={23} strokeWidth={1.9} />}
          {!reduce && panel === null && (
            <span className="absolute inset-0 rounded-full border border-[#C9A84C] animate-ping opacity-20 pointer-events-none" style={{ animationIterationCount: 4 }} aria-hidden="true" />
          )}
        </button>
      </div>

      {chatLoaded && (
        <Suspense fallback={null}>
          <ChatWidget open={panel === 'chat'} onClose={() => setPanel(null)} />
        </Suspense>
      )}
    </>
  )
}
