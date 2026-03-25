import { useEffect, useRef } from 'react'
import detectiveSilhouette from '../../assets/detective-silhouette.png'

const PARTICLE_COUNT = 60

function randomBetween(a, b) {
  return a + Math.random() * (b - a)
}

function createParticle(width, height) {
  return {
    x:            Math.random() * width,
    y:            Math.random() * height,
    size:         randomBetween(1, 3.5),
    speedX:       randomBetween(-0.4, 0.4),
    speedY:       randomBetween(-0.6, -0.15),
    opacity:      randomBetween(0.3, 1),
    fade:         randomBetween(0.003, 0.008),
    twinkle:      Math.random() > 0.5,
    twinkleSpeed: randomBetween(0.02, 0.06),
    twinklePhase: Math.random() * Math.PI * 2,
  }
}

export default function AnimatedBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let width  = window.innerWidth
    let height = window.innerHeight
    canvas.width  = width
    canvas.height = height

    let particles = Array.from({ length: PARTICLE_COUNT }, () =>
      createParticle(width, height)
    )

    function infinityPoint(t, cx, cy, a) {
      const denom = 1 + Math.sin(t) * Math.sin(t)
      return {
        x: cx + (a * Math.cos(t)) / denom,
        y: cy + (a * Math.sin(t) * Math.cos(t)) / denom,
      }
    }

    let infT      = 0
    let glowPulse = 0
    let raf

    const resize = () => {
      width  = window.innerWidth
      height = window.innerHeight
      canvas.width  = width
      canvas.height = height
    }
    window.addEventListener('resize', resize)

    function draw() {
      ctx.clearRect(0, 0, width, height)

      const cx = width  / 2
      const cy = height / 2
      const a  = Math.min(width, height) * 0.28

      glowPulse += 0.018
      const pulseAlpha = 0.18 + 0.07 * Math.sin(glowPulse)

      // ── infinity symbol ───────────────────────────────────
      ctx.save()
      const STEPS = 300
      for (let pass = 0; pass < 3; pass++) {
        const blurSizes  = [32, 14, 4]
        const alphas     = [pulseAlpha * 0.5, pulseAlpha * 0.8, pulseAlpha * 1.4]
        const lineWidths = [18, 8, 2.5]

        ctx.beginPath()
        for (let i = 0; i <= STEPS; i++) {
          const t = (i / STEPS) * Math.PI * 2
          const p = infinityPoint(t, cx, cy, a)
          i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)
        }
        ctx.closePath()
        ctx.strokeStyle = `rgba(245, 197, 24, ${alphas[pass]})`
        ctx.lineWidth   = lineWidths[pass]
        ctx.shadowColor = '#f5c518'
        ctx.shadowBlur  = blurSizes[pass]
        ctx.stroke()
      }
      ctx.restore()

      // ── travelling dot ────────────────────────────────────
      infT += 0.012
      const dot = infinityPoint(infT, cx, cy, a)

      for (let i = 8; i >= 0; i--) {
        const trailT     = infT - i * 0.022
        const tp         = infinityPoint(trailT, cx, cy, a)
        const trailAlpha = (1 - i / 9) * 0.6
        ctx.beginPath()
        ctx.arc(tp.x, tp.y, 3 + i * 0.4, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(245, 197, 24, ${trailAlpha})`
        ctx.fill()
      }

      ctx.save()
      ctx.shadowColor = '#f5c518'
      ctx.shadowBlur  = 20
      ctx.beginPath()
      ctx.arc(dot.x, dot.y, 5, 0, Math.PI * 2)
      ctx.fillStyle = '#ffffff'
      ctx.fill()
      ctx.restore()

      // ── sparkle particles ─────────────────────────────────
      particles.forEach((p, idx) => {
        const twinkleVal = p.twinkle
          ? 0.5 + 0.5 * Math.sin(glowPulse * (p.twinkleSpeed / 0.018) + p.twinklePhase)
          : 1
        const alpha = p.opacity * twinkleVal

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.globalAlpha = Math.max(0, alpha)

        const r1 = p.size
        const r2 = p.size * 0.35
        const palette = ['#f5c518', '#00e5ff', '#ffffff', '#f5c518', '#ffffff']
        ctx.fillStyle  = palette[idx % palette.length]
        ctx.shadowColor = ctx.fillStyle
        ctx.shadowBlur  = 6

        ctx.beginPath()
        for (let i = 0; i < 8; i++) {
          const angle = (i * Math.PI) / 4
          const r     = i % 2 === 0 ? r1 : r2
          ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r)
        }
        ctx.closePath()
        ctx.fill()
        ctx.restore()

        p.x      += p.speedX
        p.y      += p.speedY
        p.opacity -= p.fade

        if (p.opacity <= 0 || p.y < -10 || p.x < -10 || p.x > width + 10) {
          particles[idx]   = createParticle(width, height)
          particles[idx].y = height + 5
        }
      })

      raf = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <>
      {/* ── Detective silhouette background ───────────────── */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Dark vignette behind silhouette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at center, rgba(20,12,0,0.55) 0%, rgba(0,0,8,0.85) 75%)',
          }}
        />

        {/* The silhouette image */}
        <img
          src={detectiveSilhouette}
          alt=""
          style={{
            position: 'relative',
            height: '88vh',
            width: 'auto',
            objectFit: 'contain',
            objectPosition: 'bottom center',
            filter: 'blur(3px) brightness(0.6)',
            opacity: 0.45,
            mixBlendMode: 'screen',
            maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 60%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 60%, transparent 100%)',
          }}
        />

        {/* Warm amber glow from bottom centre (spotlight effect) */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '60vw',
            height: '50vh',
            background:
              'radial-gradient(ellipse at bottom, rgba(180,100,10,0.18) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* ── Animated canvas (infinity + particles) ────────── */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* ── Scanline CRT overlay ──────────────────────────── */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 2,
          background:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px)',
        }}
      />
    </>
  )
}
