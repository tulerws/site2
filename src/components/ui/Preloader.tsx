import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import type { Lang } from '../../i18n/translations'
import { t } from '../../i18n/translations'

interface PreloaderProps {
  lang: Lang
  onComplete: () => void
}

export default function Preloader({ lang, onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const nameRef = useRef<HTMLSpanElement>(null)
  const nameFloatRef = useRef<HTMLSpanElement>(null)
  const progressWrapRef = useRef<HTMLDivElement>(null)
  const textLineRef = useRef<HTMLParagraphElement>(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const container = containerRef.current
    const counter = counterRef.current
    const name = nameRef.current
    const nameFloat = nameFloatRef.current
    const progressWrap = progressWrapRef.current
    const textLine = textLineRef.current
    if (!container || !counter || !name || !nameFloat || !progressWrap || !textLine) return

    document.body.style.overflow = 'hidden'

    // Counter animation
    const counterAnim = { val: 0 }
    gsap.to(counterAnim, {
      val: 100,
      duration: 3.5,
      ease: 'power2.inOut',
      onUpdate: () => {
        const v = Math.round(counterAnim.val)
        setCount(v)
        counter.textContent = String(v).padStart(3, '0')
      },
      onComplete: () => {
        // After count reaches 100, start the reveal sequence
        const tl = gsap.timeline()

        // Fade out counter, progress bar, text line
        tl.to([counter, progressWrap, textLine], {
          opacity: 0,
          y: -20,
          duration: 0.6,
          ease: 'power2.in',
          stagger: 0.05,
        })

        // ETHEREAL turns gold
        tl.to(name, {
          backgroundImage: 'linear-gradient(135deg, #d4c5a9 0%, #c9a96e 50%, #a08545 100%)',
          duration: 0.8,
          ease: 'power2.out',
        }, '-=0.3')

        // Pre-calculate center position for the float element at target size
        const targetFontSize = 72
        nameFloat.style.fontSize = `${targetFontSize}px`
        nameFloat.style.letterSpacing = '0.3em'
        const floatW = nameFloat.offsetWidth
        const floatH = nameFloat.offsetHeight
        const centerX = (window.innerWidth - floatW) / 2
        const centerY = (window.innerHeight - floatH) / 2

        // Reset float to match name's current position
        const nameRect = name.getBoundingClientRect()
        nameFloat.style.fontSize = `${nameRect.height * 0.85}px`
        nameFloat.style.letterSpacing = getComputedStyle(name).letterSpacing
        nameFloat.style.left = `${nameRect.left}px`
        nameFloat.style.top = `${nameRect.top}px`
        nameFloat.style.opacity = '1'
        name.style.visibility = 'hidden'

        // Grow + move to center in a straight path
        tl.to(nameFloat, {
          fontSize: targetFontSize,
          letterSpacing: '0.3em',
          left: centerX,
          top: centerY,
          duration: 1,
          ease: 'power3.inOut',
        })

        // Hold
        tl.to({}, { duration: 0.5 })

        // Shrink + fly to navbar position (top-left)
        tl.to(nameFloat, {
          fontSize: 22,
          letterSpacing: '0.08em',
          left: 48,
          top: 24,
          duration: 0.9,
          ease: 'power3.inOut',
        })

        // Fade container
        tl.to(container, {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.in',
        }, '-=0.3')

        tl.call(() => {
          // Reparent float to body
          if (nameFloat.parentElement !== document.body) {
            document.body.appendChild(nameFloat)
          }
          container.style.display = 'none'
          document.body.style.overflow = ''

          // Hide the navbar's inner logo span
          const navLogo = document.querySelector('[data-nav-logo] span')
          if (navLogo) (navLogo as HTMLElement).style.visibility = 'hidden'

          onComplete()
        })
      },
    })

    return () => {
      gsap.killTweensOf(counterAnim)
    }
  }, [])

  return (
    <>
      <div
        ref={containerRef}
        className="fixed inset-0 z-[9999] bg-bg flex flex-col items-center justify-center"
      >
        {/* Counter */}
        <span
          ref={counterRef}
          className="font-display text-[15vw] md:text-[10vw] font-light text-cream/10 tracking-widest absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none"
        >
          000
        </span>

        {/* Brand Name */}
        <span
          ref={nameRef}
          className="font-logo text-2xl md:text-4xl font-medium tracking-[0.25em] uppercase text-cream/90 relative z-10"
          style={{
            backgroundImage: 'linear-gradient(135deg, #f5f0eb 0%, rgba(245,240,235,0.8) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          ETHEREAL
        </span>

        {/* Entering text */}
        <p
          ref={textLineRef}
          className="mt-6 font-body text-[10px] tracking-[0.5em] uppercase text-gold-muted/40"
        >
          {t('preloader.entering', lang)}
        </p>

        {/* Progress bar */}
        <div ref={progressWrapRef} className="mt-8 w-48 h-[1px] bg-cream/5 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-gold/40 to-gold-light/30 origin-left transition-transform duration-100"
            style={{ transform: `scaleX(${count / 100})` }}
          />
        </div>
      </div>

      {/* Floating ETHEREAL for animation */}
      <span
        ref={nameFloatRef}
        className="fixed z-[10000] font-logo font-medium uppercase pointer-events-none select-none"
        style={{
          opacity: 0,
          backgroundImage: 'linear-gradient(135deg, #d4c5a9 0%, #c9a96e 50%, #a08545 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
        data-nav-logo-float
      >
        ETHEREAL
      </span>
    </>
  )
}
