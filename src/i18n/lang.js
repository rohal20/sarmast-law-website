// Site language. Decided once per page load, before any component renders:
//   ?lang=ur / ?lang=en in the URL (also remembered), else the saved choice,
//   else English. Switching language reloads the page so every module —
//   including text computed at import time — picks up the new language.
import { ui } from './ur.js'

const STORAGE_KEY = 'sla-lang'
const SUPPORTED = ['en', 'ur']

function detect() {
  if (typeof window === 'undefined') return 'en'
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (SUPPORTED.includes(fromUrl)) {
      localStorage.setItem(STORAGE_KEY, fromUrl)
      return fromUrl
    }
    const saved = localStorage.getItem(STORAGE_KEY)
    if (SUPPORTED.includes(saved)) return saved
  } catch {
    // storage blocked (private mode etc.) — fall through to English
  }
  return 'en'
}

export const LANG = detect()
export const isUrdu = LANG === 'ur'

/** Translate a fixed UI string (English is the key). Falls back to English. */
export function t(text) {
  if (!isUrdu || text == null) return text
  return ui[text] ?? text
}

export function setLanguage(next) {
  if (!SUPPORTED.includes(next) || next === LANG) return
  try { localStorage.setItem(STORAGE_KEY, next) } catch { /* ignore */ }
  const url = new URL(window.location.href)
  url.searchParams.set('lang', next)
  window.location.assign(url.toString())
}

/** Apply lang/dir to <html> so CSS and screen readers know the language. */
export function applyDocumentLanguage() {
  const root = document.documentElement
  root.lang = isUrdu ? 'ur' : 'en'
  root.dir = isUrdu ? 'rtl' : 'ltr'
}

/** Deep-merge translated content over the English config (arrays merge by index). */
export function deepMerge(target, source) {
  if (Array.isArray(source)) {
    source.forEach((item, i) => {
      if (item && typeof item === 'object' && target[i] && typeof target[i] === 'object') {
        deepMerge(target[i], item)
      } else if (item !== undefined) {
        target[i] = item
      }
    })
    return target
  }
  Object.entries(source).forEach(([key, value]) => {
    if (value && typeof value === 'object' && target[key] && typeof target[key] === 'object') {
      deepMerge(target[key], value)
    } else {
      target[key] = value
    }
  })
  return target
}
