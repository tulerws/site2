import { useEffect, useRef } from 'react'

export default function NoiseOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let frame: number

    const draw = () => {
      const w = (canvas.width = window.innerWidth / 2)
      const h = (canvas.height = window.innerHeight / 2)
      const imageData = ctx.createImageData(w, h)
      const data = imageData.data
      for (let i = 0; i < data.length; i += 4) {
        const v = Math.random() * 255
        data[i] = v
        data[i + 1] = v
        data[i + 2] = v
        data[i + 3] = 12
      }
      ctx.putImageData(imageData, 0, 0)
      frame = requestAnimationFrame(draw)
    }
    draw()

    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[9990] pointer-events-none opacity-40"
      style={{ width: '100%', height: '100%' }}
    />
  )
}
