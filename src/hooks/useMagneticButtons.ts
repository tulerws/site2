import { useEffect } from 'react'
import gsap from 'gsap'

export default function useMagneticButtons() {
  useEffect(() => {
    const bind = () => {
      document.querySelectorAll('.magnetic-btn').forEach((btn) => {
        const el = btn as HTMLElement
        if (el.dataset.magneticBound) return
        el.dataset.magneticBound = '1'

        el.addEventListener('mousemove', (e: Event) => {
          const me = e as MouseEvent
          const rect = el.getBoundingClientRect()
          const x = me.clientX - rect.left - rect.width / 2
          const y = me.clientY - rect.top - rect.height / 2
          gsap.to(el, {
            x: x * 0.2,
            y: y * 0.2,
            duration: 0.4,
            ease: 'power2.out',
          })
        })

        el.addEventListener('mouseleave', () => {
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: 'elastic.out(1, 0.4)',
          })
        })
      })
    }

    bind()
    const observer = new MutationObserver(bind)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => observer.disconnect()
  }, [])
}
