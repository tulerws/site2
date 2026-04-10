import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    // Hide default cursor
    const style = document.createElement('style')
    style.textContent = '*, *::before, *::after { cursor: none !important; }'
    document.head.appendChild(style)

    let mx = 0, my = 0

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      gsap.to(dot, { x: mx - 4, y: my - 4, duration: 0.1, ease: 'power2.out' })
      gsap.to(ring, { x: mx - 20, y: my - 20, duration: 0.35, ease: 'power3.out' })
    }

    const grow = () => {
      gsap.to(ring, { scale: 1.8, borderColor: 'rgba(201,169,110,0.4)', duration: 0.3 })
      gsap.to(dot, { scale: 0, duration: 0.2 })
    }

    const shrink = () => {
      gsap.to(ring, { scale: 1, borderColor: 'rgba(201,169,110,0.15)', duration: 0.3 })
      gsap.to(dot, { scale: 1, duration: 0.2 })
    }

    window.addEventListener('mousemove', onMove)

    const observer = new MutationObserver(() => {
      document.querySelectorAll('[data-cursor-hover]').forEach((el) => {
        el.removeEventListener('mouseenter', grow)
        el.removeEventListener('mouseleave', shrink)
        el.addEventListener('mouseenter', grow)
        el.addEventListener('mouseleave', shrink)
      })
    })

    observer.observe(document.body, { childList: true, subtree: true })
    // Initial bind
    document.querySelectorAll('[data-cursor-hover]').forEach((el) => {
      el.addEventListener('mouseenter', grow)
      el.addEventListener('mouseleave', shrink)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      observer.disconnect()
      style.remove()
    }
  }, [])

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full z-[9998] pointer-events-none mix-blend-difference"
        style={{ background: '#c9a96e' }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full z-[9997] pointer-events-none"
        style={{ border: '1px solid rgba(201,169,110,0.15)' }}
      />
    </>
  )
}
