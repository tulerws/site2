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
  const titleRef = useRef<HTMLHeadingElement>(null)
  const text1Ref = useRef<HTMLParagraphElement>(null)
  const text2Ref = useRef<HTMLParagraphElement>(null)
  const quoteRef = useRef<HTMLBlockquoteElement>(null)
  const authorRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
        toggleActions: 'play none none reverse',
      },
    })

    tl.fromTo(titleRef.current, { y: 60, opacity: 0 }, {
      y: 0, opacity: 1, duration: 1.2, ease: 'power3.out',
    })

    tl.fromTo(text1Ref.current, { y: 40, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
    }, '-=0.6')

    tl.fromTo(text2Ref.current, { y: 40, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
    }, '-=0.5')

    // Quote with word-by-word reveal
    const quoteEl = quoteRef.current
    if (quoteEl) {
      const text = quoteEl.textContent || ''
      const words = text.split(' ')
      quoteEl.innerHTML = words
        .map((w) => `<span class="inline-block opacity-0">${w}</span>`)
        .join(' ')

      const spans = quoteEl.querySelectorAll('span')
      gsap.fromTo(spans, { opacity: 0, y: 10 }, {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: quoteEl,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
    }

    tl.fromTo(authorRef.current, { opacity: 0 }, {
      opacity: 1, duration: 0.8, ease: 'power2.out',
    }, '+=0.5')
  }, [])

  return (
    <section
      id="heritage"
      ref={sectionRef}
      className="relative py-40 md:py-56 px-8 md:px-16 overflow-hidden"
    >
      {/* Background */}
      <div data-speed="-0.15" className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-gold/[0.015] rounded-full blur-[250px]" />

      <div className="max-w-4xl mx-auto">
        {/* Tag */}
        <p className="font-body text-[10px] tracking-[0.5em] uppercase text-gold/25 mb-12">
          {t('heritage.tag', lang)}
        </p>

        {/* Title */}
        <h2
          ref={titleRef}
          className="font-display text-3xl md:text-5xl lg:text-6xl font-light text-cream/90 italic leading-tight opacity-0 scramble-title"
        >
          {t('heritage.title', lang)}
        </h2>

        {/* Text columns */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
          <p
            ref={text1Ref}
            className="font-body text-sm md:text-base text-cream/35 leading-[1.9] opacity-0"
          >
            {t('heritage.text1', lang)}
          </p>
          <p
            ref={text2Ref}
            className="font-body text-sm md:text-base text-cream/25 leading-[1.9] opacity-0"
          >
            {t('heritage.text2', lang)}
          </p>
        </div>

        {/* Divider */}
        <div className="my-20 divider-gold" />

        {/* Quote */}
        <blockquote
          ref={quoteRef}
          className="font-display text-2xl md:text-4xl font-light text-cream/70 italic leading-relaxed text-center max-w-3xl mx-auto"
        >
          {t('heritage.quote', lang)}
        </blockquote>

        <p
          ref={authorRef}
          className="mt-8 font-body text-[11px] tracking-[0.3em] uppercase text-gold/40 text-center opacity-0"
        >
          {t('heritage.quoteAuthor', lang)}
        </p>
      </div>
    </section>
  )
}
