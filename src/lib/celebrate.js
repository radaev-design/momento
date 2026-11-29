// Салют, фейерверки и конфетти на canvas, без библиотек.
const COLORS = ['#E8CDAA', '#FFD27A', '#C92743', '#FF6B83', '#FFF7EF', '#3FA66F']

export function startCelebration(canvas, { duration = 45000, onDone } = {}) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  let w = 0
  let h = 0
  let raf = 0
  let stopped = false
  const start = performance.now()
  let last = start
  let nextRocket = 0
  let nextCannon = 0
  const rockets = []
  const sparks = []
  const confetti = []

  const rnd = (a, b) => a + Math.random() * (b - a)
  const pick = () => COLORS[(Math.random() * COLORS.length) | 0]

  const resize = () => {
    w = window.innerWidth
    h = window.innerHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  resize()
  window.addEventListener('resize', resize)

  const launch = () => {
    const ty = rnd(h * 0.12, h * 0.5)
    const g = 0.12
    rockets.push({
      x: rnd(w * 0.1, w * 0.9),
      y: h + 10,
      vx: rnd(-0.5, 0.5),
      vy: -Math.sqrt(2 * g * (h - ty)),
      g,
      c: pick(),
    })
  }

  const explode = (x, y) => {
    const n = w < 600 ? 55 : 85
    const k = Math.max(0.7, Math.min(1.3, w / 1000))
    const c1 = pick()
    const c2 = pick()
    const ring = Math.random() < 0.3
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2
      const sp = (ring ? 4.2 : rnd(0.8, 1) * 4.8) * k
      sparks.push({
        x, y, px: x, py: y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 1,
        decay: rnd(0.009, 0.017),
        c: Math.random() < 0.25 ? c2 : c1,
        size: rnd(1.6, 2.6),
      })
    }
  }

  const cannon = (side) => {
    const s = Math.max(0.7, h / 900)
    for (let i = 0; i < 70; i++) {
      confetti.push({
        x: side === 0 ? 0 : w,
        y: h,
        vx: (side === 0 ? 1 : -1) * rnd(2, 9),
        vy: -rnd(8, 16) * s,
        w: rnd(6, 10),
        h: rnd(10, 16),
        rot: rnd(0, 6.28),
        vr: rnd(-0.25, 0.25),
        sway: rnd(0, 6.28),
        c: pick(),
      })
    }
  }

  const rain = () => {
    confetti.push({
      x: rnd(0, w), y: -14, vx: rnd(-0.6, 0.6), vy: rnd(1, 2.5),
      w: rnd(6, 10), h: rnd(10, 16), rot: rnd(0, 6.28), vr: rnd(-0.2, 0.2), sway: rnd(0, 6.28), c: pick(),
    })
  }

  const cleanup = () => {
    stopped = true
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
    ctx.clearRect(0, 0, w, h)
  }

  const frame = (t) => {
    if (stopped) return
    const dt = Math.min(2.5, (t - last) / 16.667 || 1)
    last = t
    const elapsed = t - start
    const active = elapsed < duration
    const finale = elapsed > duration - 8000

    if (active) {
      if (t >= nextRocket) {
        launch()
        if (finale && Math.random() < 0.5) launch()
        nextRocket = t + (finale ? rnd(120, 320) : rnd(280, 750))
      }
      if (t >= nextCannon) {
        cannon(0)
        cannon(1)
        nextCannon = t + 9000
      }
      if (Math.random() < 0.35 * dt) rain()
    }

    ctx.clearRect(0, 0, w, h)

    // ракеты
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i]
      r.x += r.vx * dt
      r.y += r.vy * dt
      r.vy += r.g * dt
      if (Math.random() < 0.6) {
        sparks.push({ x: r.x, y: r.y, px: r.x, py: r.y, vx: rnd(-0.3, 0.3), vy: rnd(0.2, 0.8), life: 0.6, decay: 0.04, c: '#FFD27A', size: 1.3 })
      }
      ctx.globalAlpha = 1
      ctx.strokeStyle = r.c
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.moveTo(r.x - r.vx * 4, r.y - r.vy * 4)
      ctx.lineTo(r.x, r.y)
      ctx.stroke()
      if (r.vy >= -1.2) {
        explode(r.x, r.y)
        rockets.splice(i, 1)
      }
    }

    // искры
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]
      s.px = s.x
      s.py = s.y
      s.x += s.vx * dt
      s.y += s.vy * dt
      const f = Math.pow(0.985, dt)
      s.vx *= f
      s.vy = s.vy * f + 0.045 * dt
      s.life -= s.decay * dt
      if (s.life <= 0) {
        sparks.splice(i, 1)
        continue
      }
      ctx.globalAlpha = Math.max(0, s.life)
      ctx.strokeStyle = s.c
      ctx.lineWidth = s.size
      ctx.beginPath()
      ctx.moveTo(s.px, s.py)
      ctx.lineTo(s.x, s.y)
      ctx.stroke()
    }

    // конфетти
    for (let i = confetti.length - 1; i >= 0; i--) {
      const c = confetti[i]
      c.vy = Math.min(3.2, c.vy + 0.15 * dt)
      c.vx *= Math.pow(0.985, dt)
      c.sway += 0.08 * dt
      c.x += (c.vx + Math.sin(c.sway) * 0.7) * dt
      c.y += c.vy * dt
      c.rot += c.vr * dt
      if (c.y > h + 30) {
        confetti.splice(i, 1)
        continue
      }
      ctx.save()
      ctx.globalAlpha = 1
      ctx.translate(c.x, c.y)
      ctx.rotate(c.rot)
      ctx.fillStyle = c.c
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, Math.max(1.5, c.h * Math.abs(Math.cos(c.sway * 2))))
      ctx.restore()
    }

    if (!active && !rockets.length && !sparks.length && !confetti.length) {
      cleanup()
      if (onDone) onDone()
      return
    }
    raf = requestAnimationFrame(frame)
  }

  raf = requestAnimationFrame(frame)
  return cleanup
}
