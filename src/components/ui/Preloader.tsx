import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface PreloaderProps {
  onComplete: () => void
}

// Signature strokes — normalized to the FULL word bounding box
// One continuous flowing stroke for the whole signature
// Carefully traced from the embroidered calligraphic reference
const SIGNATURE_STROKES: number[][][] = [
  // MAIN STROKE: "Ethereal" — continuous calligraphic motion
  [
    // === E capital (x: 0.00–0.18) ===
    // Starts from LEFT as a decorative tail/flourish, sweeps right
    [0.00, 0.52], [0.02, 0.48], [0.05, 0.42], [0.08, 0.34],
    // Rises up the right side of E spine
    [0.10, 0.26], [0.12, 0.16], [0.13, 0.08],
    // Top loop — curls over to the RIGHT and back
    [0.14, 0.02], [0.17, -0.02], [0.20, 0.00], [0.21, 0.06],
    [0.19, 0.13], [0.14, 0.18], [0.08, 0.20],
    // Down the back/spine of E (left side)
    [0.04, 0.20], [0.02, 0.26], [0.02, 0.34], [0.02, 0.42],
    // Middle bar — crosses right
    [0.04, 0.46], [0.08, 0.47], [0.13, 0.46], [0.16, 0.44],
    // Returns left and continues down
    [0.10, 0.52], [0.05, 0.60], [0.03, 0.70], [0.03, 0.78],
    // Bottom curve — sweeps right to connect to t
    [0.05, 0.86], [0.09, 0.90], [0.14, 0.88], [0.17, 0.82], [0.19, 0.76],

    // === t — stem up then back down (x: 0.19–0.28) ===
    [0.20, 0.68], [0.21, 0.56], [0.21, 0.44], [0.21, 0.32], [0.20, 0.22],
    [0.21, 0.36], [0.22, 0.50], [0.23, 0.64], [0.25, 0.76],
    [0.27, 0.82], [0.29, 0.80],

    // === h — tall ascender with OPEN loop, arch, descent (x: 0.29–0.44) ===
    // Ascender goes up on the LEFT side
    [0.30, 0.70], [0.30, 0.58], [0.29, 0.44], [0.28, 0.30],
    [0.27, 0.18], [0.27, 0.08],
    // Top of loop curves RIGHT — creating open space
    [0.28, 0.04], [0.30, 0.02], [0.32, 0.04],
    // Descends on the RIGHT side of the loop (separated from ascender)
    [0.33, 0.12], [0.33, 0.24], [0.33, 0.36], [0.33, 0.46],
    // h arch — hump goes right
    [0.35, 0.40], [0.38, 0.36], [0.41, 0.38],
    [0.43, 0.44], [0.43, 0.54], [0.43, 0.66], [0.43, 0.76],
    // h right leg exits at baseline
    [0.44, 0.84], [0.45, 0.86],

    // === e (first) — diagonal up-right, left turn, down-right (x: 0.45–0.56) ===
    // From h leg, goes DIAGONALLY up to the right
    [0.47, 0.80], [0.49, 0.70], [0.51, 0.58], [0.53, 0.46],
    [0.54, 0.38], [0.55, 0.34],
    // Small turn to the LEFT (top of e loop)
    [0.54, 0.32], [0.52, 0.34], [0.50, 0.38],
    // Descends DIAGONALLY down to the right — exits to r
    [0.51, 0.46], [0.52, 0.56], [0.53, 0.66], [0.55, 0.76], [0.56, 0.84],

    // === r — stem up + perna descending leg (x: 0.56–0.66) ===
    // Entry from e baseline, rises
    [0.57, 0.78], [0.57, 0.68], [0.57, 0.56], [0.57, 0.46], [0.57, 0.40],
    // Shoulder curves right
    [0.59, 0.36], [0.61, 0.34], [0.64, 0.35],
    // Little descending leg (perna) to connect to next e
    [0.65, 0.42], [0.65, 0.52], [0.66, 0.64], [0.67, 0.76], [0.68, 0.84],

    // === e (second) — same diagonal style (x: 0.68–0.76) ===
    // From r leg, goes DIAGONALLY up to the right
    [0.69, 0.78], [0.71, 0.68], [0.72, 0.56], [0.74, 0.44],
    [0.75, 0.38], [0.76, 0.34],
    // Small turn to the LEFT (top of e loop)
    [0.75, 0.32], [0.73, 0.34], [0.71, 0.38],
    // Descends DIAGONALLY down to the right — exits to a
    [0.72, 0.46], [0.73, 0.56], [0.74, 0.66], [0.76, 0.76], [0.77, 0.84],

    // === a — clear readable bowl + stem (x: 0.77–0.86) ===
    // Entry from e, rises up
    [0.78, 0.78], [0.79, 0.68], [0.80, 0.56], [0.81, 0.46], [0.82, 0.40],
    // Bowl: oval counter-clockwise, clearly separated
    [0.81, 0.36], [0.79, 0.36], [0.77, 0.42], [0.77, 0.52],
    [0.78, 0.62], [0.80, 0.68], [0.82, 0.64],
    // Stem goes back up slightly then descends to baseline
    [0.83, 0.56], [0.83, 0.46], [0.83, 0.40],
    [0.84, 0.50], [0.85, 0.62], [0.86, 0.74], [0.87, 0.84],

    // === l — tall ascender with OPEN loop (x: 0.87–1.02) ===
    // Ascender goes up on the LEFT side of the loop
    [0.87, 0.74], [0.87, 0.60], [0.86, 0.46], [0.85, 0.32],
    [0.85, 0.18], [0.85, 0.08],
    // Top of loop curves RIGHT — creating visible open space
    [0.86, 0.04], [0.88, 0.02], [0.90, 0.04],
    // Descends on the RIGHT side of the loop (clearly separated from ascender)
    [0.91, 0.12], [0.91, 0.24], [0.91, 0.38],
    [0.92, 0.52], [0.93, 0.66], [0.94, 0.78],
    // Tail flourish exits wide right
    [0.96, 0.86], [0.99, 0.88], [1.02, 0.84],
  ],
]

