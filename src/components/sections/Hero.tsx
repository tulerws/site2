import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import HeroScene from '../three/HeroScene'
import type { Lang } from '../../i18n/translations'
import { t } from '../../i18n/translations'

gsap.registerPlugin(ScrollToPlugin)

interface HeroProps {
  lang: Lang
}

export default function Hero({ lang }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const title1Ref = useRef<HTMLSpanElement>(null)
  const title2Ref = useRef<HTMLSpanElement>(null)
  const tagRef = useRef<HTMLParagraphElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 4.5 })

    // Title lines reveal — clip from bottom
    tl.fromTo(title1Ref.current, {
      y: 80,
      opacity: 0,
      clipPath: 'inset(100% 0 0 0)',
    }, {
      y: 0,
      opacity: 1,
      clipPath: 'inset(0% 0 0 0)',
      duration: 1.4,
      ease: 'power4.out',
    })

    tl.fromTo(title2Ref.current, {
      y: 80,
      opacity: 0,
      clipPath: 'inset(100% 0 0 0)',
    }, {
      y: 0,
      opacity: 1,
      clipPath: 'inset(0% 0 0 0)',
      duration: 1.4,
      ease: 'power4.out',
    }, '-=1.0')

    // Horizontal line extends
    tl.fromTo(lineRef.current, { scaleX: 0 }, {
      scaleX: 1,
      duration: 1,
      ease: 'power3.inOut',
    }, '-=0.8')

    // Tagline + subtitle
    tl.fromTo(tagRef.current, { y: 15, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
    }, '-=0.5')

    tl.fromTo(subtitleRef.current, { y: 15, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
    }, '-=0.5')

    // Scroll indicator
    tl.fromTo(scrollRef.current, { opacity: 0 }, {
      opacity: 1, duration: 1.2, ease: 'power2.out',
    }, '-=0.3')
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-screen overflow-hidden"
    >
      {/* 3D Scene — the protagonist */}
      <HeroScene />

      {/* Subtle edge vignette */}
      <div className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 50%, #0a0a0a 100%)',
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none z-[1]"
        style={{
          background: 'linear-gradient(to top, #0a0a0a, transparent)',
        }}
      />

      {/* Content — asymmetric placement, pushed to bottom-left */}
      <div className="absolute bottom-24 left-8 md:left-16 z-10 max-w-3xl">
        {/* Title */}
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] font-normal leading-[0.85] tracking-tight">
          <span ref={title1Ref} className="block text-ivory opacity-0">
            {t('hero.title1', lang)}
          </span>
          <span ref={title2Ref} className="block text-ivory/60 italic mt-1 opacity-0">
            {t('hero.title2', lang)}
          </span>
        </h1>

        {/* Gold thread line */}
        <div
          ref={lineRef}
          className="mt-8 h-[1px] w-32 origin-left"
          style={{
            background: 'linear-gradient(90deg, #c9a96e, transparent)',
            transform: 'scaleX(0)',
          }}
        />

        {/* Tag */}
        <p
          ref={tagRef}
          className="mt-6 font-accent text-[11px] tracking-[0.5em] uppercase text-gold/40 opacity-0"
        >
          {t('hero.tagline', lang)}
        </p>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="mt-4 font-body text-sm text-ivory/25 max-w-md leading-relaxed opacity-0"
        >
          {t('hero.subtitle', lang)}
        </p>
      </div>

      {/* Scroll indicator — bottom right */}
      <div
        ref={scrollRef}
        className="absolute bottom-12 right-8 md:right-16 flex flex-col items-center gap-3 opacity-0 z-10"
      >
        <span className="font-body text-[9px] tracking-[0.4em] uppercase text-ivory/10">
          {t('hero.scroll', lang)}
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold/15 to-transparent" />
      </div>
    </section>
  )
}
