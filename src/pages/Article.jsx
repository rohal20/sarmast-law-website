import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, Clock } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import HomeSectionLink from '../components/HomeSectionLink'
import { findInsight, insights } from '../content/insights'
import { formatDate } from './Insights'
import { siteConfig } from '../siteConfig'

export default function Article() {
  const { slug } = useParams()
  const article = findInsight(slug)

  useEffect(() => {
    if (article) document.title = `${article.title} | ${siteConfig.firmName}`
  }, [article])

  if (!article) return <Navigate to="/insights" replace />

  const others = insights.filter((a) => a.slug !== article.slug).slice(0, 2)

  return (
    <article className="px-4 sm:px-8 md:px-16 py-12 sm:py-16">
      <div className="max-w-[760px] mx-auto">
        <FadeIn>
          <Link to="/insights" className="inline-flex items-center gap-2 min-h-[44px] text-[0.66rem] tracking-[0.18em] uppercase text-[#8A8270] hover:text-[#C9A84C] no-underline transition-colors">
            <ArrowLeft size={13} /> All insights
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-[0.62rem] tracking-[0.2em] uppercase text-[#C9A84C] border border-[rgba(201,168,76,0.3)] px-2.5 py-1">
              {article.category}
            </span>
            <span className="text-[0.66rem] tracking-[0.14em] uppercase text-[#8A8270]">{formatDate(article.date)}</span>
            <span className="flex items-center gap-1.5 text-[0.66rem] tracking-[0.08em] text-[#8A8270]">
              <Clock size={12} /> {article.readMinutes} min read
            </span>
          </div>
          <h1 className="mt-5 font-display text-[2.1rem] sm:text-[2.6rem] md:text-[3rem] font-light leading-[1.12] tracking-[-0.015em] text-parchment">
            {article.title}
          </h1>
          <p className="mt-5 text-[1rem] sm:text-[1.05rem] leading-[1.85] text-[#C9BFA8] font-light">
            {article.summary}
          </p>
          <div className="mt-8 h-px max-w-[140px]" style={{ background: 'linear-gradient(90deg, #C9A84C, #2CB9A8, transparent)' }} />
        </FadeIn>

        <div className="mt-10 space-y-10">
          {article.sections.map((s, i) => (
            <FadeIn key={s.heading} delay={0.03}>
              <section>
                <h2 className="flex items-baseline gap-3 font-display text-[1.45rem] sm:text-[1.65rem] font-light leading-[1.25] text-parchment">
                  <span className="text-[0.95rem] text-[#C9A84C]/70 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  {s.heading}
                </h2>
                <div className="mt-4 space-y-4 text-[0.95rem] leading-[1.95] text-[#B8AF9B]">
                  {s.paragraphs.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
                  {s.list && (
                    <ul className="space-y-2.5 pl-1">
                      {s.list.map((li) => (
                        <li key={li.slice(0, 32)} className="flex gap-3">
                          <span className="mt-[0.7em] w-1.5 h-1.5 shrink-0 rotate-45 bg-[#C9A84C]" aria-hidden="true" />
                          <span>{li}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.05}>
          <aside className="mt-14 border border-[rgba(201,168,76,0.25)] bg-[#111110] p-6 sm:p-8">
            <p className="text-[0.62rem] tracking-[0.2em] uppercase text-[#C9A84C]">Need advice on your matter?</p>
            <p className="mt-2 text-[0.9rem] leading-[1.85] text-[#A89F8C]">
              This article is general information, not legal advice for your situation. Speak to our advocates in confidence —
              we respond to every enquiry within 24 hours.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <HomeSectionLink section="contact" className="btn-gold text-center">Book a Consultation</HomeSectionLink>
              <a href={`tel:${siteConfig.contact.phoneE164}`} className="btn-outline text-center">Call {siteConfig.contact.phoneDisplay}</a>
            </div>
          </aside>
        </FadeIn>

        {others.length > 0 && (
          <div className="mt-14">
            <p className="text-[0.62rem] tracking-[0.2em] uppercase text-[#8A8270] mb-4">More insights</p>
            <div className="grid gap-3">
              {others.map((o) => (
                <Link key={o.slug} to={`/insights/${o.slug}`} className="group flex items-center justify-between gap-4 border-b border-[rgba(201,168,76,0.12)] py-4 no-underline">
                  <span className="font-display text-[1.2rem] font-light text-parchment group-hover:text-[#E8D49A] transition-colors">{o.title}</span>
                  <span className="text-[0.62rem] tracking-[0.18em] uppercase text-[#C9A84C] shrink-0">{o.category}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
