interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  color: string
  rotation: number
  spin: number
  shape: 'rect' | 'circle'
}

const COLORS = [
  '#7c3aed',
  '#a47eff',
  '#fbbf24',
  '#f59e0b',
  '#10b981',
  '#34d399',
  '#fb7185',
  '#38bdf8',
]

/** A lightweight canvas confetti burst — no dependencies. */
export function celebrate(count = 90, originY = 0.3): void {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const canvas = document.createElement('canvas')
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100vw',
    height: '100vh',
    pointerEvents: 'none',
    zIndex: '9999',
  })
  document.body.appendChild(canvas)

  const ctx = canvas.getContext('2d')
  if (!ctx) {
    canvas.remove()
    return
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const sizeCanvas = () => {
    canvas.width = window.innerWidth * dpr
    canvas.height = window.innerHeight * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  sizeCanvas()

  const originX = window.innerWidth / 2
  const startY = window.innerHeight * originY
  const particles: Particle[] = []

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.6
    const speed = 5 + Math.random() * 9
    particles.push({
      x: originX + (Math.random() - 0.5) * 80,
      y: startY,
      vx: Math.cos(angle) * speed * 1.25,
      vy: Math.sin(angle) * speed - 5,
      size: 6 + Math.random() * 7,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.3,
      shape: Math.random() > 0.4 ? 'rect' : 'circle',
    })
  }

  const start = performance.now()

  const tick = (now: number) => {
    const elapsed = (now - start) / 1000
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

    for (const p of particles) {
      p.vy += 0.23
      p.vx *= 0.995
      p.x += p.vx
      p.y += p.vy
      p.rotation += p.spin

      if (p.y > window.innerHeight + 40) continue

      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rotation)
      ctx.fillStyle = p.color
      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.62)
      } else {
        ctx.beginPath()
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
    }

    if (elapsed < 2.4) {
      requestAnimationFrame(tick)
    } else {
      canvas.remove()
    }
  }

  requestAnimationFrame(tick)
}
