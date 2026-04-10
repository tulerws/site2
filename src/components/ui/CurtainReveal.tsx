import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface CurtainRevealProps {
  children: React.ReactNode
  direction?: 'horizontal' | 'vertical' | 'diagonal'
}

export default function CurtainReveal({ children, direction = 'vertical' }: CurtainRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return

    const clipPaths: Record<string, { from: string; to: string }> = {
      vertical: {
        from: 'polygon(0 50%, 100% 50%, 100% 50%, 0 50%)',
        to: 'polygon(0 0%, 100% 0%, 100% 100%, 0 100%)',
      },
      horizontal: {
        from: 'polygon(50% 0, 50% 0, 50% 100%, 50% 100%)',
        to: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      },
      diagonal: {
        from: 'polygon(45% 0, 55% 0, 55% 100%, 45% 100%)',
        to: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      },
    }

    const clip = clipPaths[direction]

    gsap.fromTo(el,
      { clipPath: clip.from, opacity: 0.3 },
      {
        clipPath: clip.to,
        opacity: 1,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'top 30%',
          scrub: 1.2,
        },
      }
    )
  }, [direction])

  return <div ref={wrapRef}>{children}</div>
}
