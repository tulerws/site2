import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import HeroScene from '../three/HeroScene'
import type { Lang } from '../../i18n/translations'
import { t } from '../../i18n/translations'

interface HeroProps {
  lang: Lang
}

function MagneticTitle({
  children,
  className,
  enabled = false,
}: {
  children: React.ReactNode
  className?: string
  enabled?: boolean
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  const handleMove = useCallback(
    (e: MouseEvent) => {
      if (!enabled || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.sqrt(dx * dx + dy * dy)
      const radius = window.innerWidth * 0.08
      const pad = 80

      if (dist < radius + pad) {
        const strength = Math.max(0, 1 - dist / (radius + pad))
        mouseRef.current = { x: dx * strength * 0.12, y: dy * strength * 0.12 }
        gsap.to(ref.current, {
          x: mouseRef.current.x,
          y: mouseRef.current.y,
          duration: 0.6,
          ease: 'power3.out',
        })
      } else {
        gsap.to(ref.current, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' })
      }
    },
    [enabled]
  )

  useEffect(() => {
    if (!enabled) return
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [enabled, handleMove])

  return (
    <h1 ref={ref} className={className}>
      {children}
    </h1>
  )
}

export default function Hero({ lang }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const tagRef = useRef<HTMLParagraphElement>(null)
  const title1Ref = useRef<HTMLSpanElement>(null)
  const title2Ref = useRef<HTMLSpanElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLAnchorElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [heroReady, setHeroReady] = useState(false)

  useEffect(() => {
    const tl = gsap.timeline({
      delay: 6.2,
      onComplete: () => setHeroReady(true),
    })

    // Tagline fade in
    tl.fromTo(tagRef.current, { y: 30, opacity: 0 }, {
      y: 0, opacity: 1, duration: 1, ease: 'power3.out',
    })

    // Title lines — elegant stroke-to-fill reveal
    tl.fromTo(title1Ref.current, {
      y: 60,
      opacity: 0,
      WebkitTextStroke: '1px rgba(201,169,110,0.3)',
      WebkitTextFillColor: 'transparent',
    }, {
      y: 0,
      opacity: 1,
      WebkitTextStroke: '0px transparent',
      WebkitTextFillColor: '#f5f0eb',
      duration: 1.2,
      ease: 'power3.out',
    }, '-=0.5')

    tl.fromTo(title2Ref.current, {
      y: 60,
      opacity: 0,
      WebkitTextStroke: '1px rgba(201,169,110,0.3)',
      WebkitTextFillColor: 'transparent',
    }, {
      y: 0,
      opacity: 1,
      WebkitTextStroke: '0px transparent',
      WebkitTextFillColor: '#f5f0eb',
      duration: 1.2,
      ease: 'power3.out',
    }, '-=0.8')

    // Subtitle
    tl.fromTo(subtitleRef.current, { y: 20, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
    }, '-=0.6')

    // CTA
    tl.fromTo(ctaRef.current, { y: 20, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
    }, '-=0.4')

    // Scroll indicator
    tl.fromTo(scrollRef.current, { opacity: 0 }, {
      opacity: 1, duration: 1, ease: 'power2.out',
    }, '-=0.3')
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Scene */}
      <HeroScene />

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/30 pointer-events-none z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-bg/20 via-transparent to-bg/20 pointer-events-none z-[1]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        {/* Tagline */}
        <p
          ref={tagRef}
          className="font-body text-[10px] tracking-[0.6em] uppercase text-gold/50 mb-8 opacity-0"
        >
          {t('hero.tagline', lang)}
        </p>

        {/* Title */}
        <MagneticTitle
          className="font-display text-5xl sm:text-6xl md:text-8xl lg:text-[9rem] font-light leading-[0.9] tracking-tight"
          enabled={heroReady}
        >
          <span ref={title1Ref} className="block opacity-0">
            {t('hero.title1', lang)}
          </span>
          <span ref={title2Ref} className="block italic text-gradient-gold opacity-0 mt-2">
            {t('hero.title2', lang)}
          </span>
        </MagneticTitle>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="mt-10 font-body text-sm md:text-base tracking-wider text-cream/30 opacity-0"
        >
          {t('hero.subtitle', lang)}
        </p>

        {/* CTA */}
        <a
          ref={ctaRef}
          href="#collections"
          className="inline-block mt-10 font-body text-[11px] tracking-[0.3em] uppercase text-gold border border-gold/20 hover:border-gold/50 px-10 py-4 rounded-none transition-all duration-500 hover:bg-gold/5 magnetic-btn opacity-0"
          data-cursor-hover
          onClick={(e) => {
            e.preventDefault()
            const el = document.querySelector('#collections')
            if (el) {
              gsap.to(window, {
                scrollTo: { y: el, autoKill: false },
                duration: 1.6,
                ease: 'power3.inOut',
              })
            }
          }}
        >
          {t('hero.cta', lang)}
        </a>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-0 z-10"
      >
        <span className="font-body text-[9px] tracking-[0.5em] uppercase text-cream/15">
          {t('hero.scroll', lang)}
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-gold/20 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
