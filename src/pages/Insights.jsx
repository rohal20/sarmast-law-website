import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import HomeSectionLink from '../components/HomeSectionLink'
import { insights } from '../content/insights'
import { siteConfig } from '../siteConfig'
import { t } from '../i18n/lang'

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Insights() {
  useEffect(() => {
    document.title = `Insights | ${siteConfig.firmName}`
  }, [])

  return (
    <div className="px-4 sm:px-8 md:px-16 py-14 sm:py-20">
      <FadeIn>
        <div className="section-label">{t('Insights')}</div>
        <h1 className="font-display text-[2.4rem] sm:text-[2.8rem] md:text-[3.4rem] font-light leading-[1.08] tracking-[-0.02em]">
          {t('Legal')} <em className="italic text-[#C9A84C]">{t('Insights')}</em>
        </h1>
        <p className="mt-5 text-[0.9rem] leading-[1.9] text-[#A89F8C] max-w-2xl">
          {t('Practical notes from our advocates on taxation, corporate and litigation matters in Pakistan — written for clients, not for lawyers.')}
        </p>
      </FadeIn>

      <div className="mt-10 sm:mt-14 grid gap-4 sm:gap-5 md:grid-cols-2">
        {insights.map((a, i) => (
          <FadeIn key={a.slug} delay={0.05 * i} className="h-full">
            <Link
              to={`/insights/${a.slug}`}
              className="group hover-luxe-card flex flex-col h-full border border-[rgba(201,168,76,0.18)] bg-[#0D0C0A] p-6 sm:p-8 no-underline transition-colors hover:border-[rgba(201,168,76,0.45)]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[0.62rem] tracking-[0.2em] uppercase text-[#C9A84C] border border-[rgba(201,168,76,0.3)] px-2.5 py-1">
                  {a.category}
                </span>
                <span className="flex items-center gap-1.5 text-[0.66rem] tracking-[0.08em] text-[#8A8270]">
                  <Clock size={12} /> {a.readMinutes} {t('min read')}
                </span>
              </div>
              <h2 className="mt-5 font-display text-[1.5rem] sm:text-[1.75rem] font-light leading-[1.2] text-parchment group-hover:text-[#E8D49A] transition-colors">
                {a.title}
              </h2>
              <p className="mt-3 text-[0.86rem] leading-[1.85] text-[#A89F8C] flex-1">{a.summary}</p>
              <div className="mt-6 pt-5 border-t border-[rgba(201,168,76,0.12)] flex items-center justify-between">
                <span className="text-[0.66rem] tracking-[0.14em] uppercase text-[#8A8270]">{formatDate(a.date)}</span>
                <span className="flex items-center gap-2 text-[0.66rem] tracking-[0.18em] uppercase text-[#C9A84C]">
                  {t('Read')} <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.1}>
        <div className="mt-6 sm:mt-8 border border-[rgba(201,168,76,0.18)] bg-[#111110] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <p className="text-[0.62rem] tracking-[0.2em] uppercase text-[#C9A84C]">{t('Court Bulletin')}</p>
            <p className="mt-2 font-display text-[1.35rem] font-light text-parchment">{t('Reported judgments from our taxation practice')}</p>
            <p className="mt-1 text-[0.84rem] text-[#8A8270]">{t('Sindh High Court, Appellate Tribunal and Federal Tax Ombudsman decisions — available as PDF.')}</p>
          </div>
          <HomeSectionLink section={siteConfig.courtBulletin.sectionId} className="btn-outline shrink-0 text-center">
            {t('View judgments')}
          </HomeSectionLink>
        </div>
      </FadeIn>
    </div>
  )
}
