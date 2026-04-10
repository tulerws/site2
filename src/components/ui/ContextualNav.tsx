import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import type { Lang } from '../../i18n/translations'
import { t } from '../../i18n/translations'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

interface ContextualNavProps {
  lang: Lang
}

const sections = [
  { id: 'hero', key: 'nav.hero' },
  { id: 'collections', key: 'nav.collections' },
  { id: 'atelier', key: 'nav.atelier' },
  { id: 'heritage', key: 'nav.heritage' },
  { id: 'editorial', key: 'nav.editorial' },
  { id: 'contact', key: 'nav.contact' },
]

export default function ContextualNav({ lang }: ContextualNavProps) {
  const dotsRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [labelVisible, setLabelVisible] = useState(false)

  // Show dots after scrolling past hero
  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: document.body,
      start: 'top -100',
      onEnter: () => setVisible(true),
      onLeaveBack: () => setVisible(false),
    })
    return () => { st.kill() }
  }, [])

  // Track active section
  useEffect(() => {
    const triggers = sections.map((sec, i) => {
      const el = document.getElementById(sec.id)
      if (!el) return null
      return ScrollTrigger.create({
        trigger: el,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveIndex(i),
        onEnterBack: () => setActiveIndex(i),
      })
    }).filter(Boolean)

    return () => { triggers.forEach((st) => st?.kill()) }
  }, [])

  // Show label on scroll pause
  useEffect(() => {
    const onScroll = () => {
      setLabelVisible(false)
      if (scrollTimer.current) clearTimeout(scrollTimer.current)
      scrollTimer.current = setTimeout(() => {
        setLabelVisible(true)
      }, 1200)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (scrollTimer.current) clearTimeout(scrollTimer.current)
    }
  }, [])

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (el) {
      gsap.to(window, {
        scrollTo: { y: el, autoKill: false },
        duration: 1.6,
        ease: 'power3.inOut',
      })
    }
    setMenuOpen(false)
  }, [])

  // Menu animation
  useEffect(() => {
    if (!menuRef.current) return
    if (menuOpen) {
      gsap.to(menuRef.current, {
        clipPath: 'circle(150% at calc(100% - 40px) 40px)',
        duration: 0.8,
        ease: 'power4.out',
      })
      gsap.fromTo(
        menuRef.current.querySelectorAll('.menu-item'),
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, duration: 0.5, ease: 'power3.out', delay: 0.2 }
      )
    } else {
      gsap.to(menuRef.current, {
        clipPath: 'circle(0% at calc(100% - 40px) 40px)',
        duration: 0.6,
        ease: 'power4.in',
      })
    }
  }, [menuOpen])

  const toggleLangHref = lang === 'pt' ? '/en/' : '/'

  return (
    <>
      {/* Language toggle — always visible, top-right */}
      <a
        href={toggleLangHref}
        className="fixed top-8 right-8 z-[60] font-body text-[10px] tracking-[0.25em] uppercase text-gold/30 hover:text-gold transition-colors duration-500"
        data-cursor-hover
      >
        {t('nav.lang', lang)}
      </a>

      {/* Menu trigger — top left */}
      <button
        ref={triggerRef}
        onClick={() => setMenuOpen(!menuOpen)}
        className="fixed top-8 left-8 z-[60] w-8 h-8 flex flex-col items-start justify-center gap-[5px] group"
        data-cursor-hover
        aria-label="Menu"
      >
        <span
          className="block h-[1px] bg-gold/40 group-hover:bg-gold transition-all duration-500"
          style={{
            width: menuOpen ? '20px' : '20px',
            transform: menuOpen ? 'rotate(45deg) translateY(3px)' : 'none',
          }}
        />
        <span
          className="block h-[1px] bg-gold/40 group-hover:bg-gold transition-all duration-500"
          style={{
            width: menuOpen ? '20px' : '12px',
            opacity: menuOpen ? 0 : 1,
          }}
        />
        <span
          className="block h-[1px] bg-gold/40 group-hover:bg-gold transition-all duration-500"
          style={{
            width: '20px',
            transform: menuOpen ? 'rotate(-45deg) translateY(-3px)' : 'none',
          }}
        />
      </button>

      {/* Right edge dots */}
      <div
        ref={dotsRef}
        className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4 transition-opacity duration-700"
        style={{ opacity: visible ? 1 : 0, pointerEvents: visible ? 'auto' : 'none' }}
      >
        {sections.map((sec, i) => (
          <button
            key={sec.id}
            onClick={() => scrollToSection(sec.id)}
            className="group relative flex items-center justify-end"
            data-cursor-hover
            aria-label={t(sec.key, lang) as string}
          >
            <div
              className="w-[6px] h-[6px] rounded-full transition-all duration-500"
              style={{
                background: i === activeIndex ? '#c9a96e' : 'rgba(201,169,110,0.15)',
                boxShadow: i === activeIndex ? '0 0 8px rgba(201,169,110,0.3)' : 'none',
                transform: i === activeIndex ? 'scale(1.3)' : 'scale(1)',
              }}
            />
          </button>
        ))}
      </div>

      {/* Floating section label — appears on scroll pause */}
      <div
        ref={labelRef}
        className="fixed left-8 top-1/2 -translate-y-1/2 z-40 transition-all duration-700"
        style={{
          opacity: labelVisible && visible ? 1 : 0,
          transform: `translateY(-50%) translateX(${labelVisible && visible ? '0' : '-20px'})`,
        }}
      >
        <span
          className="font-accent text-[11px] tracking-[0.4em] uppercase text-gold/25"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          {t(sections[activeIndex]?.key || 'nav.hero', lang) as string}
        </span>
      </div>

      {/* Fullscreen menu overlay */}
      <div
        ref={menuRef}
        className="fixed inset-0 z-[55] flex items-center justify-center"
        style={{
          background: 'rgba(10, 10, 10, 0.97)',
          clipPath: 'circle(0% at calc(100% - 40px) 40px)',
        }}
      >
        <nav className="flex flex-col items-center gap-10">
          {sections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => scrollToSection(sec.id)}
              className="menu-item font-display text-4xl md:text-6xl font-normal text-ivory/80 hover:text-gold transition-colors duration-500 tracking-wide opacity-0"
              data-cursor-hover
            >
              {t(sec.key, lang)}
            </button>
          ))}
          <div className="divider-gold w-20 mt-4 mb-2" />
          <a
            href={toggleLangHref}
            className="menu-item font-body text-sm tracking-[0.3em] uppercase text-gold/40 hover:text-gold transition-colors duration-500 opacity-0"
          >
            {lang === 'pt' ? 'English' : 'Português'}
          </a>
        </nav>
      </div>
    </>
  )
}
