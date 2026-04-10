import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useParallaxLayers() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-speed]')

    elements.forEach((el) => {
      const speed = parseFloat((el as HTMLElement).dataset.speed || '0')
      gsap.to(el, {
        y: () => speed * 200,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })
    })

    return () => ScrollTrigger.getAll().forEach((st) => st.kill())
  }, [])
}
