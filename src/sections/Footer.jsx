import { useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { siteConfig } from '../siteConfig'
import FirmBrand from '../components/FirmBrand'
import { navigateToHomeSection } from '../components/HomeSectionLink'
import { useGsapContext } from '../hooks/useGsapContext'
import { clipStaggerReveal } from '../utils/gsap/effects'
import { t } from '../i18n/lang'

export default function Footer() {
  const ref = useRef(null)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const address = siteConfig.location.addressLines.join(', ')
  const phoneHref = `tel:${siteConfig.contact.phoneE164 || siteConfig.contact.phoneDisplay}`
  const emailHref = `mailto:${siteConfig.contact.email}`

  useGsapContext(ref, (gsap, root) => {
    const cols = root.querySelector('.gsap-footer-cols')
    if (cols) clipStaggerReveal(gsap, cols, '.gsap-footer-col')

    const bar = root.querySelector('.gsap-footer-bar')
    if (bar) {
      gsap.from(bar, {
        opacity: 0,
        y: 16,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: { trigger: bar, start: 'top 95%', toggleActions: 'play none none none' },
      })
    }
  }, [])

  return (
    <footer ref={ref} className="border-t border-[rgba(201,168,76,0.18)] section-surface relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 -left-32 w-[600px] h-[600px] bg-radial-gold blur-2xl opacity-50" />
      <div className="pointer-events-none absolute -top-52 right-[-120px] w-[620px] h-[620px] bg-radial-jade blur-2xl opacity-40" />
      <div className="gsap-footer-cols px-5 sm:px-8 md:px-16 py-14 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12">
        <div className="gsap-footer-col col-span-2 md:col-span-5">
          <FirmBrand size="footer" href="/" />
          <p className="mt-4 text-[0.86rem] leading-[1.9] text-[#8A8270] max-w-md">
            {siteConfig.tagline}
          </p>
          <div className="mt-6 text-[0.78rem] leading-[1.9] text-[#8A8270] space-y-2">
            <p className="text-parchment/80">{address}</p>
            <p>
              <a className="block sm:inline hover:text-[#C9A84C] transition-colors no-underline text-[#8A8270] py-1" href={phoneHref}>
                {siteConfig.contact.phoneDisplay}
              </a>
              <span className="hidden sm:inline mx-2 text-[#8A8270]/70">·</span>
              <a className="block sm:inline hover:text-[#C9A84C] transition-colors no-underline text-[#8A8270] break-all py-1" href={emailHref}>
                {siteConfig.contact.email}
              </a>
            </p>
            <p className="text-[0.66rem] tracking-[0.18em] uppercase">
              {t('Hours:')} {siteConfig.contact.hours}
            </p>
          </div>
        </div>

        <div className="gsap-footer-col md:col-span-3">
          <p className="text-[0.66rem] tracking-[0.22em] uppercase text-[#C9A84C] mb-4">{t('Quick Links')}</p>
          <div className="flex flex-col">
            {[
              { label: t('Practice Areas'), href: '/#practice', section: 'practice' },
              { label: t('About'), href: '/about' },
              { label: t('Our Team'), href: '/#team', section: 'team' },
              { label: t('Insights'), href: '/insights' },
              { label: t('Careers'), href: '/careers' },
              { label: t('Contact'), href: '/#contact', section: 'contact' },
            ].map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  if (!l.section) return
                  e.preventDefault()
                  navigateToHomeSection(l.section, { navigate, pathname })
                }}
                className="inline-flex items-center min-h-[40px] md:min-h-[36px] text-[0.82rem] sm:text-[0.8rem] tracking-[0.06em] text-[#A89F8C] hover:text-[#C9A84C] transition-colors no-underline hover-link"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <div className="gsap-footer-col md:col-span-4">
          <p className="text-[0.66rem] tracking-[0.22em] uppercase text-[#C9A84C] mb-4">{t('Legal')}</p>
          <div className="flex flex-col">
            {[
              { label: t('Privacy Policy'), href: '/privacy' },
              { label: t('Terms of Use'), href: '/terms' },
              { label: t('Disclaimer'), href: '/disclaimer' },
            ].map(l => (
              <a
                key={l.href}
                href={l.href}
                className="inline-flex items-center min-h-[40px] md:min-h-[36px] text-[0.82rem] sm:text-[0.8rem] tracking-[0.06em] text-[#A89F8C] hover:text-[#C9A84C] transition-colors no-underline hover-link"
              >
                {l.label}
              </a>
            ))}
          </div>

          <p className="hidden md:block mt-6 text-[0.76rem] leading-[1.9] text-[#8A8270]">
            {siteConfig.legal.disclaimerShort}
          </p>
        </div>

        {/* Mobile: disclaimer spans both columns instead of squeezing under "Legal". */}
        <p className="col-span-2 md:hidden -mt-4 text-[0.76rem] leading-[1.9] text-[#8A8270]">
          {siteConfig.legal.disclaimerShort}
        </p>
      </div>

      <div className="gsap-footer-bar border-t border-[rgba(201,168,76,0.12)]">
        <div className="px-5 sm:px-8 md:px-16 py-6 flex flex-col md:flex-row gap-3 md:gap-6 items-start md:items-center justify-between pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <p className="text-[0.66rem] tracking-[0.12em] text-[#8A8270]">
            © {new Date().getFullYear()} {siteConfig.firmName}. {t('All rights reserved.')}
          </p>
          <div className="flex items-center gap-4 text-[0.66rem] tracking-[0.14em] uppercase">
            <a className="hover-link text-[#8A8270] no-underline py-1" href="/privacy">{t('Privacy')}</a>
            <span className="text-[#8A8270]/70">·</span>
            <a className="hover-link text-[#8A8270] no-underline py-1" href="/terms">{t('Terms')}</a>
            <span className="text-[#8A8270]/70">·</span>
            <a className="hover-link text-[#8A8270] no-underline py-1" href="/disclaimer">{t('Disclaimer')}</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
