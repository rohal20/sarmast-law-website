/** True on phone-sized viewports. Used to skip heavy decorative scroll effects on mobile. */
export function isMobileViewport() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(max-width: 767px)').matches
}

/** Hairline gold underline that draws in beneath accent words. */
export function wrapAccentPill(em, className = 'gsap-accent-pill') {
  if (!em || em.dataset.gsapAccent === 'true') {
    return em?.querySelector(`.${className}-bg`) || null
  }

  const text = em.textContent?.trim() || ''
  em.dataset.gsapAccent = 'true'
  // Was a filled box behind the word; it read like a text selection and
  // overflowed the left gutter on mobile when the word wrapped.
  em.innerHTML = `
    <span class="${className}" style="position:relative;display:inline-block">
      <span class="${className}-bg" aria-hidden="true" style="position:absolute;left:0;right:0;bottom:0.04em;height:1px;background:linear-gradient(90deg,#C9A84C 0%,rgba(232,212,154,0.75) 60%,rgba(201,168,76,0) 100%);transform:scaleX(0);transform-origin:left center;z-index:0"></span>
      <span class="${className}-text" style="position:relative;z-index:1">${text}</span>
    </span>
  `.replace(/>\s+</g, '><').trim() // template whitespace would render as a leading space
  return em.querySelector(`.${className}-bg`)
}

export function revealAccentPill(gsap, bgEl, options = {}) {
  if (!bgEl) return null
  return gsap.to(bgEl, {
    scaleX: 1,
    duration: 0.85,
    ease: 'power3.out',
    ...options,
  })
}

/** Dramatic 3D card entrance on scroll. */
export function clipStaggerReveal(gsap, container, itemSelector, options = {}) {
  const items = container?.querySelectorAll(itemSelector)
  if (!items?.length) return null

  const { y = 64, scrollTrigger, ...rest } = options

  // fromTo with explicit end values (not gsap.from): a from() captures whatever
  // state the element is in at creation time as its "end", which left the
  // Legal Compass chips stuck at opacity 0. Props are cleared once finished so
  // hover / tap transforms (framer-motion) take over cleanly.
  return gsap.fromTo(items, {
    y,
    opacity: 0,
    rotateX: 10,
    transformPerspective: 900,
    transformOrigin: 'center top',
  }, {
    y: 0,
    opacity: 1,
    rotateX: 0,
    duration: 0.9,
    stagger: 0.11,
    ease: 'power4.out',
    clearProps: 'opacity,transform,transformPerspective,transformOrigin,translate,rotate,scale',
    scrollTrigger: {
      trigger: container,
      start: 'top 76%',
      toggleActions: 'play none none none',
      ...scrollTrigger,
    },
    ...rest,
  })
}

/** Gentle infinite float for ambient shapes. */
export function floatLoop(gsap, targets, { y = 18, rotate = 8, duration = 5 } = {}) {
  if (!targets?.length) return

  targets.forEach((target, i) => {
    gsap.to(target, {
      y: `+=${y}`,
      duration: duration + i * 0.45,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
    gsap.to(target, {
      rotation: `+=${rotate * (i % 2 === 0 ? 1 : -1)}`,
      duration: duration * 1.35 + i * 0.3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  })
}

/** Scroll-scrubbed parallax for multiple fixed layers. */
export function parallaxOnScroll(gsap, pairs, options = {}) {
  pairs.forEach(({ el, y = 60 }, i) => {
    if (!el) return
    gsap.to(el, {
      y,
      ease: 'none',
      scrollTrigger: {
        trigger: options.trigger || document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.1 + i * 0.15,
        ...options.scrollTrigger,
      },
    })
  })
}

/** Count up numeric stat values on scroll. */
export function counterReveal(gsap, el, options = {}) {
  if (!el) return null

  const raw = el.textContent?.trim() || ''
  const match = raw.match(/^(\d+)(.*)$/)
  if (!match) return null

  const end = parseInt(match[1], 10)
  const suffix = match[2] || ''
  const counter = { value: 0 }

  return gsap.to(counter, {
    value: end,
    duration: 1.4,
    ease: 'power2.out',
    snap: { value: 1 },
    onUpdate: () => {
      el.textContent = `${Math.round(counter.value)}${suffix}`
    },
    scrollTrigger: {
      trigger: el,
      start: 'top 88%',
      toggleActions: 'play none none none',
      ...options.scrollTrigger,
    },
    ...options,
  })
}

/** Horizontal scrub shift for marquee-style elements. */
export function scrubShift(gsap, target, trigger, { x = -80 } = {}) {
  if (!target || !trigger) return null
  return gsap.to(target, {
    x,
    ease: 'none',
    scrollTrigger: {
      trigger,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1.4,
    },
  })
}
