import { Languages } from 'lucide-react'
import { isUrdu, setLanguage } from '../i18n/lang'

/**
 * English ⇄ Urdu switch. Shows the *other* language in its own script, so an
 * Urdu reader can find it on the English site and vice versa.
 */
export default function LanguageToggle({ variant = 'nav', className = '' }) {
  const next = isUrdu ? 'en' : 'ur'
  const label = isUrdu ? 'English' : 'اردو'
  const aria = isUrdu ? 'Switch to English' : 'اردو میں دیکھیں (Switch to Urdu)'

  if (variant === 'menu') {
    return (
      <button
        type="button"
        onClick={() => setLanguage(next)}
        aria-label={aria}
        lang={next}
        className={`inline-flex items-center gap-2 min-h-[44px] px-4 border border-[rgba(201,168,76,0.3)] text-[#E8D49A] hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors bg-transparent cursor-pointer ${className}`}
      >
        <Languages size={15} strokeWidth={1.75} />
        <span className={next === 'ur' ? 'font-urdu text-[1rem] leading-none pt-1' : 'text-[0.66rem] tracking-[0.18em] uppercase'}>{label}</span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setLanguage(next)}
      aria-label={aria}
      lang={next}
      className={`inline-flex items-center justify-center gap-1.5 h-10 px-3 text-[#A89F8C] hover:text-[#C9A84C] transition-colors bg-transparent border-0 cursor-pointer ${className}`}
    >
      <Languages size={15} strokeWidth={1.75} />
      <span className={next === 'ur' ? 'font-urdu text-[0.98rem] leading-none pt-1' : 'text-[0.62rem] tracking-[0.18em] uppercase leading-none'}>{label}</span>
    </button>
  )
}
