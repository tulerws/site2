import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Lang } from '../../i18n/translations'
import { t } from '../../i18n/translations'

gsap.registerPlugin(ScrollTrigger)

interface HeritageProps {
  lang: Lang
}

export default function Heritage({ lang }: HeritageProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const quoteRef = useRef<HTMLBlockquoteElement>(null)
  const authorRef = useRef<HTMLParagraphElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    // Full-bleed image parallax
    if (imageRef.current) {
      gsap.fromTo(imageRef.current,
        { y: -60 },
        {
          y: 60, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1 },
        }
      )
    }

    // Quote word-by-word reveal — cinematic
    const quoteEl = quoteRef.current
    if (quoteEl) {
      const text = quoteEl.textContent || ''
      const words = text.split(' ')
      quoteEl.innerHTML = words
        .map((w) => `<span class="inline-block opacity-0 translate-y-3">${w}&nbsp;</span>`)
        .join('')

      const spans = quoteEl.querySelectorAll('span')
      gsap.to(spans, {
        opacity: 1, y: 0,
        stagger: 0.04,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: { trigger: quoteEl, start: 'top 75%', toggleActions: 'play none none reverse' },
      })
    }

    // Author
    gsap.fromTo(authorRef.current, { opacity: 0 }, {
      opacity: 1, duration: 1, delay: 0.3,
      scrollTrigger: { trigger: quoteRef.current, start: 'top 60%', toggleActions: 'play none none reverse' },
    })

    // Side text
    gsap.fromTo(textRef.current, { y: 40, opacity: 0 }, {
      y: 0, opacity: 1, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: textRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
    })
  }, [])

  return (
    <section id="heritage" ref={sectionRef} className="relative py-32 md:py-48 overflow-hidden">
      {/* Full-bleed background image — subtly shifts with scroll */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={imageRef}
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, #0a0a0a 0%, #0f0e0c 30%, #0a0a0a 100%)',
            top: '-60px',
            bottom: '-60px',
          }}
        >
          <svg viewBox="0 0 1200 800" className="absolute inset-0 w-full h-full opacity-[0.015]" fill="none" preserveAspectRatio="xMidYMid slice">
            {Array.from({ length: 50 }).map((_, i) => (
              <line key={i} x1={0} y1={i * 16} x2={1200} y2={i * 16 + Math.sin(i * 0.3) * 20} stroke="#c9a96e" strokeWidth="0.3" />
            ))}
          </svg>
        </div>
      </div>

      <div className="relative z-10 px-8 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: text content */}
          <div className="lg:col-span-6">
            {/* Tag */}
            <p className="font-accent text-[10px] tracking-[0.5em] uppercase text-gold/15 mb-20">
              {t('heritage.tag', lang)}
            </p>

            {/* Quote — full width, massive */}
            <blockquote
              ref={quoteRef}
              className="font-display text-3xl md:text-5xl lg:text-6xl font-normal text-ivory/60 italic leading-[1.2] max-w-5xl"
            >
              {t('heritage.quote', lang)}
            </blockquote>

            <p
              ref={authorRef}
              className="mt-10 font-accent text-[11px] tracking-[0.3em] uppercase text-gold/30 opacity-0"
            >
              {t('heritage.quoteAuthor', lang)}
            </p>

            {/* Story text */}
            <div ref={textRef} className="mt-24 max-w-lg opacity-0">
              <p className="font-body text-sm text-ivory/25 leading-[2]">
                {t('heritage.text1', lang)}
              </p>
              <div className="mt-8 h-[1px] w-12" style={{ background: 'linear-gradient(90deg, #c9a96e, transparent)' }} />
              <p className="mt-8 font-body text-sm text-ivory/18 leading-[2]">
                {t('heritage.text2', lang)}
              </p>
            </div>
          </div>

          {/* Right: polo shirt image — tall, dominant */}
          <div className="lg:col-span-6 relative">
            <div
              className="relative w-full h-full min-h-[600px] lg:min-h-[1000px] overflow-hidden"
            >
              <img
                src="/images/heritage-polo.webp"
                alt="Ethereal branded polo"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-80 mix-blend-luminosity hover:opacity-100 hover:mix-blend-normal transition-all duration-700"
                loading="lazy"
                onError={(e) => {
                  const target = e.currentTarget
                  target.style.display = 'none'
                  const fallback = target.nextElementSibling as HTMLElement
                  if (fallback) fallback.style.display = 'flex'
                }}
              />
              {/* Fallback placeholder */}
              <div
                className="absolute inset-0 items-center justify-center hidden"
                style={{ background: 'linear-gradient(145deg, #131311, #1a1917)' }}
              >
                <div className="text-center">
                  <span className="font-accent text-lg tracking-[0.2em] uppercase text-gold/10 block mb-2">
                    ETHEREAL
                  </span>
                  <span className="font-body text-[9px] tracking-[0.3em] uppercase text-ivory/8">
                    Heritage Collection
                  </span>
                </div>
              </div>
              {/* Gradient overlay — left edge blends into content */}
              <div className="absolute inset-0 pointer-events-none" style={{
                background: 'linear-gradient(90deg, #0a0a0a 0%, transparent 30%, transparent 100%)',
              }} />
              {/* Bottom fade */}
              <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none" style={{
                background: 'linear-gradient(to top, #0a0a0a, transparent)',
              }} />
              {/* Top fade */}
              <div className="absolute inset-x-0 top-0 h-24 pointer-events-none" style={{
                background: 'linear-gradient(to bottom, #0a0a0a, transparent)',
              }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
