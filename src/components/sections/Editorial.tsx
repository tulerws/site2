import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Lang } from '../../i18n/translations'
import { t } from '../../i18n/translations'

gsap.registerPlugin(ScrollTrigger)

interface EditorialProps {
  lang: Lang
}

const editorialAccents = [
  'from-gold/5 to-charcoal-light',
  'from-rose-muted/4 to-charcoal-light',
  'from-gold-dark/4 to-charcoal-light',
  'from-gold-light/3 to-charcoal-light',
  'from-rose-light/3 to-charcoal-light',
  'from-gold-muted/4 to-charcoal-light',
]

export default function Editorial({ lang }: EditorialProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const items = t('editorial.items', lang) as Array<{
    title: string
    category: string
  }>

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.editorial-card')
    if (!cards) return

    gsap.fromTo(
      cards,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    )
  }, [])

  return (
    <section
      id="editorial"
      ref={sectionRef}
      className="relative py-40 md:py-56 px-8 md:px-16 overflow-hidden"
    >
      <div data-speed="0.1" className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-gold/[0.015] rounded-full blur-[200px]" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
          <div>
            <p className="font-body text-[10px] tracking-[0.5em] uppercase text-gold/25 mb-5">
              {t('editorial.tag', lang)}
            </p>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-cream/90 italic scramble-title">
              {t('editorial.title', lang)}
            </h2>
          </div>
          <p className="mt-6 md:mt-0 font-body text-sm text-cream/25 max-w-sm leading-relaxed">
            {t('editorial.subtitle', lang)}
          </p>
        </div>

        {/* Masonry-like grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => {
            const isHovered = hoveredIndex === i
            const isTall = i % 3 === 0
            const gradient = editorialAccents[i % editorialAccents.length]

            return (
              <div
                key={item.title}
                className={`editorial-card opacity-0 group relative overflow-hidden ${
                  isTall ? 'md:row-span-2' : ''
                }`}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className={`relative ${
                    isTall ? 'aspect-[2/3]' : 'aspect-[4/3]'
                  } bg-gradient-to-b ${gradient} overflow-hidden`}
                >
                  <div className="absolute inset-0 dot-pattern opacity-15" />

                  {/* Number */}
                  <span className="absolute top-5 left-5 font-display text-[11px] font-light text-gold/15 tracking-widest">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Hover info */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/40 to-transparent flex flex-col justify-end p-8 transition-opacity duration-500 ${
                      isHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <span className="font-body text-[9px] tracking-[0.3em] uppercase text-gold/50 mb-2">
                      {item.category}
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl font-light text-cream/90 italic">
                      {item.title}
                    </h3>
                  </div>

                  {/* Border on hover */}
                  <div
                    className={`absolute inset-0 border transition-all duration-500 ${
                      isHovered ? 'border-gold/15' : 'border-transparent'
                    }`}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
