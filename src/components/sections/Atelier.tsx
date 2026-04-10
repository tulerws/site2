import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Lang } from '../../i18n/translations'
import { t } from '../../i18n/translations'

gsap.registerPlugin(ScrollTrigger)

interface AtelierProps {
  lang: Lang
}

function AnimatedStat({ number, label, delay }: { number: string; label: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    gsap.fromTo(el, { y: 30, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      delay,
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none reverse',
      },
    })

    const numEl = el.querySelector('.stat-num')
    if (!numEl) return
    const raw = number.replace(/[^0-9]/g, '')
    const suffix = number.replace(/[0-9]/g, '')
    const target = parseInt(raw) || 0

    const counter = { val: 0 }
    gsap.to(counter, {
      val: target,
      duration: 2.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none reverse',
      },
      onUpdate: () => {
        numEl.textContent = Math.round(counter.val) + suffix
      },
    })
  }, [number, delay])

  return (
    <div ref={ref} className="text-center opacity-0">
      <div className="stat-num font-display text-4xl md:text-5xl font-light text-gradient-gold mb-2 italic">{number}</div>
      <div className="font-body text-[10px] tracking-[0.4em] uppercase text-cream/25">{label}</div>
    </div>
  )
}

export default function Atelier({ lang }: AtelierProps) {
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const text1Ref = useRef<HTMLParagraphElement>(null)
  const text2Ref = useRef<HTMLParagraphElement>(null)
  const dividerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: headlineRef.current,
        start: 'top 78%',
        toggleActions: 'play none none reverse',
      },
    })

    tl.fromTo(headlineRef.current, { y: 50, opacity: 0 }, {
      y: 0, opacity: 1, duration: 1.2, ease: 'power3.out',
    })
    tl.fromTo(descRef.current, { y: 30, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
    }, '-=0.6')
    tl.fromTo(dividerRef.current, { scaleX: 0 }, {
      scaleX: 1, duration: 1, ease: 'power3.inOut',
    }, '-=0.3')
    tl.fromTo(text1Ref.current, { y: 30, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
    }, '-=0.4')
    tl.fromTo(text2Ref.current, { y: 30, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
    }, '-=0.5')
  }, [])

  return (
    <section id="atelier" className="relative py-40 md:py-56 px-8 md:px-16 overflow-hidden">
      {/* Subtle glow */}
      <div data-speed="-0.2" className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-gold/[0.02] rounded-full blur-[200px]" />
      <div data-speed="0.15" className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-rose-muted/[0.02] rounded-full blur-[180px]" />

      <div className="max-w-5xl mx-auto">
        {/* Tag */}
        <p className="font-body text-[10px] tracking-[0.5em] uppercase text-gold/25 mb-12">
          {t('atelier.tag', lang)}
        </p>

        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-display text-3xl md:text-5xl lg:text-6xl font-light text-cream/90 italic leading-tight max-w-4xl opacity-0 scramble-title"
        >
          {t('atelier.title', lang)}
        </h2>

        {/* Description */}
        <p
          ref={descRef}
          className="mt-8 font-body text-base md:text-lg text-cream/35 max-w-2xl leading-relaxed opacity-0"
        >
          {t('atelier.description', lang)}
        </p>

        {/* Divider */}
        <div
          ref={dividerRef}
          className="mt-16 mb-16 divider-gold origin-left"
          style={{ transform: 'scaleX(0)' }}
        />

        {/* Two-column text */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 mb-24">
          <p
            ref={text1Ref}
            className="font-body text-sm md:text-base text-cream/35 leading-[1.9] opacity-0"
          >
            {t('atelier.text1', lang)}
          </p>
          <p
            ref={text2Ref}
            className="font-body text-sm md:text-base text-cream/25 leading-[1.9] opacity-0"
          >
            {t('atelier.text2', lang)}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-10 max-w-2xl mx-auto">
          {(t('atelier.stats', lang) as Array<{ number: string; label: string }>).map((stat, i) => (
            <AnimatedStat
              key={stat.label}
              number={stat.number}
              label={stat.label}
              delay={i * 0.12}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
