import { useEffect, useRef } from 'react'

/*
 * Esfera de partículas do Contato (na referência é um canvas interativo com
 * mix-blend-mode: lighten e máscara radial). Recriada em canvas 2D:
 * pontos distribuídos por espiral de Fibonacci girando em Y com leve
 * oscilação em X.
 */
export default function ParticleSphere({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf = 0
    let running = true

    const N = 900
    const points = []
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const theta = golden * i
      points.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r })
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)

    const start = performance.now()
    const draw = (now) => {
      if (!running) return
      const t = (now - start) / 1000
      const { width, height } = canvas.getBoundingClientRect()
      const cx = width / 2
      const cy = height / 2
      const radius = Math.min(width, height) * 0.38
      const rotY = t * 0.28
      const rotX = Math.sin(t * 0.22) * 0.28
      const cosY = Math.cos(rotY)
      const sinY = Math.sin(rotY)
      const cosX = Math.cos(rotX)
      const sinX = Math.sin(rotX)

      ctx.clearRect(0, 0, width, height)
      for (const p of points) {
        let x = p.x * cosY + p.z * sinY
        let z = -p.x * sinY + p.z * cosY
        let y = p.y * cosX - z * sinX
        z = p.y * sinX + z * cosX

        const depth = (z + 1) / 2 // 0 (fundo) → 1 (frente)
        const persp = 1 / (1.6 - z * 0.5)
        const px = cx + x * radius * persp
        const py = cy + y * radius * persp
        ctx.globalAlpha = 0.12 + depth * 0.75
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(px, py, 0.6 + depth * 1.5, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  return (
    <div
      className={className}
      style={{
        maskImage: 'radial-gradient(circle, rgb(0,0,0) 60%, rgba(0,0,0,0) 70%)',
        WebkitMaskImage: 'radial-gradient(circle, rgb(0,0,0) 60%, rgba(0,0,0,0) 70%)',
      }}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  )
}
