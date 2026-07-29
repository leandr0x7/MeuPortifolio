import { useState } from 'react'
import { useDeck } from './FullPageDeck'

const FALLBACK_ITEMS = [
  { num: '01', label: 'WORK', id: 'work' },
  { num: '02', label: 'LAB', id: 'lab' },
  { num: '03', label: 'SYSTEMS', id: 'process' },
  { num: '04', label: 'CONTACT', id: 'contact' },
]

export default function BlueprintNav({ items }) {
  const [hovered, setHovered] = useState(false)
  const deck = useDeck()
  const navItems = items ?? FALLBACK_ITEMS

  const resolved = navItems.map((item, i) => ({
    ...item,
    index: item.index ?? i,
  }))

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[80] flex items-center justify-between px-4 md:px-6 h-11 bg-[#050505]/80 backdrop-blur-sm border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-[#FF4D00] pulse-dot shrink-0" />
          <span className="font-mono-tech text-[10px] md:text-[11px] text-white/40 tracking-widest">
            CARTESIAN_PROTOCOL_v2.0
          </span>
          <span className="hidden md:inline font-mono-tech text-[10px] text-white/20 tracking-widest">
            BUILD:2026.07.07
          </span>
        </div>

        <div className="hidden md:flex font-mono-tech text-[10px] text-white/30 tracking-widest">
          LAT:-23.5475 / LON:-46.6361 / SÃO_PAULO / BR
        </div>

        <div className="font-mono-tech text-[10px] text-white/30 tracking-widest">
          <span className="md:hidden">SP / BR</span>
          <span className="hidden md:inline">
            {deck ? `SLIDE_${String((deck.index ?? 0) + 1).padStart(2, '0')}` : 'SYS_ONLINE'}
          </span>
        </div>
      </header>

      <nav
        className="hidden md:flex fixed left-0 z-[80] flex-col justify-center"
        style={{ top: '50%', transform: 'translateY(-50%)' }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="w-px h-32 md:h-48 bg-white/10 ml-4 cursor-pointer" />

        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 overflow-hidden"
          style={{
            width: hovered ? 200 : 0,
            opacity: hovered ? 1 : 0,
            transition: 'width 500ms ease-out, opacity 500ms ease-out',
          }}
        >
          <div className="bg-[#050505]/90 backdrop-blur-md border-r border-t border-b border-white/10 py-4 w-[200px]">
            {resolved.map((item) => {
              const active = deck?.currentId === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => deck?.goTo(item.index)}
                  className="flex items-center gap-3 w-full px-5 py-3 hover:bg-white/5 transition-colors text-left"
                >
                  <span className="font-mono-tech text-[11px] text-[#FF4D00]">{item.num}</span>
                  <span
                    className={`font-mono-tech text-[11px] ${active ? 'text-white' : 'text-white/80'}`}
                  >
                    {item.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      <nav className="md:hidden fixed right-4 top-1/2 -translate-y-1/2 z-[80] flex flex-col gap-2">
        {resolved.map((item) => {
          const active = deck?.currentId === item.id
          return (
            <button
              key={item.id}
              onClick={() => deck?.goTo(item.index)}
              title={item.label}
              className="w-2 h-2 border border-white/20 transition-colors"
              style={{ background: active ? '#FF4D00' : 'transparent' }}
              aria-label={item.label}
            />
          )
        })}
      </nav>
    </>
  )
}
