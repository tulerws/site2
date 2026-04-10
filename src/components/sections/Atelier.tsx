import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Lang } from '../../i18n/translations'
import { t } from '../../i18n/translations'
import AtelierScene from '../three/AtelierScene'

gsap.registerPlugin(ScrollTrigger)

interface AtelierProps {
  lang: Lang
}

export default function Atelier({ lang }: AtelierProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const textBlockRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    // Title clip reveal
    gsap.fromTo(titleRef.current,
      { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
      {
        clipPath: 'inset(0 0% 0 0)', opacity: 1,
        duration: 1.5, ease: 'power4.inOut',
        scrollTrigger: { trigger: section, start: 'top 70%', toggleActions: 'play none none reverse' },
      }
    )

    // 3D scene fades in (no scale — scale causes Canvas resize jump)
    gsap.fromTo(imageRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.4, ease: 'power2.out',
        scrollTrigger: { trigger: imageRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
      }
    )

    // Text block
    gsap.fromTo(textBlockRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1,
        duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: textBlockRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
      }
    )

    // Stats stagger
    const statEls = statsRef.current?.querySelectorAll('.stat-item')
    if (statEls) {
      gsap.fromTo(statEls,
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1,
          stagger: 0.15, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: statsRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
        }
      )
    }
  }, [])

  const stats = t('atelier.stats', lang) as Array<{ number: string; label: string }>

  return (
    <section id="atelier" ref={sectionRef} className="relative min-h-screen overflow-hidden">
      {/* Full-screen 3D scene background */}
      <div
        ref={imageRef}
        className="absolute inset-0 opacity-0"
        style={{ background: 'linear-gradient(160deg, #131311, #1a1917)' }}
      >
        <AtelierScene />
      </div>

      {/* Centered text overlay */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-8 md:px-16 text-center">
        {/* Tag  */}
        <p className="font-accent text-[10px] tracking-[0.5em] uppercase text-gold/20 mb-8">
          {t('atelier.tag', lang)}
        </p>

        <h2
          ref={titleRef}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-normal text-ivory/85 italic leading-tight opacity-0"
        >
          {t('atelier.title', lang)}
        </h2>

        <div ref={textBlockRef} className="mt-10 max-w-xl opacity-0">
          <p className="font-body text-sm md:text-base text-ivory/30 leading-[2]">
            {t('atelier.description', lang)}
          </p>

          <div className="mt-8 mx-auto h-[1px] w-16" style={{ background: 'linear-gradient(90deg, transparent, #c9a96e, transparent)' }} />

          <p className="mt-8 font-body text-sm text-ivory/20 leading-[2]">
            {t('atelier.text1', lang)}
          </p>
        </div>

        {/* Stats — horizontal, centered */}
        <div ref={statsRef} className="mt-16 flex gap-12 md:gap-20">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-item opacity-0">
              <div className="font-display text-3xl md:text-4xl font-normal text-gold/70 italic">
                {stat.number}
              </div>
              <div className="mt-1 font-body text-[9px] tracking-[0.3em] uppercase text-ivory/15">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
