import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, Layers, Zap, Terminal, Cpu } from 'lucide-react'

function DashboardMockup() {
  const bars = [65, 80, 45, 90, 55, 75, 40, 85, 70]
  const health = Array.from({ length: 40 }, (_, i) => Math.abs(Math.sin(i * 0.5)) * 70 + 30)
  return (
    <div className="w-full h-full flex flex-col gap-2 p-1 min-h-[140px]">
      <div className="flex gap-1 mb-1">
        <div className="w-2 h-2 bg-white/30" />
        <div className="w-2 h-2 bg-white/30" />
        <div className="w-2 h-2 bg-[#FF4D00]" />
      </div>
      <div className="grid grid-cols-3 gap-2 flex-1">
        <div className="col-span-2 flex items-end gap-0.5 h-full min-h-[80px]">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 flex items-end h-full">
              <div
                className="w-full"
                style={{
                  height: `${h}%`,
                  background: 'linear-gradient(to top, #FF4D00, rgba(255,77,0,0.2))',
                }}
              />
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-center gap-1 border border-white/5 p-2">
          <span className="font-mono-tech text-[8px] text-white/30">USERS</span>
          <span className="font-mono-tech text-sm text-white font-medium">12.4K</span>
          <span className="font-mono-tech text-[8px] text-[#FF4D00]">↑ 23%</span>
        </div>
        <div className="col-span-3 flex items-center gap-px h-5">
          {health.map((h, i) => (
            <div
              key={i}
              className="flex-1"
              style={{
                height: `${Math.max(4, h * 0.25)}px`,
                background: h > 70 ? 'rgba(255,77,0,0.6)' : 'rgba(255,255,255,0.15)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function CodeMockup() {
  return (
    <div className="font-mono-tech text-[9px] leading-5 p-2">
      <div>
        <span className="text-white/30">const </span>
        <span className="text-[#FF4D00]">system</span>
        <span className="text-white/30"> = {'{'}</span>
      </div>
      <div className="pl-3">
        <span className="text-white/50">modules</span>
        <span className="text-white/30">: [</span>
      </div>
      <div className="pl-6">
        <span className="text-white/70">&apos;analytics&apos;</span>
        <span className="text-white/30">,</span>
      </div>
      <div className="pl-6">
        <span className="text-white/70">&apos;realtime&apos;</span>
        <span className="text-white/30">,</span>
      </div>
      <div className="pl-6">
        <span className="text-[#FF4D00]">&apos;deploy&apos;</span>
      </div>
      <div className="pl-3">
        <span className="text-white/30">],</span>
      </div>
      <div>
        <span className="text-white/30">{'}'}</span>
      </div>
    </div>
  )
}

function MetricsMockup() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-2 py-2">
      <svg width="80" height="80" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
        <circle
          cx="40"
          cy="40"
          r="34"
          fill="none"
          stroke="#FF4D00"
          strokeWidth="4"
          strokeDasharray={264}
          strokeDashoffset={52}
          strokeLinecap="square"
          transform="rotate(-90 40 40)"
        />
        <text x="40" y="36" textAnchor="middle" fill="white" fontSize="12" fontFamily="JetBrains Mono" fontWeight="500">
          98%
        </text>
        <text x="40" y="48" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="JetBrains Mono">
          UPTIME
        </text>
      </svg>
    </div>
  )
}

function TerminalMockup() {
  const lines = [
    { pre: '$ ', text: 'deploy --prod', color: 'text-white/60' },
    { pre: '  ', text: 'building modules...', color: 'text-white/30' },
    { pre: '✓ ', text: 'deployed in 1.2s', color: 'text-[#FF4D00]' },
    { pre: '$ ', text: '_', color: 'text-white/60 blink' },
  ]
  return (
    <div className="font-mono-tech text-[9px] leading-5 p-2 flex flex-col gap-0.5">
      {lines.map((l, i) => (
        <div key={i} className={l.color}>
          <span className="text-[#FF4D00]/60">{l.pre}</span>
          {l.text}
        </div>
      ))}
    </div>
  )
}

function UIMockup() {
  return (
    <div className="relative w-full h-full min-h-[80px] flex items-center justify-center">
      <div className="absolute w-3 h-3 bg-[#FF4D00]/60 top-4 left-6" />
      <div className="absolute h-px w-16 bg-white/20 top-8 left-10" />
      <div className="absolute w-8 h-8 border border-white/10 bottom-6 right-6" />
      <div className="absolute h-px w-12 bg-[#FF4D00]/40 bottom-10 right-4" />
      <div className="w-16 h-px bg-white/10" />
    </div>
  )
}

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
}

function BentoCard({ icon: Icon, tag, title, desc, visual: Visual, small = false, className = '' }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={`glass-card p-5 md:p-6 relative overflow-hidden flex flex-col h-full ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: hovered
            ? 'radial-gradient(circle at 100% 0%, rgba(255,77,0,0.08) 0%, transparent 60%)'
            : 'transparent',
          transition: 'background 0.4s ease',
        }}
      />

      <div className="flex items-start justify-between mb-3 relative z-10">
        <div className="flex items-center gap-2">
          {Icon && (
            <Icon
              size={14}
              style={{ color: '#FF4D00', opacity: hovered ? 1 : 0.5, transition: 'opacity 0.3s' }}
            />
          )}
          <span className="font-mono-tech text-[9px] text-white/30">{tag}</span>
        </div>
        <ArrowUpRight
          size={14}
          style={{
            color: hovered ? '#FF4D00' : 'rgba(255,255,255,0.3)',
            transform: hovered ? 'rotate(0deg)' : 'rotate(45deg)',
            transition: 'transform 0.3s, color 0.3s',
          }}
        />
      </div>

      {!small && (
        <>
          <div className="text-white/90 font-display font-medium text-sm md:text-base mb-1 relative z-10">
            {title}
          </div>
          {desc && <div className="font-mono-tech text-[9px] text-white/30 mb-3 relative z-10">{desc}</div>}
        </>
      )}

      {small && (
        <div className="text-2xl md:text-3xl font-display font-medium text-white relative z-10 mt-auto">
          {title}
        </div>
      )}

      {Visual && (
        <div className="flex-1 relative z-10 min-h-0 mt-auto">
          <Visual />
        </div>
      )}
    </div>
  )
}

export default function BentoGrid() {
  return (
    <section id="work" className="relative min-h-[100dvh] w-full py-20 md:py-24 px-6 md:px-12 bg-[#050505]">
      <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto pt-8">
        {/* Header */}
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.div
              className="font-mono-tech text-[10px] text-[#FF4D00]/60 mb-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              ── SECTION_01 / THE_BENTO_LAB
            </motion.div>
            <motion.h2
              className="font-display font-medium leading-[0.95] tracking-tight text-4xl md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <span className="block text-white">Sistemas como</span>
              <span className="block text-white/30">módulos estruturais.</span>
            </motion.h2>
          </div>
          <p className="font-mono-tech text-[10px] md:text-[11px] text-white/30 max-w-xs leading-relaxed">
            Cada módulo é uma célula funcional — projetada para compor, escalar e integrar sem fricção.
          </p>
        </div>

        {/* Grid — staggered fade-in + slide-up on enter */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-6 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[180px]"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div className="md:col-span-4 md:row-span-2 h-full" variants={cardVariants}>
            <BentoCard
              icon={Layers}
              tag="SYSTEM_01"
              title="SaaS Analytics Platform"
              desc="Pipeline de dados em tempo real com dashboards adaptativos."
              visual={DashboardMockup}
            />
          </motion.div>
          <motion.div className="md:col-span-2 h-full" variants={cardVariants}>
            <BentoCard
              icon={Code2}
              tag="SYSTEM_02"
              title="Design System"
              desc="Tokens semânticos + componentes atomizados."
              visual={CodeMockup}
            />
          </motion.div>
          <motion.div className="md:col-span-2 h-full" variants={cardVariants}>
            <BentoCard icon={Zap} tag="METRIC" title="0.4s LCP" small />
          </motion.div>
          <motion.div className="md:col-span-3 h-full" variants={cardVariants}>
            <BentoCard
              icon={Cpu}
              tag="SYSTEM_03"
              title="Real-time Monitoring"
              desc="Uptime 98% com alertas preditivos."
              visual={MetricsMockup}
            />
          </motion.div>
          <motion.div className="md:col-span-1 h-full" variants={cardVariants}>
            <BentoCard icon={Terminal} tag="CLI" title="DevTools" visual={TerminalMockup} />
          </motion.div>
          <motion.div className="md:col-span-2 h-full" variants={cardVariants}>
            <BentoCard icon={Layers} tag="UI_KIT" title="Interface Components" visual={UIMockup} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
