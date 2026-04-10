import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface MarqueeProps {
  text: string
  direction?: 'left' | 'right'
}

export default function Marquee({ text, direction = 'left' }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const items = track.querySelectorAll('.marquee-item')
    const w = (items[0] as HTMLElement)?.offsetWidth || 0

    // Base scroll
    gsap.to(items, {
      x: direction === 'left' ? -w : w,
      duration: 30,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x: number) => {
          return parseFloat(String(x)) % w
        }),
      },
    })

    // Speed up on scroll
    ScrollTrigger.create({
      trigger: track,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const velocity = Math.abs(self.getVelocity()) / 1000
        const boost = Math.min(velocity * 0.3, 4)
        gsap.to(track, {
          timeScale: 1 + boost,
          duration: 0.5,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      },
    })
  }, [text, direction])

  return (
    <div className="overflow-hidden py-8 border-y border-cream/[0.03]">
      <div ref={trackRef} className="flex whitespace-nowrap">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="marquee-item flex-shrink-0 font-display text-[13px] md:text-[15px] tracking-[0.4em] uppercase text-gold/10 px-8"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}
