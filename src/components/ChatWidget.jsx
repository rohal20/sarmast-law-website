import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Phone, X, MapPin, Scale, CalendarCheck, Landmark, Receipt, RotateCcw, Check } from 'lucide-react'
import { siteConfig } from '../siteConfig'
import { t, isUrdu, LANG } from '../i18n/lang'
import { whatsappLink, WhatsAppIcon, ConciergeSeal } from './FloatingContact'

// "Legal Concierge" chat panel. Instant answers from site content, a
// conversational intake that files a "brief" with the firm, and — when the
// server has an AI key — free-form answers from Claude.

const STORE_KEY = 'sla-concierge'
const c = siteConfig
const SEP = isUrdu ? '، ' : ', '
const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(c.location.mapQuery)}`
const telHref = `tel:${c.contact.phoneE164}`
const newRef = () => `SLA-${Math.random().toString(36).slice(2, 7).toUpperCase()}`

// ── Canned answers (instant, free, always accurate to the site) ────────────
function answer(topic, area) {
  switch (topic) {
    case 'areas':
      return { role: 'assistant', content: t('These are the areas our advocates practise in. Choose one for a short overview:'), kind: 'areas' }
    case 'area':
      return { role: 'assistant', content: area.desc, kind: 'area', data: { num: area.num, title: area.title } }
    case 'hours':
      return {
        role: 'assistant',
        content: `${c.location.addressLines.join(SEP)}\n${c.contact.hours}\n${c.contact.phoneDisplay}`,
        kind: 'visit',
      }
    case 'fees':
      return {
        role: 'assistant',
        content: t('Fees depend on the nature of your matter and are explained clearly at your first consultation, before any work begins.'),
        actions: 'book',
      }
    default:
      return {
        role: 'assistant',
        content: t("Thanks — the best next step is a short consultation. Leave your name and number and an advocate will call you within 24 hours, or choose an option below."),
        actions: 'main',
      }
  }
}

function guessTopic(text) {
  const s = text.toLowerCase()
  if (/(fee|fees|charge|cost|price|kitn|فیس|خرچ)/.test(s)) return { topic: 'fees' }
  if (/(hour|open|time|timing|address|where|location|office|map|direction|اوقات|پتہ|دفتر|کہاں)/.test(s)) return { topic: 'hours' }
  if (/(book|appointment|consult|meet|call me|ملاقات|مشاورت|وقت)/.test(s)) return { topic: 'book' }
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
    const parsed = JSON.parse(sessionStorage.getItem(STORE_KEY) || 'null')
    return parsed && parsed.lang === LANG && Array.isArray(parsed.messages) ? parsed : null
  } catch { return null }
}

// ── Small presentational pieces ───────────────────────────────────────────
function Diamonds() {
  return (
    <span className="inline-flex items-center gap-1.5 ps-1" aria-label={t('Typing…')}>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="block w-1.5 h-1.5 rotate-45 bg-[#C9A84C]"
          animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.1, 0.8] }}
          transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.18 }}
        />
      ))}
    </span>
  )
}

function ScalesWatermark() {
  return (
    <svg viewBox="0 0 200 200" className="pointer-events-none absolute -bottom-10 -end-10 w-72 h-72 text-[#C9A84C] opacity-[0.045]" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M100 30v130M70 160h60M100 44l-58 14m58-14 58 14" />
        <circle cx="100" cy="30" r="6" />
        <path d="M42 58 22 108h40zM158 58l-20 50h40z" />
        <path d="M18 108c0 12 48 12 48 0M134 108c0 12 48 12 48 0" />
      </g>
    </svg>
  )
}

function Chip({ onClick, href, children, tone = 'gold', external }) {
  const cls = `inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] text-[0.74rem] leading-[1.3] border transition-colors no-underline cursor-pointer bg-transparent ${
    tone === 'green'
      ? 'border-[rgba(37,211,102,0.4)] text-[#5BE38D] hover:bg-[rgba(37,211,102,0.08)]'
      : tone === 'muted'
        ? 'border-[rgba(138,130,112,0.35)] text-[#A89F8C] hover:text-parchment hover:border-[rgba(201,168,76,0.4)]'
        : 'border-[rgba(201,168,76,0.35)] text-[#E8D49A] hover:bg-[rgba(201,168,76,0.08)] hover:border-[#C9A84C]'
  }`
  return href
    ? <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
    : <button type="button" onClick={onClick} className={cls}>{children}</button>
}

export default function ChatWidget({ open, onClose }) {
  const stored = useMemo(loadStored, [])
  const [messages, setMessages] = useState(stored?.messages || [])
  const [filedRef, setFiledRef] = useState(stored?.filedRef || null)
  const [mode, setMode] = useState('loading') // loading | ai | guided
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [intake, setIntake] = useState(null) // { step, data }
  const listRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    let alive = true
    fetch('/api/chat')
      .then((r) => (r.ok ? r.json() : { ai: false }))
      .then((j) => alive && setMode(j.ai ? 'ai' : 'guided'))
      .catch(() => alive && setMode('guided'))
    return () => { alive = false }
  }, [])

  useEffect(() => {
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify({ lang: LANG, messages: messages.slice(-40), filedRef })) } catch { /* ignore */ }
    const el = listRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [messages, filedRef, busy])

  useEffect(() => {
    if (!open) return undefined
    const id = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 280)
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => { window.clearTimeout(id); document.removeEventListener('keydown', onKey) }
  }, [open, onClose])

  const push = (...msgs) => setMessages((m) => [...m, ...msgs])
  const say = (content, extra = {}) => ({ role: 'assistant', content, ...extra })
  const ask = (label, reply) => push({ role: 'user', content: label }, reply)

  // ── Conversational intake ("file a brief") ──────────────────────────────
  const startIntake = (areaTitle = '') => {
    setIntake({ step: 'name', data: { area: areaTitle } })
    push(say(t("Certainly. I'll prepare a short brief for our advocates. First, may I have your full name?"), { actions: 'cancel' }))
  }
  const bookNow = (areaTitle = '') => { push({ role: 'user', content: t('Book a consultation') }); startIntake(areaTitle) }

  const intakeArea = (title, label) => {
    push({ role: 'user', content: label || title || t('Not sure') }, say(t('In a sentence or two, what is it about? Please avoid sensitive details.'), { actions: 'cancel' }))
    setIntake((cur) => ({ step: 'summary', data: { ...cur.data, area: title } }))
  }

  function handleIntake(text) {
    const { step, data } = intake
    push({ role: 'user', content: text })
    if (step === 'name') {
      if (text.trim().length < 2) return push(say(t('Please enter your full name.'), { actions: 'cancel' }))
      const first = text.trim().split(/\s+/)[0]
      setIntake({ step: 'phone', data: { ...data, name: text.trim() } })
      return push(say(`${t('Thank you,')} ${first}. ${t("What's the best phone or WhatsApp number to reach you?")}`, { actions: 'cancel' }))
    }
    if (step === 'phone') {
      const digits = text.replace(/\D/g, '')
      if (digits.length < 10 || digits.length > 15) return push(say(t("That number doesn't look complete — please include the full number, e.g. 0300 1234567."), { actions: 'cancel' }))
      const next = { ...data, phone: text.trim() }
      if (data.area) {
        setIntake({ step: 'summary', data: next })
        return push(say(t('In a sentence or two, what is it about? Please avoid sensitive details.'), { actions: 'cancel' }))
      }
      setIntake({ step: 'area', data: next })
      return push(say(t('Which of these is closest to your matter?'), { kind: 'intake-areas' }))
    }
    if (step === 'area') {
      setIntake({ step: 'summary', data: { ...data, area: text.trim() } })
      return push(say(t('In a sentence or two, what is it about? Please avoid sensitive details.'), { actions: 'cancel' }))
    }
    if (step === 'summary') {
      const brief = { ...data, message: text.trim(), ref: newRef() }
      setIntake({ step: 'review', data: brief })
      return push(say(t('Here is your brief. Shall I send it to our advocates?'), { kind: 'brief', data: brief }))
    }
    return undefined
  }

  async function fileBrief() {
    const brief = intake?.data
    if (!brief || busy) return
    setBusy(true)
    const area = c.practiceAreas.find((p) => p.title === brief.area)
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'lead',
          lang: LANG,
          lead: { name: brief.name, phone: brief.phone, area: area ? area.titleEn : brief.area || 'Not specified', message: brief.message, ref: brief.ref },
          transcript: messages.filter((m) => m.content).map(({ role, content }) => ({ role, content })),
        }),
      })
      const j = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error('send')
      const ref = j.ref || brief.ref
      setFiledRef(ref)
      setIntake(null)
      push(say('', { kind: 'filed', data: { ref } }))
    } catch {
      push(say(t('Could not send right now. Please call or WhatsApp us instead.'), { actions: 'contact' }))
    } finally {
      setBusy(false)
    }
  }

  // ── Free text ───────────────────────────────────────────────────────────
  async function send(text) {
    const content = text.trim()
    if (!content || busy) return
    setInput('')
    if (intake && intake.step !== 'review') return handleIntake(content)
    if (mode !== 'ai') {
      const g = guessTopic(content)
      push({ role: 'user', content })
      if (g.topic === 'book') return startIntake()
      return push(answer(g.topic, g.area))
    }
    const history = [...messages, { role: 'user', content }]
    setMessages(history)
    setBusy(true)
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'chat',
          lang: LANG,
          messages: history.filter((m) => m.content).map(({ role, content: body }) => ({ role, content: body })),
        }),
      })
      const j = await r.json().catch(() => ({}))
      if (r.ok && j.reply) {
        push(say(j.reply))
      } else if (r.status === 503) {
        setMode('guided')
        const g = guessTopic(content)
        if (g.topic === 'book') startIntake()
        else push(answer(g.topic, g.area))
      } else {
        push(say(t('Sorry, I could not answer just now. You can call or WhatsApp us, or leave your details.'), { actions: 'contact' }))
      }
    } catch {
      push(say(t('Sorry, I could not answer just now. You can call or WhatsApp us, or leave your details.'), { actions: 'contact' }))
    } finally {
      setBusy(false)
    }
  }

  const restart = () => { setMessages([]); setIntake(null); setFiledRef(null) }

  // ── Rendering ───────────────────────────────────────────────────────────
  const tiles = [
    { n: '01', Icon: CalendarCheck, label: t('Book a consultation'), sub: t('An advocate calls you within 24 hours'), run: () => bookNow() },
    { n: '02', Icon: Scale, label: t('Practice areas'), sub: t('Find the right specialist'), run: () => ask(t('Practice areas'), answer('areas')) },
    { n: '03', Icon: Landmark, label: t('Visit our chambers'), sub: t('Address, hours & directions'), run: () => ask(t('Visit our chambers'), answer('hours')) },
    { n: '04', Icon: Receipt, label: t('Fees'), sub: t('How our fees work'), run: () => ask(t('Fees'), answer('fees')) },
  ]

  const renderExtras = (m, isLast) => {
    if (m.kind === 'areas') {
      return (
        <ol className="mt-2 border border-[rgba(201,168,76,0.16)] divide-y divide-[rgba(201,168,76,0.1)]">
          {c.practiceAreas.map((p) => (
            <li key={p.num}>
              <button type="button" disabled={!isLast} onClick={() => ask(p.title, answer('area', p))}
                className="group w-full flex items-baseline gap-3 px-3 py-2 text-start bg-transparent border-0 cursor-pointer disabled:cursor-default hover:bg-[rgba(201,168,76,0.06)]">
                <span className="w-5 shrink-0 text-[0.64rem] tabular-nums text-[#8A8270]" lang="en">{p.num}</span>
                <span className="font-display text-[1.02rem] leading-snug text-parchment group-hover:text-[#E8D49A] transition-colors">{p.title}</span>
              </button>
            </li>
          ))}
        </ol>
      )
    }
    if (m.kind === 'intake-areas') {
      if (!(isLast && intake?.step === 'area')) return null
      return (
        <div className="mt-2.5 flex flex-wrap gap-2">
          {c.matterFinder.scenarios.map((s) => (
            <Chip key={s.prompt} onClick={() => intakeArea(s.area, s.prompt)}>{s.prompt}</Chip>
          ))}
          <Chip tone="muted" onClick={() => intakeArea('', t('Not sure'))}>{t('Not sure')}</Chip>
        </div>
      )
    }
    if (m.kind === 'brief') {
      const b = m.data
      return (
        <div className="mt-2.5 relative border border-[rgba(201,168,76,0.4)] bg-[#12110D]">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-[rgba(201,168,76,0.2)]">
            <span className="text-[0.62rem] tracking-[0.22em] uppercase text-[#C9A84C]">{t('Your brief')}</span>
            <span className="text-[0.62rem] tracking-[0.12em] text-[#8A8270] tabular-nums" lang="en" dir="ltr">{b.ref}</span>
          </div>
          <dl className="px-4 py-3 space-y-2 text-[0.8rem]">
            {[[t('Name'), b.name], [t('Phone'), b.phone], [t('Matter'), b.area || t('Not sure')], [t('Summary'), b.message]].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-2">
                <dt className="text-[#8A8270]">{k}</dt>
                <dd className="text-parchment break-words" dir="auto">{v}</dd>
              </div>
            ))}
          </dl>
          {isLast && intake?.step === 'review' && (
            <div className="flex flex-wrap gap-2 px-4 pb-4">
              <button type="button" onClick={fileBrief} disabled={busy}
                className="btn-gold !px-4 !py-2 inline-flex items-center gap-2 disabled:opacity-60">
                <Check size={14} /> {t('Send to our advocates')}
              </button>
              <Chip tone="muted" onClick={() => { push({ role: 'user', content: t('Edit details') }); startIntake(b.area) }}>{t('Edit details')}</Chip>
            </div>
          )}
        </div>
      )
    }
    if (m.kind === 'filed') {
      return (
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
          className="relative overflow-hidden border border-[rgba(201,168,76,0.45)] bg-[#12110D] px-5 py-5 text-center">
          <motion.div initial={{ rotate: -18, scale: 1.4, opacity: 0 }} animate={{ rotate: -8, scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }} className="mx-auto w-fit">
            <ConciergeSeal size={58} ring={false} />
          </motion.div>
          <p className="mt-3 font-display text-[1.35rem] leading-tight text-parchment">{t('Brief filed')}</p>
          <p className="mt-1 text-[0.66rem] tracking-[0.18em] uppercase text-[#C9A84C] tabular-nums" lang="en" dir="ltr">{m.data.ref}</p>
          <p className="mt-3 text-[0.8rem] leading-[1.7] text-[#A89F8C]">{t('An advocate will contact you within 24 hours. For anything urgent, please call or WhatsApp us.')}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Chip href={telHref}><Phone size={13} /> <span dir="ltr">{c.contact.phoneDisplay}</span></Chip>
            <Chip href={whatsappLink(null)} tone="green" external><WhatsAppIcon size={13} /> WhatsApp</Chip>
          </div>
        </motion.div>
      )
    }
    if (!isLast) return null
    if (m.kind === 'visit') {
      return (
        <div className="mt-2.5 flex flex-wrap gap-2">
          <Chip href={directionsHref} external><MapPin size={13} /> {t('Get directions')}</Chip>
          <Chip href={telHref}><Phone size={13} /> {t('Call')}</Chip>
          {!filedRef && <Chip onClick={() => bookNow()}>{t('Book a consultation')}</Chip>}
        </div>
      )
    }
    if (m.kind === 'area') {
      return (
        <div className="mt-2.5 flex flex-wrap gap-2">
          {!filedRef && <Chip onClick={() => bookNow(m.data.title)}>{t('Book a consultation')}</Chip>}
          <Chip href={whatsappLink(m.data.title)} tone="green" external><WhatsAppIcon size={13} /> {t('WhatsApp a specialist')}</Chip>
        </div>
      )
    }
    if (m.actions === 'cancel' && intake) {
      return <div className="mt-2"><Chip tone="muted" onClick={() => { setIntake(null); push({ role: 'user', content: t('Cancel') }, answer('fallback')) }}>{t('Cancel')}</Chip></div>
    }
    if (m.actions === 'book' && !filedRef) {
      return <div className="mt-2.5"><Chip onClick={() => bookNow()}>{t('Book a consultation')}</Chip></div>
    }
    if (m.actions === 'main' || m.actions === 'contact') {
      return (
        <div className="mt-2.5 flex flex-wrap gap-2">
          {!filedRef && <Chip onClick={() => bookNow()}>{t('Book a consultation')}</Chip>}
          <Chip href={telHref}><Phone size={13} /> {t('Call')}</Chip>
          <Chip href={whatsappLink(null)} tone="green" external><WhatsAppIcon size={13} /> WhatsApp</Chip>
        </div>
      )
    }
    return null
  }

  const welcome = messages.length === 0
  const rise = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-label={t('Chat with Sarmast Law Associates')}
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.98 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed z-[95] inset-0 sm:inset-auto sm:end-[104px] sm:bottom-6 sm:w-[400px] sm:h-[min(640px,calc(100vh-7rem))] flex flex-col overflow-hidden bg-[#0B0A08] sm:border sm:border-[rgba(201,168,76,0.32)] shadow-[0_40px_100px_rgba(0,0,0,0.7)] pt-[env(safe-area-inset-top,0px)] sm:pt-0"
        >
          {/* ambient glow + engraved scales watermark */}
          <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[28rem] h-64 rounded-full opacity-60 blur-3xl"
            style={{ background: 'radial-gradient(closest-side, rgba(201,168,76,0.16), transparent)' }} aria-hidden="true" />
          <ScalesWatermark />

          {/* Header */}
          <div className="relative flex items-center gap-3 px-4 py-3 border-b border-[rgba(201,168,76,0.18)]">
            <div className="absolute top-0 inset-x-0 h-[2px]" style={{ background: 'linear-gradient(90deg,transparent,#C9A84C 20%,#E8C97A 50%,#C9A84C 80%,transparent)' }} />
            <ConciergeSeal size={40} ring={false} />
            <div className="min-w-0 flex-1">
              <p className="font-display text-[1.15rem] leading-tight text-parchment">
                {isUrdu ? t('Legal Concierge') : <>Legal <em className="italic text-[#E8D49A]">Concierge</em></>}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[0.66rem] text-[#8A8270] leading-tight min-w-0">
                <span className={`w-1.5 h-1.5 shrink-0 rounded-full ${mode === 'loading' ? 'bg-[#8A8270]' : 'bg-[#2CB9A8] shadow-[0_0_8px_#2CB9A8]'}`} aria-hidden="true" />
                <span className="truncate whitespace-nowrap">{t('Confidential')} · <span lang="en">SLA</span></span>
              </p>
            </div>
            {!welcome && (
              <button type="button" onClick={restart} aria-label={t('Start over')} title={t('Start over')} className="p-2 text-[#8A8270] hover:text-[#C9A84C] bg-transparent border-0 cursor-pointer"><RotateCcw size={15} /></button>
            )}
            <a href={whatsappLink(null)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="p-2 text-[#8A8270] hover:text-[#25D366] transition-colors"><WhatsAppIcon size={16} /></a>
            <button type="button" onClick={onClose} aria-label={t('Close chat')} className="p-2 -me-1 text-[#A89F8C] hover:text-parchment bg-transparent border-0 cursor-pointer"><X size={19} /></button>
          </div>

          {/* Body */}
          <div ref={listRef} className="relative flex-1 overflow-y-auto overscroll-contain px-4 py-5" aria-live="polite">
            {welcome ? (
              <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.06 } } }}>
                <motion.p variants={rise} className="flex items-center gap-3 text-[0.62rem] tracking-[0.24em] uppercase text-[#C9A84C]">
                  <span className="w-8 h-px bg-[#C9A84C]" />{t('Assalam-o-Alaikum')}
                </motion.p>
                <motion.h2 variants={rise} className="mt-3 font-display font-light text-[2rem] leading-[1.1] text-parchment">
                  {isUrdu ? t('How may we assist you today?') : <>How may we <em className="italic text-[#E8D49A]">assist</em> you today?</>}
                </motion.h2>
                <motion.p variants={rise} className="mt-3 text-[0.8rem] leading-[1.7] text-[#8A8270]">
                  {t("Ask anything about the firm, or choose below. I can't give legal advice — please don't share sensitive details here.")}
                </motion.p>
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {tiles.map(({ n, Icon, label, sub, run }) => (
                    <motion.button key={n} type="button" onClick={run} variants={rise}
                      className="group relative text-start p-3.5 min-h-[112px] border border-[rgba(201,168,76,0.2)] bg-[#100F0C]/80 hover:border-[rgba(201,168,76,0.6)] hover:bg-[#14120D] transition-colors cursor-pointer overflow-hidden">
                      <span className="absolute top-2.5 end-3 font-display text-[1.6rem] leading-none text-[#C9A84C]/15 group-hover:text-[#C9A84C]/30 transition-colors" lang="en">{n}</span>
                      <Icon size={18} strokeWidth={1.5} className="text-[#C9A84C]" />
                      <span className="mt-3 block font-display text-[1.08rem] leading-tight text-parchment">{label}</span>
                      <span className="mt-1 block text-[0.68rem] leading-[1.45] text-[#8A8270]">{sub}</span>
                      <span className="absolute bottom-0 start-0 h-px w-0 group-hover:w-full bg-[#C9A84C] transition-[width] duration-500" />
                    </motion.button>
                  ))}
                </div>
                <motion.a variants={rise} href={whatsappLink(null)} target="_blank" rel="noopener noreferrer"
                  className="mt-2.5 flex items-center justify-between gap-3 px-3.5 py-3 border border-[rgba(37,211,102,0.3)] no-underline text-[0.8rem] text-[#5BE38D] hover:bg-[rgba(37,211,102,0.06)] transition-colors">
                  <span className="flex items-center gap-2.5"><WhatsAppIcon size={16} /> {t('Prefer WhatsApp? Message us directly')}</span>
                  <span aria-hidden="true">{isUrdu ? '←' : '→'}</span>
                </motion.a>
              </motion.div>
            ) : (
              <div className="space-y-4">
                {messages.map((m, i) => {
                  const isLast = i === messages.length - 1
                  if (m.role === 'user') {
                    return (
                      <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
                        <p className="max-w-[82%] px-3.5 py-2 text-[0.84rem] leading-[1.6] text-parchment border border-[rgba(201,168,76,0.45)] bg-[rgba(201,168,76,0.07)] whitespace-pre-line break-words" dir="auto">{m.content}</p>
                      </motion.div>
                    )
                  }
                  if (m.kind === 'filed') return <div key={i}>{renderExtras(m, isLast)}</div>
                  return (
                    <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="max-w-[94%]">
                      {m.content && (
                        <p className="ps-3.5 border-s-2 border-[#C9A84C]/70 text-[0.86rem] leading-[1.75] text-[#D8D0C0] whitespace-pre-line break-words" dir="auto">{m.content}</p>
                      )}
                      {renderExtras(m, isLast)}
                    </motion.div>
                  )
                })}
                {busy && <Diamonds />}
              </div>
            )}
          </div>

          {/* Composer */}
          <form onSubmit={(e) => { e.preventDefault(); send(input) }}
            className="relative px-3 pt-3 border-t border-[rgba(201,168,76,0.16)] bg-[#0D0C0A] pb-[calc(0.6rem+env(safe-area-inset-bottom,0px))] sm:pb-2.5">
            <div className="flex items-end gap-2">
              <label htmlFor="sla-chat-input" className="sr-only">{t('Type your message')}</label>
              <textarea
                id="sla-chat-input"
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={1000}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) } }}
                placeholder={
                  intake?.step === 'name' ? t('Your full name…')
                    : intake?.step === 'phone' ? t('e.g. 0300 1234567')
                      : intake?.step === 'summary' ? t('A sentence or two…')
                        : t('Type your question…')
                }
                dir="auto"
                className="flex-1 resize-none max-h-28 bg-[#141310] border border-[rgba(201,168,76,0.22)] focus:border-[#C9A84C] outline-none px-3 py-2.5 text-[0.86rem] leading-[1.5] text-parchment placeholder:text-[#6F6858]"
              />
              <button type="submit" disabled={!input.trim() || busy} aria-label={t('Send')}
                className="shrink-0 w-10 h-10 flex items-center justify-center text-[#0A0A08] border-0 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
                style={{ background: 'linear-gradient(135deg,#E8D49A,#C9A84C 60%,#A07C30)' }}>
                <ArrowUp size={18} />
              </button>
            </div>
            <p className="mt-2 text-center text-[0.6rem] tracking-[0.14em] uppercase text-[#5E584A]">
              {t('General information only · Not legal advice')}
            </p>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
