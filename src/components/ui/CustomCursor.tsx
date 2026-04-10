import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const canvas = trailRef.current
    if (!dot || !canvas) return

    // Hide default cursor (desktop only)
    const isMobile = 'ontouchstart' in window
    let style: HTMLStyleElement | null = null
    if (!isMobile) {
      style = document.createElement('style')
      style.textContent = '*, *::before, *::after { cursor: none !important; }'
      document.head.appendChild(style)
    }

    // Trail canvas setup
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    const trail: { x: number; y: number; age: number }[] = []
    let mx = 0, my = 0

    const onResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      gsap.to(dot, { x: mx - 3, y: my - 3, duration: 0.08, ease: 'power2.out' })
      trail.push({ x: mx, y: my, age: 1 })
      if (trail.length > 40) trail.shift()
    }

    const grow = () => {
      gsap.to(dot, { scale: 3, opacity: 0.3, duration: 0.4, ease: 'power3.out' })
    }
    const shrink = () => {
      gsap.to(dot, { scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out' })
    }

    // Draw thread trail
    let frame: number
    const drawTrail = () => {
      if (!ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < trail.length; i++) {
        trail[i].age -= 0.025
      }
      // Remove dead points
      while (trail.length > 0 && trail[0].age <= 0) trail.shift()

      if (trail.length > 2) {
        ctx.beginPath()
        ctx.moveTo(trail[0].x, trail[0].y)
        for (let i = 1; i < trail.length; i++) {
          const p = trail[i]
          const prev = trail[i - 1]
          const cpx = (prev.x + p.x) / 2
          const cpy = (prev.y + p.y) / 2
          ctx.quadraticCurveTo(prev.x, prev.y, cpx, cpy)
        }
        ctx.strokeStyle = `rgba(201, 169, 110, 0.08)`
        ctx.lineWidth = 1
        ctx.stroke()
      }

      frame = requestAnimationFrame(drawTrail)
    }
    drawTrail()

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
    document.querySelectorAll('[data-cursor-hover]').forEach((el) => {
      el.addEventListener('mouseenter', grow)
      el.addEventListener('mouseleave', shrink)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(frame)
      observer.disconnect()
      if (style) style.remove()
    }
  }, [])

  return (
    <>
      {/* Thread trail canvas */}
      <canvas
        ref={trailRef}
        className="fixed inset-0 z-[9996] pointer-events-none"
        style={{ width: '100%', height: '100%' }}
      />
      {/* Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-[6px] h-[6px] rounded-full z-[9998] pointer-events-none"
        style={{ background: '#c9a96e' }}
      />
    </>
  )
}