// Catmull-Rom spline interpolation for smooth curves through control points
function catmullRom(p0: number, p1: number, p2: number, p3: number, t: number): number {
  return 0.5 * (
    (2 * p1) +
    (-p0 + p2) * t +
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t +
    (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t
  )
}

function samplePath(pts: Array<{x: number; y: number}>, t: number): {x: number; y: number} {
  const n = pts.length - 1
  const raw = t * n
  const i = Math.min(Math.floor(raw), n - 1)
  const f = raw - i
  const p0 = pts[Math.max(i - 1, 0)]
  const p1 = pts[i]
  const p2 = pts[Math.min(i + 1, n)]
  const p3 = pts[Math.min(i + 2, n)]
  return {
    x: catmullRom(p0.x, p1.x, p2.x, p3.x, f),
    y: catmullRom(p0.y, p1.y, p2.y, p3.y, f),
  }
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const tearTopRef = useRef<HTMLDivElement>(null)
  const tearBottomRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const slashRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const tearTop = tearTopRef.current
    const tearBottom = tearBottomRef.current
    const canvas = canvasRef.current
    const textEl = textRef.current
    const dot = dotRef.current
    const slash = slashRef.current
    if (!container || !tearTop || !tearBottom || !canvas || !textEl || !dot || !slash) return

    document.body.style.overflow = 'hidden'

    // Canvas setup — high DPI
    const dpr = Math.min(window.devicePixelRatio, 2)
    const cw = window.innerWidth
    const ch = window.innerHeight
    canvas.width = cw * dpr
    canvas.height = ch * dpr
    const ctx = canvas.getContext('2d')!
    ctx.scale(dpr, dpr)

    // Particle systems
    interface Spark { x: number; y: number; vx: number; vy: number; life: number; size: number }
    const sparks: Spark[] = []
    const trailSegments: Array<Array<{x: number; y: number}>> = []
    let currentSegment: Array<{x: number; y: number}> = []
    let trailOpacity = 1
    let frameId: number

    const drawSeg = (seg: Array<{x: number; y: number}>) => {
      if (seg.length < 2) return
      // Wide ambient glow — soft halo around the stroke
      ctx.beginPath()
      ctx.moveTo(seg[0].x, seg[0].y)
      for (let i = 1; i < seg.length; i++) ctx.lineTo(seg[i].x, seg[i].y)
      ctx.strokeStyle = `rgba(201,169,110,${0.04 * trailOpacity})`
      ctx.lineWidth = 28
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.stroke()
      // Outer glow
      ctx.beginPath()
      ctx.moveTo(seg[0].x, seg[0].y)
      for (let i = 1; i < seg.length; i++) ctx.lineTo(seg[i].x, seg[i].y)
      ctx.strokeStyle = `rgba(201,169,110,${0.08 * trailOpacity})`
      ctx.lineWidth = 16
      ctx.stroke()
      // Mid body — thicker, like a calligraphy pen
      ctx.beginPath()
      ctx.moveTo(seg[0].x, seg[0].y)
      for (let i = 1; i < seg.length; i++) ctx.lineTo(seg[i].x, seg[i].y)
      ctx.strokeStyle = `rgba(201,169,110,${0.3 * trailOpacity})`
      ctx.lineWidth = 5
      ctx.stroke()
      // Core line — bright center
      ctx.beginPath()
      ctx.moveTo(seg[0].x, seg[0].y)
      for (let i = 1; i < seg.length; i++) ctx.lineTo(seg[i].x, seg[i].y)
      ctx.strokeStyle = `rgba(220,190,130,${0.7 * trailOpacity})`
      ctx.lineWidth = 2.2
      ctx.stroke()
    }

    const renderLoop = () => {
      ctx.clearRect(0, 0, cw, ch)
      for (const seg of trailSegments) drawSeg(seg)
      drawSeg(currentSegment)

      // Sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.x += s.vx; s.y += s.vy; s.vy += 0.025; s.life -= 0.02
        if (s.life <= 0) { sparks.splice(i, 1); continue }
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(201,169,110,${s.life * 0.7})`
        ctx.fill()
      }
      frameId = requestAnimationFrame(renderLoop)
    }
    renderLoop()

    const emitSparks = (x: number, y: number, count = 3) => {
      for (let i = 0; i < count; i++) {
        sparks.push({
          x, y,
          vx: (Math.random() - 0.5) * 2.5,
          vy: (Math.random() - 0.5) * 2.5 - 0.6,
          life: 1,
          size: Math.random() * 1.5 + 0.3,
        })
      }
    }

    // Wait for fonts then measure the FULL word bounding box
    document.fonts.ready.then(() => {
      const wordRect = textEl.getBoundingClientRect()

      // Calculate stroke length per segment for proportional timing
      const strokeLengths = SIGNATURE_STROKES.map(pts => {
        const absPts = pts.map(([px, py]) => ({
          x: wordRect.left + px * wordRect.width,
          y: wordRect.top + py * wordRect.height,
        }))
        let len = 0
        const steps = 120
        let prev = samplePath(absPts, 0)
        for (let s = 1; s <= steps; s++) {
          const cur = samplePath(absPts, s / steps)
          len += Math.hypot(cur.x - prev.x, cur.y - prev.y)
          prev = cur
        }
        return len
      })
      const totalLen = strokeLengths.reduce((a, b) => a + b, 0)
      const WRITE_DURATION = 2.6
      const LIFT_DURATION = 0.05

      // Starting position — first point of first stroke
      const fp = SIGNATURE_STROKES[0][0]
      const startX = wordRect.left + fp[0] * wordRect.width
      const startY = wordRect.top + fp[1] * wordRect.height

      gsap.set(dot, { left: 0, top: 0, x: startX - 5, y: startY - 5, scale: 0, opacity: 0 })

      const tl = gsap.timeline()

      // Phase 1: Dot materializes with flash
      tl.to(dot, {
        scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)',
        onComplete: () => emitSparks(startX, startY, 10),
      })

      // Phase 2: Trace each stroke — continuous flowing signature
      SIGNATURE_STROKES.forEach((pts, si) => {
        const absPts = pts.map(([px, py]) => ({
          x: wordRect.left + px * wordRect.width,
          y: wordRect.top + py * wordRect.height,
        }))
        const strokeDur = (strokeLengths[si] / totalLen) * WRITE_DURATION

        // Pen lift to next stroke start (except first)
        if (si > 0) {
          tl.to(dot, {
            x: absPts[0].x - 5, y: absPts[0].y - 5,
            duration: LIFT_DURATION, ease: 'power2.inOut',
            onStart: () => {
              if (currentSegment.length > 0) {
                trailSegments.push([...currentSegment])
                currentSegment = []
              }
            },
          })
        }

        // Trace stroke — Catmull-Rom spline for smooth curves
        const prog = { v: 0 }
        tl.to(prog, {
          v: 1, duration: strokeDur, ease: 'none',
          onUpdate() {
            const pt = samplePath(absPts, prog.v)
            gsap.set(dot, { x: pt.x - 5, y: pt.y - 5 })
            currentSegment.push({ x: pt.x, y: pt.y })
            if (Math.random() < 0.06) emitSparks(pt.x, pt.y, 2)
          },
          onComplete() {
            emitSparks(absPts[absPts.length - 1].x, absPts[absPts.length - 1].y, 5)
          },
        })
      })

      // Phase 3: Signature complete — final burst + hold
      tl.call(() => {
        const lastStroke = SIGNATURE_STROKES[SIGNATURE_STROKES.length - 1]
        const lastPt = lastStroke[lastStroke.length - 1]
        emitSparks(
          wordRect.left + lastPt[0] * wordRect.width,
          wordRect.top + lastPt[1] * wordRect.height,
          18
        )
        if (currentSegment.length > 0) {
          trailSegments.push([...currentSegment])
          currentSegment = []
        }
      })

      // Brief hold to admire
      tl.to({}, { duration: 0.5 })

      // Phase 4: T crossbar slash — dot flies to right edge, then slashes across the ENTIRE screen
      // The slash Y is at the T crossbar height (~32% of word box)
      const slashY = wordRect.top + 0.32 * wordRect.height

      // Dot teleports to right edge at slash height
      tl.to(dot, {
        x: cw + 20, y: slashY - 5,
        duration: 0.15, ease: 'power3.in',
        onStart() {
          // Start a new trail segment for the slash
          if (currentSegment.length > 0) {
            trailSegments.push([...currentSegment])
            currentSegment = []
          }
        },
      })
      tl.set(dot, { scale: 1.5, opacity: 1 })

      // Configure slash line at the correct Y
      tl.set(slash, { top: slashY, scaleX: 0, transformOrigin: 'right center', opacity: 1 })

      // Slash sweeps from right to left across the entire screen
      const slashProg = { v: 0 }
      tl.to(slashProg, {
        v: 1, duration: 0.6, ease: 'power2.in',
        onUpdate() {
          const progress = slashProg.v
          // Dot moves from right edge to left edge
          const dotX = cw * (1 - progress)
          gsap.set(dot, { x: dotX - 5, y: slashY - 5 })
          // Grow the slash line
          gsap.set(slash, { scaleX: progress })
          // Trail for the slash
          currentSegment.push({ x: dotX, y: slashY })
          // Sparks along the slash
          if (Math.random() < 0.15) emitSparks(dotX, slashY, 3)
        },
        onComplete() {
          emitSparks(0, slashY, 20)
          trailSegments.push([...currentSegment])
          currentSegment = []
        },
      })

      // Phase 5: Dot disappears at left edge
      tl.to(dot, { scale: 0, opacity: 0, duration: 0.15, ease: 'power2.out' })

      // Phase 6: Trail + signature fade out quickly
      const fade = { v: 1 }
      tl.to(fade, {
        v: 0, duration: 0.35, ease: 'power2.in',
        onUpdate() { trailOpacity = fade.v },
      })

      // Phase 7: Curtains open from the slash line
      // Position tear halves: top half = 0 to slashY, bottom half = slashY to bottom
      gsap.set(tearTop, { top: 0, height: slashY, bottom: 'auto' })
      gsap.set(tearBottom, { top: slashY, height: ch - slashY, bottom: 'auto' })

      tl.to(slash, { opacity: 0, duration: 0.2, ease: 'power2.in' })
      tl.to(tearTop, { y: '-100%', duration: 1.0, ease: 'power4.inOut' })
      tl.to(tearBottom, { y: '100%', duration: 1.0, ease: 'power4.inOut' }, '<')

      tl.call(() => {
        cancelAnimationFrame(frameId)
        container.style.display = 'none'
        document.body.style.overflow = ''
        onComplete()
      })
    })

    return () => { cancelAnimationFrame(frameId) }
  }, [onComplete])

  return (
    <div ref={containerRef} className="fixed inset-0 z-[9999]">
      {/* Two halves that tear apart from the slash line */}
      <div ref={tearTopRef} className="absolute left-0 right-0" style={{ top: 0, height: '50%', background: '#0a0a0a' }} />
      <div ref={tearBottomRef} className="absolute left-0 right-0" style={{ top: '50%', height: '50%', background: '#0a0a0a' }} />

      {/* The slash line — golden horizontal cut across the screen */}
      <div
        ref={slashRef}
        className="absolute left-0 z-35 pointer-events-none"
        style={{
          width: '100%',
          height: 2,
          background: 'linear-gradient(90deg, rgba(201,169,110,0.9), rgba(201,169,110,0.6), rgba(201,169,110,0.9))',
          boxShadow: '0 0 12px rgba(201,169,110,0.5), 0 0 30px rgba(201,169,110,0.2)',
          opacity: 0,
          transformOrigin: 'right center',
          transform: 'scaleX(0)',
        }}
      />

      {/* Canvas for light trail + sparks */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-30 pointer-events-none"
        style={{ width: '100%', height: '100%' }}
      />

      {/* Hidden measurement text — invisible, only used to get the full word bounding box */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <div
          ref={textRef}
          className="text-5xl md:text-7xl lg:text-8xl select-none"
          style={{
            color: 'transparent',
            fontFamily: "'Great Vibes', cursive",
            fontWeight: 400,
            whiteSpace: 'nowrap',
          }}
        >
          Ethereal
        </div>
      </div>

      {/* The writing light — glowing golden dot */}
      <div
        ref={dotRef}
        className="fixed z-40 pointer-events-none"
        style={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          background: '#c9a96e',
          boxShadow: '0 0 14px #c9a96e, 0 0 28px rgba(201,169,110,0.4), 0 0 56px rgba(201,169,110,0.15)',
          opacity: 0,
        }}
      />
    </div>
  )
}
