import { useState } from 'react'
import { Navigation, MapPin } from 'lucide-react'
import { siteConfig } from '../siteConfig'

/**
 * Office map. The Google Maps iframe is only loaded when the card scrolls
 * near the viewport (loading="lazy"), and is tinted to match the dark theme.
 * "Get directions" opens Google Maps (app on phones) with the office as the
 * destination.
 */
export default function OfficeMap({ labels }) {
  const { mapQuery } = siteConfig.location
  const [loaded, setLoaded] = useState(false)
  const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=16&output=embed`
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`
  const t = labels || { directions: 'Get directions', mapTitle: 'Map showing our office location' }

  return (
    <div className="gsap-contact-detail mt-8 sm:mt-10">
      <div className="relative border border-[rgba(201,168,76,0.25)] bg-[#0D0C0A] overflow-hidden">
        <div className="relative aspect-[16/10] sm:aspect-[16/9]">
          {!loaded && (
            <div className="absolute inset-0 flex items-center justify-center text-[#8A8270]" aria-hidden="true">
              <MapPin size={20} className="text-[#C9A84C] opacity-60" />
            </div>
          )}
          <iframe
            title={t.mapTitle}
            src={embedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setLoaded(true)}
            className="absolute inset-0 w-full h-full border-0 transition-opacity duration-700"
            style={{
              opacity: loaded ? 1 : 0,
              // Approximate the site's dark/gold palette on Google's light map tiles.
              filter: 'grayscale(1) invert(0.9) sepia(0.35) hue-rotate(5deg) contrast(0.92) brightness(0.95)',
            }}
          />
          <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.55)]" aria-hidden="true" />
        </div>
        <a
          href={directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-3 px-4 py-3 border-t border-[rgba(201,168,76,0.2)] no-underline text-[0.66rem] tracking-[0.18em] uppercase text-[#C9A84C] hover:bg-[rgba(201,168,76,0.06)] transition-colors min-h-[44px]"
        >
          <span>{t.directions}</span>
          <Navigation size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  )
}
