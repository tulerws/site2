import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Lang } from '../../i18n/translations'
import { t } from '../../i18n/translations'
import CollectionScene from '../three/CollectionScene'

gsap.registerPlugin(ScrollTrigger)

interface CollectionsProps {
  lang: Lang
}

function CollectionSlide({
  item,
  index,
  viewText,
}: {
  item: { title: string; category: string; description: string }
  index: number
  viewText: string
}) {
  const slideRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  const isReversed = index % 2 !== 0

  useEffect(() => {
    const slide = slideRef.current
    const image = imageRef.current
    const text = textRef.current
    if (!slide || !image || !text) return

    // Image parallax — moves slower than scroll for depth
    gsap.fromTo(image,
      { y: 80, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 1.2, ease: 'power3.out',
        scrollTrigger: {
          trigger: slide,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    // Text elements stagger in
    const textChildren = text.children
    gsap.fromTo(textChildren,
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: slide,
          start: 'top 65%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    // Parallax on image during scroll-through
    gsap.fromTo(image,
      { yPercent: -8 },
      {
        yPercent: 8, ease: 'none',
        scrollTrigger: {
          trigger: slide,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      }
    )
  }, [])

  return (
    <div
      ref={slideRef}
      className="min-h-screen flex items-center py-20 md:py-0"
    >
      <div className={`w-full grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-0 px-8 md:px-16 ${isReversed ? '' : ''}`}>
        {/* Image / 3D Scene */}
        <div
          ref={imageRef}
          className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'} opacity-0`}
        >
          <div
            className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden"
            style={{ background: `linear-gradient(${135 + index * 30}deg, #141414, #1a1916)` }}
          >
            {/* 3D scene */}
            <CollectionScene index={index} />

            {/* Collection number — oversized watermark */}
            <span className="absolute -top-4 -right-2 font-display text-[10rem] md:text-[16rem] font-normal text-ivory/[0.02] leading-none select-none pointer-events-none">
              {String(index + 1).padStart(2, '0')}
            </span>

            {/* Category badge */}
            <span className="absolute top-8 left-8 font-accent text-[10px] tracking-[0.4em] uppercase text-gold/25">
              {item.category}
            </span>

            {/* Bottom gradient */}
            <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
              style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.6), transparent)' }} />
          </div>
        </div>

        {/* Text content */}
        <div
          ref={textRef}
          className={`lg:col-span-5 flex flex-col justify-center ${isReversed ? 'lg:order-1 lg:pr-16 xl:pr-24' : 'lg:order-2 lg:pl-16 xl:pl-24'}`}
        >
          {/* Tag line */}
          <p className="font-accent text-[10px] tracking-[0.5em] uppercase text-gold/30 mb-6">
            {item.category}
          </p>

          {/* Title */}
          <h3 className="font-display text-5xl md:text-7xl lg:text-8xl font-normal text-ivory/80 italic tracking-tight leading-[0.95]">
            {item.title}
          </h3>

          {/* Decorative line */}
          <div className="mt-8 mb-8 h-[1px] w-16" style={{ background: 'linear-gradient(90deg, #c9a96e, transparent)' }} />

          {/* Description */}
          <p className="font-body text-sm md:text-base text-ivory/25 leading-[2] max-w-md">
            {item.description}
          </p>

          {/* CTA */}
          <div className="mt-10">
            <a
              href="#"
              className="inline-flex items-center gap-3 font-accent text-[10px] tracking-[0.3em] uppercase text-gold/50 hover:text-gold/80 transition-colors duration-500 group"
            >
              {viewText}
              <svg className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Collections({ lang }: CollectionsProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)

  const items = t('collections.items', lang) as Array<{
    title: string
    category: string
    description: string
  }>

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    // Section title reveal
    gsap.fromTo(titleRef.current, { y: 60, opacity: 0 }, {
      y: 0, opacity: 1, duration: 1.2, ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    })
  }, [])

  return (
    <section id="collections" ref={sectionRef} className="relative">
      {/* Section header — full-width intro */}
      <div className="min-h-[60vh] flex flex-col justify-center px-8 md:px-16">
        <div ref={titleRef} className="opacity-0">
          <p className="font-accent text-[10px] tracking-[0.5em] uppercase text-gold/20 mb-6">
            {t('collections.tag', lang)}
          </p>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-normal text-ivory/80 italic">
            {t('collections.title', lang)}
          </h2>
        </div>
      </div>

      {/* Collection slides — vertical, alternating layout */}
      {items.map((item, i) => (
        <CollectionSlide
          key={item.title}
          item={item}
          index={i}
          viewText={t('collections.viewAll', lang) as string}
        />
      ))}
    </section>
  )
}
