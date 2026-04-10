import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Lang } from '../../i18n/translations'
import { t } from '../../i18n/translations'

gsap.registerPlugin(ScrollTrigger)

interface ContactProps {
  lang: Lang
}

export default function Contact({ lang }: ContactProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const waveCanvasRef = useRef<HTMLCanvasElement>(null)
  const [email, setEmail] = useState('')
  const [focused, setFocused] = useState(false)

  // Thread wave background animation
  useEffect(() => {
    const canvas = waveCanvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')!
    const dpr = Math.min(window.devicePixelRatio, 2)

    const resize = () => {
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    let frame: number
    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      const t = performance.now() * 0.001

      ctx.clearRect(0, 0, w, h)

      // Multiple layered wave lines — like a flowing fabric thread
      for (let line = 0; line < 5; line++) {
        const yOffset = line * 6 - 12
        const opacity = 0.07 - line * 0.012
        const lineWidth = 1.8 - line * 0.25
        const phaseShift = line * 0.4

        ctx.beginPath()
        for (let x = 0; x <= w; x += 2) {
          const nx = x / w
          const y = h * 0.5 + yOffset
            + Math.sin(nx * Math.PI * 2.5 + t * 0.6 + phaseShift) * 35
            + Math.sin(nx * Math.PI * 5 - t * 0.4 + phaseShift) * 15
            + Math.sin(nx * Math.PI * 8 + t * 0.9 + phaseShift) * 6

          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = `rgba(201, 169, 110, ${opacity})`
        ctx.lineWidth = lineWidth
        ctx.lineCap = 'round'
        ctx.stroke()
      }

      // Glow layer on the primary wave
      ctx.beginPath()
      for (let x = 0; x <= w; x += 2) {
        const nx = x / w
        const y = h * 0.5
          + Math.sin(nx * Math.PI * 2.5 + t * 0.6) * 35
          + Math.sin(nx * Math.PI * 5 - t * 0.4) * 15
          + Math.sin(nx * Math.PI * 8 + t * 0.9) * 6
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.strokeStyle = 'rgba(201, 169, 110, 0.025)'
      ctx.lineWidth = 12
      ctx.stroke()

      frame = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 60%',
        toggleActions: 'play none none reverse',
      },
    })

    tl.fromTo(lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.4, ease: 'power4.inOut' }
    )

    const els = contentRef.current?.children
    if (els) {
      tl.fromTo(els,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' },
        '-=0.6'
      )
    }
  }, [])

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-32 md:py-48 px-8 md:px-16 overflow-hidden"
    >
      {/* Thread wave animation background */}
      <canvas
        ref={waveCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      <div className="max-w-2xl ml-0 md:ml-[15%] relative z-10">
        {/* Gold thread line */}
        <div
          ref={lineRef}
          className="h-px bg-gold/15 mb-16 origin-left"
          style={{ transform: 'scaleX(0)' }}
        />

        <div ref={contentRef}>
          <p className="font-accent text-[10px] tracking-[0.5em] uppercase text-gold/20 mb-6 opacity-0">
            {t('contact.tag', lang)}
          </p>

          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-normal text-ivory/80 italic leading-tight opacity-0">
            {t('contact.title', lang)}
          </h2>

          <p className="mt-5 font-body text-sm text-ivory/15 leading-relaxed max-w-sm opacity-0">
            {t('contact.subtitle', lang)}
          </p>

          {/* Minimal form — single line input */}
          <form
            className="mt-14 opacity-0"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder={t('contact.placeholder', lang) as string}
                className="w-full bg-transparent border-b border-ivory/5 focus:border-gold/20 py-5 font-body text-sm text-ivory/50 placeholder:text-ivory/10 outline-none transition-colors duration-700"
              />
              <div
                className="absolute bottom-0 left-0 h-px bg-gold/30 transition-all duration-700"
                style={{ width: focused ? '100%' : '0%' }}
              />
            </div>

            <button
              type="submit"
              className="mt-8 font-accent text-[10px] tracking-[0.4em] uppercase text-gold/60 hover:text-gold transition-colors duration-500"
              data-cursor-hover
            >
              {t('contact.cta', lang)} →
            </button>
          </form>

          {/* Contact details */}
          <div className="mt-20 flex gap-12 opacity-0">
            <div>
              <span className="block font-body text-[9px] tracking-[0.3em] uppercase text-ivory/10 mb-2">Email</span>
              <span className="font-body text-xs text-ivory/25">atelier@ethereal.com</span>
            </div>
            <div>
              <span className="block font-body text-[9px] tracking-[0.3em] uppercase text-ivory/10 mb-2">Atelier</span>
              <span className="font-body text-xs text-ivory/25">Paris, France</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
