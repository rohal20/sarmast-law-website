import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Phone, X, MapPin, Loader2, CheckCircle2 } from 'lucide-react'
import { siteConfig } from '../siteConfig'
import { t, isUrdu, LANG } from '../i18n/lang'

const SEP = isUrdu ? '، ' : ', '
import { whatsappLink, WhatsAppIcon } from './FloatingContact'

const STORE_KEY = 'sla-chat'
const c = siteConfig
const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(c.location.mapQuery)}`
const telHref = `tel:${c.contact.phoneE164}`

const greeting = () => ({
  role: 'assistant',
  content: t("Assalam-o-Alaikum! I'm the website assistant for Sarmast Law Associates. I can tell you about our practice areas, arrange a consultation, or share our office details."),
  note: t("I can't give legal advice, and please don't share sensitive details here."),
  actions: 'main',
})

// ── Canned answers (instant, free, always accurate to the site) ────────────
function cannedAnswer(topic, area) {
  switch (topic) {
    case 'areas':
      return { role: 'assistant', content: t('We handle these areas. Tap one to learn more:'), actions: 'areas' }
    case 'area':
      return {
        role: 'assistant',
        content: `${area.title} — ${area.desc}`,
        actions: 'area',
        area: area.title,
      }
    case 'hours':
      return {
        role: 'assistant',
        content: `${t('Our office:')} ${c.location.addressLines.join(SEP)}.\n${t('Hours:')} ${c.contact.hours}.\n${t('Phone:')} ${c.contact.phoneDisplay}`,
        actions: 'contact',
      }
    case 'fees':
      return {
        role: 'assistant',
        content: t('Fees depend on the nature of your matter and are explained clearly at your first consultation, before any work begins.'),
        actions: 'book',
      }
    case 'fallback':
    default:
      return {
        role: 'assistant',
        content: t("Thanks — the best next step is a short consultation. Leave your name and number and an advocate will call you within 24 hours, or choose an option below."),
        actions: 'main',
      }
  }
}

// Very small keyword router for guided mode (no AI configured).
function guessTopic(text) {
  const s = text.toLowerCase()
  if (/(fee|fees|charge|cost|price|kitn|پیس|فیس|خرچ)/.test(s)) return { topic: 'fees' }
  if (/(hour|open|time|timing|address|where|location|office|map|direction|اوقات|پتہ|دفتر|کہاں)/.test(s)) return { topic: 'hours' }
  const area = c.practiceAreas.find((p) => {
    const words = [p.title, p.titleEn].filter(Boolean).map((w) => w.toLowerCase().split(/[\s&,]+/)[0])
    return words.some((w) => w.length > 2 && s.includes(w))
  })
  if (area) return { topic: 'area', area }
  if (/(nab|نیب)/.test(s)) return { topic: 'area', area: c.practiceAreas.find((p) => p.num === '10') }
  if (/(tax|fbr|ٹیکس)/.test(s)) return { topic: 'area', area: c.practiceAreas.find((p) => p.num === '01') }
  return { topic: 'fallback' }
}

function loadStored() {
  try {
    const raw = sessionStorage.getItem(STORE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed.lang === LANG && Array.isArray(parsed.messages) ? parsed : null
  } catch { return null }
}

export default function ChatWidget({ open, onClose }) {
  const stored = useMemo(loadStored, [])
  const [messages, setMessages] = useState(stored?.messages || [greeting()])
  const [submitted, setSubmitted] = useState(Boolean(stored?.submitted))
  const [mode, setMode] = useState('loading') // loading | ai | guided
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [formArea, setFormArea] = useState('')
  const listRef = useRef(null)
  const inputRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    let alive = true
    fetch('/api/chat', { method: 'GET' })
      .then((r) => (r.ok ? r.json() : { ai: false }))
      .then((j) => alive && setMode(j.ai ? 'ai' : 'guided'))
      .catch(() => alive && setMode('guided'))
    return () => { alive = false }
  }, [])

  useEffect(() => {
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify({ lang: LANG, messages: messages.slice(-40), submitted })) } catch { /* ignore */ }
    const el = listRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [messages, submitted, formOpen])

  useEffect(() => {
    if (!open) return undefined
    const id = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 250)
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => { window.clearTimeout(id); document.removeEventListener('keydown', onKey) }
  }, [open, onClose])

  const push = (...msgs) => setMessages((m) => [...m, ...msgs])

  const ask = (label, answer) => push({ role: 'user', content: label }, answer)

  const openForm = (areaTitle = '') => {
    setFormArea(areaTitle)
    setFormOpen(true)
  }

  async function send(text) {
    const content = text.trim()
    if (!content || busy) return
    setInput('')
    const userMsg = { role: 'user', content }
    if (mode !== 'ai') {
      const g = guessTopic(content)
      push(userMsg, cannedAnswer(g.topic, g.area))
      return
    }
    const history = [...messages, userMsg]
    setMessages(history)
    setBusy(true)
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'chat',
          lang: LANG,
          messages: history.map(({ role, content: body }) => ({ role, content: body })),
        }),
      })
      const j = await r.json().catch(() => ({}))
      if (r.ok && j.reply) {
        push({ role: 'assistant', content: j.reply, actions: j.submitted ? 'done' : undefined })
        if (j.submitted) setSubmitted(true)
      } else if (r.status === 503) {
        setMode('guided')
        const g = guessTopic(content)
        push(cannedAnswer(g.topic, g.area))
      } else {
        push({ role: 'assistant', content: t('Sorry, I could not answer just now. You can call or WhatsApp us, or leave your details.'), actions: 'contact' })
      }
    } catch {
      push({ role: 'assistant', content: t('Sorry, I could not answer just now. You can call or WhatsApp us, or leave your details.'), actions: 'contact' })
    } finally {
      setBusy(false)
    }
  }

  const Chip = ({ onClick, href, children, tone = 'gold', external }) => {
    const cls = `inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] text-[0.74rem] leading-[1.3] border transition-colors no-underline cursor-pointer bg-transparent ${
      tone === 'green'
        ? 'border-[rgba(37,211,102,0.4)] text-[#5BE38D] hover:bg-[rgba(37,211,102,0.08)]'
        : 'border-[rgba(201,168,76,0.35)] text-[#E8D49A] hover:bg-[rgba(201,168,76,0.08)] hover:border-[#C9A84C]'
    }`
    return href ? (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
    ) : (
      <button type="button" onClick={onClick} className={cls}>{children}</button>
    )
  }

  const renderActions = (m) => {
    switch (m.actions) {
      case 'main':
        return (
          <>
            <Chip onClick={() => openForm()}>{t('Book a consultation')}</Chip>
            <Chip onClick={() => ask(t('Practice areas'), cannedAnswer('areas'))}>{t('Practice areas')}</Chip>
            <Chip onClick={() => ask(t('Office hours & location'), cannedAnswer('hours'))}>{t('Office hours & location')}</Chip>
            <Chip onClick={() => ask(t('Fees'), cannedAnswer('fees'))}>{t('Fees')}</Chip>
            <Chip href={whatsappLink(null)} tone="green" external><WhatsAppIcon size={13} /> WhatsApp</Chip>
          </>
        )
      case 'areas':
        return c.practiceAreas.map((p) => (
          <Chip key={p.num} onClick={() => ask(p.title, cannedAnswer('area', p))}>{p.title}</Chip>
        ))
      case 'area':
        return (
          <>
            <Chip onClick={() => openForm(m.area)}>{t('Book a consultation')}</Chip>
            <Chip href={whatsappLink(m.area)} tone="green" external><WhatsAppIcon size={13} /> {t('WhatsApp a specialist')}</Chip>
          </>
        )
      case 'contact':
        return (
          <>
            <Chip href={directionsHref} external><MapPin size={13} /> {t('Get directions')}</Chip>
            <Chip href={telHref}><Phone size={13} /> {t('Call')}</Chip>
            <Chip href={whatsappLink(null)} tone="green" external><WhatsAppIcon size={13} /> WhatsApp</Chip>
            {!submitted && <Chip onClick={() => openForm()}>{t('Book a consultation')}</Chip>}
          </>
        )
      case 'book':
        return !submitted && <Chip onClick={() => openForm()}>{t('Book a consultation')}</Chip>
      default:
        return null
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="false"
          aria-label={t('Chat with Sarmast Law Associates')}
          initial={{ opacity: 0, y: 16, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.985 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed z-[95] inset-0 sm:inset-auto sm:end-[92px] sm:bottom-6 sm:w-[380px] sm:h-[min(600px,calc(100vh-7rem))] flex flex-col bg-[#0C0B09] sm:border sm:border-[rgba(201,168,76,0.3)] shadow-[0_30px_80px_rgba(0,0,0,0.65)] pt-[env(safe-area-inset-top,0px)] sm:pt-0"
        >
          {/* Header */}
          <div className="relative flex items-center gap-3 px-4 py-3.5 border-b border-[rgba(201,168,76,0.2)] bg-[#111110]">
            <div className="absolute top-0 inset-x-0 h-[2px]" style={{ background: 'linear-gradient(90deg,#A07C30,#C9A84C,#E8C97A,#C9A84C,#A07C30)' }} />
            <div className="w-9 h-9 shrink-0 flex items-center justify-center border border-[rgba(201,168,76,0.45)] text-[#C9A84C] font-display text-lg" lang="en">S</div>
            <div className="min-w-0 flex-1">
              <p className="text-[0.86rem] text-parchment leading-tight truncate" lang="en">Sarmast Law Associates</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[0.68rem] text-[#8A8270] leading-tight">
                <span className={`w-1.5 h-1.5 rounded-full ${mode === 'loading' ? 'bg-[#8A8270]' : 'bg-[#2CB9A8]'}`} aria-hidden="true" />
                {mode === 'ai' ? t('Website assistant · replies instantly') : t('Website assistant · advocates reply within 24 hours')}
              </p>
            </div>
            <a href={telHref} aria-label={t('Call')} className="p-2 text-[#A89F8C] hover:text-[#C9A84C] transition-colors"><Phone size={17} /></a>
            <button type="button" onClick={onClose} aria-label={t('Close chat')} className="p-2 -me-1 text-[#A89F8C] hover:text-parchment bg-transparent border-0 cursor-pointer"><X size={19} /></button>
          </div>

          {/* Messages */}
          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4 overscroll-contain" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'flex justify-end' : ''}>
                {m.role === 'user' ? (
                  <p className="max-w-[85%] px-3.5 py-2 text-[0.84rem] leading-[1.6] text-[#0A0A08] bg-[#D9BE72] whitespace-pre-line break-words">{m.content}</p>
                ) : (
                  <div className="max-w-[92%]">
                    <p className="px-3.5 py-2.5 text-[0.84rem] leading-[1.7] text-[#D8D0C0] bg-[#16150F] border border-[rgba(201,168,76,0.14)] whitespace-pre-line break-words">{m.content}</p>
                    {m.note && <p className="mt-1.5 px-1 text-[0.7rem] leading-[1.5] text-[#8A8270]">{m.note}</p>}
                    {m.actions && i === messages.length - 1 && !formOpen && (
                      <div className="mt-2.5 flex flex-wrap gap-2">{renderActions(m)}</div>
                    )}
                  </div>
                )}
              </div>
            ))}
            {busy && (
              <div className="flex items-center gap-2 text-[0.74rem] text-[#8A8270]"><Loader2 size={14} className="animate-spin" /> {t('Typing…')}</div>
            )}
            {formOpen && (
              <LeadForm
                defaultArea={formArea}
                transcript={messages}
                onCancel={() => setFormOpen(false)}
                onDone={() => {
                  setFormOpen(false)
                  setSubmitted(true)
                  push({ role: 'assistant', content: t('Thank you — your request has been sent. An advocate will contact you within 24 hours. For anything urgent, please call or WhatsApp us.'), actions: 'done' })
                }}
              />
            )}
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => { e.preventDefault(); send(input) }}
            className="flex items-end gap-2 px-3 py-3 border-t border-[rgba(201,168,76,0.18)] bg-[#0E0D0B] pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] sm:pb-3"
          >
            <label htmlFor="sla-chat-input" className="sr-only">{t('Type your message')}</label>
            <textarea
              id="sla-chat-input"
              ref={inputRef}
              rows={1}
              value={input}
              maxLength={1000}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) } }}
              placeholder={t('Type your question…')}
              className="flex-1 resize-none max-h-28 bg-[#141310] border border-[rgba(201,168,76,0.2)] focus:border-[#C9A84C] outline-none px-3 py-2.5 text-[0.86rem] leading-[1.5] text-parchment placeholder:text-[#6F6858]"
            />
            <button
              type="submit"
              disabled={!input.trim() || busy}
              aria-label={t('Send')}
              className="shrink-0 w-10 h-10 flex items-center justify-center bg-[#C9A84C] text-[#0A0A08] border-0 cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed transition-opacity"
            >
              <ArrowUp size={18} />
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function LeadForm({ defaultArea, transcript, onCancel, onDone }) {
  const [f, setF] = useState({ name: '', phone: '', email: '', area: defaultArea || '', message: '', website: '' })
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    const digits = f.phone.replace(/\D/g, '')
    if (!f.name.trim()) return setError(t('Please enter your name.'))
    if (digits.length < 10 || digits.length > 15) return setError(t('Please enter a valid phone number.'))
    setError('')
    setSending(true)
    const area = c.practiceAreas.find((p) => p.title === f.area)
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'lead',
          lang: LANG,
          lead: { ...f, area: area ? area.titleEn : f.area || 'Not specified' },
          transcript: transcript.map(({ role, content }) => ({ role, content })),
        }),
      })
      if (!r.ok) throw new Error('send')
      onDone()
    } catch {
      setError(t('Could not send right now. Please call or WhatsApp us instead.'))
    } finally {
      setSending(false)
    }
  }

  const field = 'w-full bg-[#141310] border border-[rgba(201,168,76,0.2)] focus:border-[#C9A84C] outline-none px-3 py-2 text-[0.84rem] text-parchment placeholder:text-[#6F6858]'
  return (
    <form onSubmit={submit} className="border border-[rgba(201,168,76,0.3)] bg-[#111110] p-4 space-y-2.5" noValidate>
      <p className="text-[0.66rem] tracking-[0.18em] uppercase text-[#C9A84C]">{t('Request a consultation')}</p>
      <input className={field} value={f.name} onChange={set('name')} placeholder={t('Full name')} autoComplete="name" aria-label={t('Full name')} />
      <input className={field} value={f.phone} onChange={set('phone')} placeholder={t('Phone / WhatsApp number')} inputMode="tel" autoComplete="tel" aria-label={t('Phone / WhatsApp number')} dir="ltr" />
      <input className={field} value={f.email} onChange={set('email')} placeholder={t('Email (optional)')} type="email" autoComplete="email" aria-label={t('Email (optional)')} dir="ltr" />
      <select className={field} value={f.area} onChange={set('area')} aria-label={t('Practice area')}>
        <option value="">{t('Practice area (optional)')}</option>
        {c.practiceAreas.map((p) => <option key={p.num} value={p.title}>{p.title}</option>)}
      </select>
      <textarea className={`${field} resize-none`} rows={2} value={f.message} onChange={set('message')} placeholder={t('Briefly, what is it about? (no sensitive details)')} aria-label={t('Briefly, what is it about? (no sensitive details)')} maxLength={600} />
      <input type="text" name="website" value={f.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {error && <p className="text-[0.74rem] text-[#E8A08A]" role="alert">{error}</p>}
      <div className="flex items-center gap-2 pt-1">
        <button type="submit" disabled={sending} className="btn-gold !px-4 !py-2 inline-flex items-center gap-2 disabled:opacity-60">
          {sending ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle2 size={14} />} {t('Send request')}
        </button>
        <button type="button" onClick={onCancel} className="px-3 py-2 text-[0.72rem] text-[#8A8270] hover:text-parchment bg-transparent border-0 cursor-pointer">{t('Cancel')}</button>
      </div>
    </form>
  )
}
