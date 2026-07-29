import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef({ x: 0, y: 0 })
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const rafRef = useRef(null)
  const isTouch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

  useEffect(() => {
    if (isTouch) return

    const onMove = (e) => {
      cursorRef.current = { x: e.clientX, y: e.clientY }
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(() => {
          setPos({ x: cursorRef.current.x, y: cursorRef.current.y })
          setVisible(true)
          rafRef.current = null
        })
      }
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [isTouch])

  if (isTouch) return null

  return (
    <div
      className="fixed pointer-events-none"
      style={{ zIndex: 9999, left: pos.x, top: pos.y, opacity: visible ? 1 : 0, transition: 'opacity 0.2s' }}
    >
      {/* Crosshair horizontal */}
      <div className="absolute" style={{ width: 96, height: 1, background: 'rgba(255,77,0,0.4)', top: 0, left: -48 }} />
      {/* Crosshair vertical */}
      <div className="absolute" style={{ width: 1, height: 96, background: 'rgba(255,77,0,0.4)', top: -48, left: 0 }} />
      {/* Center dot */}
      <div className="absolute" style={{ width: 6, height: 6, background: '#FF4D00', top: -3, left: -3 }} />
      {/* Coordinates */}
      <div
        className="absolute font-mono-tech"
        style={{ left: 16, top: 16, fontSize: 10, color: 'rgba(255,77,0,0.7)', whiteSpace: 'nowrap' }}
      >
        X:{String(Math.round(pos.x)).padStart(4, '0')} Y:{String(Math.round(pos.y)).padStart(4, '0')}
      </div>
    </div>
  )
}
