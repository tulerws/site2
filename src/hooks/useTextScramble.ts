import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useTextScramble() {
  useEffect(() => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const elements = document.querySelectorAll('.scramble-title')

    elements.forEach((el) => {
      const original = el.textContent || ''
      let hasPlayed = false

      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => {
          if (hasPlayed) return
          hasPlayed = true

          let iteration = 0
          const maxIterations = original.length

          const interval = setInterval(() => {
            el.textContent = original
              .split('')
              .map((char, i) => {
                if (char === ' ') return ' '
                if (i < iteration) return original[i]
                return chars[Math.floor(Math.random() * chars.length)]
              })
              .join('')

            iteration += 1 / 2
            if (iteration >= maxIterations) {
              el.textContent = original
              clearInterval(interval)
            }
          }, 30)
        },
      })
    })

    return () => ScrollTrigger.getAll().forEach((st) => st.kill())
  }, [])
}
