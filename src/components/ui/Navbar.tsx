import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import type { Lang } from '../../i18n/translations'
import { t } from '../../i18n/translations'

gsap.registerPlugin(ScrollToPlugin)

interface NavbarProps {
  lang: Lang
}

const smoothScrollTo = (href: string) => {
  const target = document.querySelector(href)
  if (target) {
    const y = target.getBoundingClientRect().top + window.scrollY
    gsap.to(window, {
      scrollTo: { y, autoKill: false },
      duration: 1.6,
      ease: 'power3.inOut',
    })
  }
}

export default function Navbar({ lang }: NavbarProps) {
  const navRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLSpanElement>(null)
  const logoAnimating = useRef(false)

  const links = [
    { label: t('nav.collections', lang), href: '#collections' },
    { label: t('nav.atelier', lang), href: '#atelier' },
    { label: t('nav.heritage', lang), href: '#heritage' },
    { label: t('nav.editorial', lang), href: '#editorial' },
    { label: t('nav.contact', lang), href: '#contact' },
  ]

  const toggleLangHref = lang === 'pt' ? '/en/' : '/'

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    gsap.fromTo(
      nav,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 6.5 }
    )

    let lastScroll = 0
    const handleScroll = () => {
      const currentScroll = window.scrollY
      if (currentScroll > lastScroll && currentScroll > 100) {
        gsap.to(nav, { y: -100, duration: 0.5, ease: 'power2.inOut' })
      } else {
        gsap.to(nav, { y: 0, duration: 0.5, ease: 'power2.inOut' })
      }
      lastScroll = currentScroll
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 px-8 md:px-16 py-7 flex items-center justify-between opacity-0"
    >
      {/* Logo */}
      <a
        href={lang === 'pt' ? '/' : `/${lang}/`}
        className="font-logo text-xl font-medium tracking-[0.08em] uppercase"
        data-cursor-hover
        data-nav-logo
        onClick={(e) => {
          e.preventDefault()
          if (logoAnimating.current) return
          logoAnimating.current = true
          const floatLogo = document.querySelector('[data-nav-logo-float]') as HTMLElement
          const target = floatLogo || logoRef.current
          if (!target) { logoAnimating.current = false; return }
          const tl = gsap.timeline({
            onComplete: () => { logoAnimating.current = false },
          })
          tl.to(target, {
            letterSpacing: '8vw',
            duration: 0.7,
            ease: 'power2.out',
          })
          tl.to(target, {
            letterSpacing: '0.08em',
            duration: 0.8,
            ease: 'power3.inOut',
          })
        }}
      >
        <span ref={logoRef} className="text-gradient-gold inline-block">ETHEREAL</span>
      </a>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-12">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => {
              e.preventDefault()
              smoothScrollTo(link.href)
            }}
            className="nav-link font-body text-[11px] tracking-[0.2em] uppercase text-cream/40 hover:text-gold-light transition-colors duration-400"
            data-cursor-hover
          >
            {link.label}
          </a>
        ))}
        <a
          href={toggleLangHref}
          className="ml-4 font-body text-[10px] tracking-[0.25em] uppercase text-gold/40 hover:text-gold border border-gold/10 hover:border-gold/30 px-4 py-1.5 rounded-full transition-all duration-400"
          data-cursor-hover
        >
          {t('nav.lang', lang)}
        </a>
      </div>
    </nav>
  )
}
