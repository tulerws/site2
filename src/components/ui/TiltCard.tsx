import { useRef, useCallback } from 'react'
import gsap from 'gsap'

interface TiltCardProps {
  children: React.ReactNode
  className?: string
  tiltIntensity?: number
  glareColor?: string
}

export default function TiltCard({
  children,
  className = '',
  tiltIntensity = 4,
  glareColor = 'rgba(201,169,110,0.06)',
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const glareRef = useRef<HTMLDivElement>(null)

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const card = cardRef.current
      const glare = glareRef.current
      if (!card) return

      const rect = card.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5

      gsap.to(card, {
        rotateX: -y * tiltIntensity,
        rotateY: x * tiltIntensity,
        duration: 0.5,
        ease: 'power2.out',
      })

      if (glare) {
        gsap.to(glare, {
          opacity: 0.6,
          background: `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, ${glareColor}, transparent 70%)`,
          duration: 0.3,
        })
      }
    },
    [tiltIntensity, glareColor]
  )

  const handleLeave = useCallback(() => {
    const card = cardRef.current
    const glare = glareRef.current
    if (!card) return
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.8,
      ease: 'elastic.out(1, 0.5)',
    })
    if (glare) {
      gsap.to(glare, { opacity: 0, duration: 0.4 })
    }
  }, [])

  return (
    <div
      ref={cardRef}
      className={`glass-card rounded-sm overflow-hidden relative ${className}`}
      style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {children}
      <div
        ref={glareRef}
        className="absolute inset-0 pointer-events-none opacity-0 rounded-sm"
      />
    </div>
  )
}
