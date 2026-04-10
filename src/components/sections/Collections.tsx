import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TiltCard from '../ui/TiltCard'
import type { Lang } from '../../i18n/translations'
import { t } from '../../i18n/translations'

gsap.registerPlugin(ScrollTrigger)

interface CollectionsProps {
  lang: Lang
}

const cardAccents = [
  { gradient: 'from-gold/6 to-charcoal-light/80', pattern: 'diagonal' },
  { gradient: 'from-rose-muted/5 to-charcoal-light/80', pattern: 'dots' },
  { gradient: 'from-gold-dark/5 to-charcoal-light/80', pattern: 'lines' },
  { gradient: 'from-gold-light/4 to-charcoal-light/80', pattern: 'grid' },
]

function CollectionCard({
  item,
  index,
  viewText,
}: {
  item: { title: string; category: string; description: string }
  index: number
  viewText: string
}) {
  const [isHovered, setIsHovered] = useState(false)
  const accent = cardAccents[index % cardAccents.length]

  return (
    <div
      className="w-[80vw] md:w-[45vw] lg:w-[35vw] flex-shrink-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <TiltCard tiltIntensity={2}>
        {/* Image placeholder — editorial style */}
        <div className={`aspect-[3/4] bg-gradient-to-b ${accent.gradient} relative overflow-hidden`}>
          <div className="absolute inset-0 dot-pattern opacity-20" />

          {/* Abstract SVG art per card */}
          <div className="absolute inset-0 flex items-center justify-center">
            {index % 4 === 0 && (
              <svg viewBox="0 0 200 300" className="w-full h-full opacity-[0.04]" fill="none">
                <line x1="100" y1="20" x2="100" y2="280" stroke="#c9a96e" strokeWidth="0.5" />
                <circle cx="100" cy="150" r="80" stroke="#c9a96e" strokeWidth="0.5" />
                <circle cx="100" cy="150" r="40" stroke="#c9a96e" strokeWidth="0.5" />
              </svg>
            )}
            {index % 4 === 1 && (
              <svg viewBox="0 0 200 300" className="w-full h-full opacity-[0.04]" fill="none">
                {Array.from({ length: 12 }).map((_, i) => (
                  <line key={i} x1={20 + i * 15} y1="0" x2={20 + i * 15 - 40} y2="300" stroke="#c9a96e" strokeWidth="0.5" />
                ))}
              </svg>
            )}
            {index % 4 === 2 && (
              <svg viewBox="0 0 200 300" className="w-full h-full opacity-[0.04]" fill="none">
                <path d="M 40 280 Q 100 20 160 280" stroke="#c9a96e" strokeWidth="0.5" />
                <path d="M 60 280 Q 100 50 140 280" stroke="#c9a96e" strokeWidth="0.5" />
              </svg>
            )}
            {index % 4 === 3 && (
              <svg viewBox="0 0 200 300" className="w-full h-full opacity-[0.04]" fill="none">
                <rect x="50" y="80" width="100" height="140" stroke="#c9a96e" strokeWidth="0.5" />
                <rect x="70" y="110" width="60" height="80" stroke="#c9a96e" strokeWidth="0.5" />
              </svg>
            )}
          </div>

          {/* Collection number */}
          <span className="absolute top-6 right-6 font-display text-sm font-light text-gold/10 tracking-widest">
            {String(index + 1).padStart(2, '0')}
          </span>

          {/* Category tag */}
          <span className="absolute top-6 left-6 font-body text-[9px] tracking-[0.3em] uppercase text-gold/20">
            {item.category}
          </span>

          {/* Hover overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-transparent flex items-end p-8 transition-opacity duration-600 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-gold flex items-center gap-3">
              {viewText}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="p-8">
          <h3 className="font-display text-3xl md:text-4xl font-light text-cream/90 italic">
            {item.title}
          </h3>
          <p className="mt-4 font-body text-sm text-cream/30 leading-relaxed">
            {item.description}
          </p>
        </div>
      </TiltCard>
    </div>
  )
}

export default function Collections({ lang }: CollectionsProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  const items = t('collections.items', lang) as Array<{
    title: string
    category: string
    description: string
  }>

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const totalWidth = track.scrollWidth - window.innerWidth

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: () => `+=${totalWidth}`,
      pin: true,
      scrub: 1.2,
      anticipatePin: 1,
      onUpdate: (self) => {
        gsap.set(track, { x: -self.progress * totalWidth })
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${self.progress})`
        }
      },
    })

    // Stagger cards
    const cards = track.querySelectorAll('.collection-card')
    gsap.fromTo(cards, { y: 80, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.15,
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    })

    return () => {
      st.kill()
    }
  }, [])

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ height: '100vh' }}
    >
      {/* Fixed header */}
      <div className="absolute top-0 left-0 right-0 z-10 pt-32 px-8 md:px-16 pb-8">
        <div className="flex items-end justify-between max-w-[95vw] mx-auto">
          <div>
            <p className="font-body text-[10px] tracking-[0.5em] uppercase text-gold/30 mb-5">
              {t('collections.tag', lang)}
            </p>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-cream/90 italic scramble-title">
              {t('collections.title', lang)}
            </h2>
            <p className="mt-4 font-body text-sm text-cream/25 max-w-md">
              {t('collections.subtitle', lang)}
            </p>
          </div>
          {/* Progress */}
          <div className="hidden md:flex items-center gap-4 mb-3">
            <div className="w-40 h-[1px] bg-cream/5 overflow-hidden">
              <div
                ref={progressRef}
                className="h-full bg-gold/30 origin-left"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal track */}
      <div
        ref={trackRef}
        className="flex items-center gap-10 px-8 md:px-16 absolute top-0 left-0 h-full"
        style={{ paddingTop: '14rem' }}
      >
        <div className="flex-shrink-0 w-[5vw]" />
        {items.map((item, i) => (
          <div key={item.title} className="collection-card opacity-0">
            <CollectionCard
              item={item}
              index={i}
              viewText={t('collections.viewAll', lang) as string}
            />
          </div>
        ))}
        <div className="flex-shrink-0 w-[10vw]" />
      </div>
    </section>
  )
}
