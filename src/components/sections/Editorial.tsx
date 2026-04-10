import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Lang } from '../../i18n/translations'
import { t } from '../../i18n/translations'

gsap.registerPlugin(ScrollTrigger)

interface EditorialProps {
  lang: Lang
}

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

    cards.forEach((card, i) => {
      gsap.fromTo(card,
        { y: 80 + i * 20, opacity: 0, scale: 0.95 },
        {
          y: 0, opacity: 1, scale: 1,
          duration: 1, ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })
  }, [])

  // Asymmetric broken grid layout classes
  const gridLayouts = [
    'col-span-2 row-span-2 aspect-[3/4]',
    'col-span-1 row-span-1 aspect-square',
    'col-span-1 row-span-2 aspect-[2/3]',
    'col-span-1 row-span-1 aspect-[4/3]',
    'col-span-2 row-span-1 aspect-[16/7]',
    'col-span-1 row-span-1 aspect-square',
  ]

  // Themed SVG visuals per editorial — each unique
  const editorialVisuals: Record<number, React.ReactNode> = {
    0: ( // The Velvet Hour — cascading drape lines
      <svg className="absolute inset-0 w-full h-full opacity-[0.06]" fill="none" viewBox="0 0 200 300" preserveAspectRatio="none">
        {Array.from({ length: 18 }).map((_, j) => (
          <path key={j} d={`M ${15 + j * 10} 0 Q ${15 + j * 10 + Math.sin(j * 0.6) * 20} 150 ${15 + j * 10 - Math.sin(j * 0.4) * 10} 300`} stroke="#c9a96e" strokeWidth="0.4" />
        ))}
      </svg>
    ),
    1: ( // Golden Thread — stitch pattern grid
      <svg className="absolute inset-0 w-full h-full opacity-[0.05]" fill="none" viewBox="0 0 200 200" preserveAspectRatio="none">
        {Array.from({ length: 12 }).map((_, j) => (
          <g key={j}>
            <line x1={0} y1={j * 18} x2={200} y2={j * 18} stroke="#c9a96e" strokeWidth="0.2" strokeDasharray="3 6" />
            <line x1={j * 18} y1={0} x2={j * 18} y2={200} stroke="#c9a96e" strokeWidth="0.2" strokeDasharray="3 6" />
          </g>
        ))}
        <circle cx={100} cy={100} r={40} stroke="#c9a96e" strokeWidth="0.3" />
        <circle cx={100} cy={100} r={65} stroke="#c9a96e" strokeWidth="0.2" />
      </svg>
    ),
    2: ( // Ephemeral — flowing organic curves
      <svg className="absolute inset-0 w-full h-full opacity-[0.05]" fill="none" viewBox="0 0 200 300" preserveAspectRatio="none">
        <path d="M 0 80 Q 60 40 100 80 Q 140 120 200 80" stroke="#c9a96e" strokeWidth="0.5" />
        <path d="M 0 140 Q 50 100 100 140 Q 150 180 200 140" stroke="#c9a96e" strokeWidth="0.4" />
        <path d="M 0 200 Q 70 160 100 200 Q 130 240 200 200" stroke="#c9a96e" strokeWidth="0.3" />
        <ellipse cx={100} cy={150} rx={80} ry={120} stroke="#c9a96e" strokeWidth="0.2" />
      </svg>
    ),
    3: ( // Drape Study — fabric fold curves
      <svg className="absolute inset-0 w-full h-full opacity-[0.06]" fill="none" viewBox="0 0 200 200" preserveAspectRatio="none">
        {Array.from({ length: 8 }).map((_, j) => (
          <path key={j} d={`M 0 ${40 + j * 18} Q 50 ${30 + j * 18} 100 ${40 + j * 18} Q 150 ${50 + j * 18} 200 ${40 + j * 18}`} stroke="#c9a96e" strokeWidth="0.4" />
        ))}
        <path d="M 100 0 L 100 200" stroke="#c9a96e" strokeWidth="0.15" opacity="0.5" />
      </svg>
    ),
    4: ( // Noir et Or — geometric gold composition
      <svg className="absolute inset-0 w-full h-full opacity-[0.05]" fill="none" viewBox="0 0 300 120" preserveAspectRatio="none">
        <rect x={40} y={15} width={80} height={90} stroke="#c9a96e" strokeWidth="0.3" />
        <rect x={55} y={30} width={80} height={90} stroke="#c9a96e" strokeWidth="0.2" />
        <line x1={180} y1={0} x2={180} y2={120} stroke="#c9a96e" strokeWidth="0.2" />
        <circle cx={230} cy={60} r={30} stroke="#c9a96e" strokeWidth="0.3" />
        <line x1={200} y1={60} x2={260} y2={60} stroke="#c9a96e" strokeWidth="0.15" />
      </svg>
    ),
    5: ( // Métier — tools of the trade / compass rose
      <svg className="absolute inset-0 w-full h-full opacity-[0.05]" fill="none" viewBox="0 0 200 200" preserveAspectRatio="none">
        {Array.from({ length: 12 }).map((_, j) => {
          const angle = (j / 12) * Math.PI * 2
          return <line key={j} x1={100} y1={100} x2={100 + Math.cos(angle) * 70} y2={100 + Math.sin(angle) * 70} stroke="#c9a96e" strokeWidth="0.2" />
        })}
        <circle cx={100} cy={100} r={30} stroke="#c9a96e" strokeWidth="0.3" />
        <circle cx={100} cy={100} r={60} stroke="#c9a96e" strokeWidth="0.2" />
        <circle cx={100} cy={100} r={4} fill="#c9a96e" opacity="0.2" />
      </svg>
    ),
  }

  return (
    <section
      id="editorial"
      ref={sectionRef}
      className="relative py-32 md:py-48 px-8 md:px-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header — left aligned */}
        <div className="mb-16 md:mb-24">
          <p className="font-accent text-[10px] tracking-[0.5em] uppercase text-gold/20 mb-5">
            {t('editorial.tag', lang)}
          </p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-normal text-ivory/80 italic">
            {t('editorial.title', lang)}
          </h2>
          <p className="mt-6 font-body text-sm text-ivory/20 max-w-md leading-relaxed">
            {t('editorial.subtitle', lang)}
          </p>
        </div>

        {/* Broken grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4"
        >
          {items.map((item, i) => {
            const isHovered = hoveredIndex === i
            const layout = gridLayouts[i % gridLayouts.length]

            return (
              <div
                key={item.title}
                className={`editorial-card ${layout} relative overflow-hidden opacity-0 group`}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                data-cursor-hover
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(${120 + i * 40}deg, #111110, #181715)`,
                  }}
                >
                  {/* Rich themed SVG per card */}
                  {editorialVisuals[i]}
                </div>

                {/* Number */}
                <span className="absolute top-4 left-4 font-display text-xs font-normal text-gold/10 tracking-widest z-10">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Always-visible category */}
                <span className="absolute top-4 right-4 font-body text-[8px] tracking-[0.25em] uppercase text-gold/15 z-10">
                  {item.category}
                </span>

                {/* Always-visible title at bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 z-10">
                  <h3
                    className="font-display text-lg md:text-xl font-normal text-ivory/40 italic transition-all duration-500"
                    style={{ color: isHovered ? 'rgba(240,236,230,0.8)' : undefined }}
                  >
                    {item.title}
                  </h3>
                </div>

                {/* Hover gradient overlay */}
                <div
                  className="absolute inset-0 z-[5] transition-opacity duration-700"
                  style={{
                    opacity: isHovered ? 1 : 0,
                    background: 'linear-gradient(to top, rgba(10,10,10,0.7) 0%, rgba(10,10,10,0.15) 40%, transparent 100%)',
                  }}
                />

                {/* Subtle border on hover */}
                <div
                  className="absolute inset-0 transition-all duration-500 z-20 pointer-events-none"
                  style={{ boxShadow: isHovered ? 'inset 0 0 0 1px rgba(201,169,110,0.1)' : 'none' }}
                />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
