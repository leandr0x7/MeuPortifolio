import { useState } from 'react'
import { motion } from 'framer-motion'

const steps = [
  {
    num: '01',
    title: 'Architecture Design',
    desc: 'Modelagem estrutural do sistema antes da primeira linha de código. Contratos de API, fluxo de dados e diagramas de dependência.',
    specs: ['SCHEMA_DESIGN', 'API_CONTRACT', 'DATA_FLOW'],
    terminal: ['$ init_schema --strict', '  validating contracts...', '✓ schema compiled 0 errors', '$ _'],
    specValues: [92, 87, 94],
  },
  {
    num: '02',
    title: 'Interface Engineering',
    desc: 'Construção de sistemas de design atômicos com tokens semânticos, acessibilidade nativa e consistência visual total.',
    specs: ['COMPONENT_LIB', 'DESIGN_TOKENS', 'ACCESSIBILITY'],
    terminal: ['$ build_ui --atomic', '  generating tokens...', '✓ 248 components ready', '$ _'],
    specValues: [96, 100, 89],
  },
  {
    num: '03',
    title: 'System Integration',
    desc: 'Orquestração de serviços em tempo real, autenticação OAuth e pipelines de CI/CD automatizados.',
    specs: ['REALTIME', 'OAUTH_FLOW', 'CI_CD'],
    terminal: ['$ connect --realtime', '  auth handshake...', '✓ pipeline active', '$ _'],
    specValues: [98, 95, 91],
  },
  {
    num: '04',
    title: 'Optimization & Deploy',
    desc: 'Auditoria de performance, cache de borda e monitoramento contínuo em produção.',
    specs: ['PERF_AUDIT', 'EDGE_CACHE', 'MONITORING'],
    terminal: ['$ audit --lighthouse', '  analyzing bundle...', '✓ score 98/100', '$ _'],
    specValues: [98, 93, 100],
  },
]

function DashboardPanel({ step }) {
  return (
    <div className="glass-card relative overflow-hidden min-h-[400px]">
      <div
        className="absolute top-0 right-0 w-24 h-24 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 100% 0%, rgba(255,77,0,0.15) 0%, transparent 70%)',
        }}
      />
      {/* Corner accent lines */}
      <div className="absolute top-0 right-0 w-16 h-px bg-gradient-to-l from-[#FF4D00]/60 to-transparent" />
      <div className="absolute top-0 right-0 w-px h-16 bg-gradient-to-b from-[#FF4D00]/60 to-transparent" />

      <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5">
        <div className="w-2 h-2 bg-white/20" />
        <div className="w-2 h-2 bg-white/20" />
        <div className="w-2 h-2 bg-[#FF4D00]" />
        <span className="font-mono-tech text-[9px] text-white/30 ml-2">SYSTEM_MATRIX.exe</span>
      </div>

      <div className="p-6 flex flex-col gap-5">
        <div>
          <div className="font-mono-tech text-[9px] text-[#FF4D00] mb-1">MODULE_{step.num} ACTIVE</div>
          <div className="font-display font-medium text-white text-lg">{step.title}</div>
          <div className="font-mono-tech text-[9px] text-white/30 mt-2 leading-5">{step.desc}</div>
        </div>

        <div>
          <div className="flex justify-between mb-1">
            <span className="font-mono-tech text-[9px] text-white/30">EXECUTION_PROGRESS</span>
            <span className="font-mono-tech text-[9px] text-[#FF4D00]">{parseInt(step.num, 10) * 25}%</span>
          </div>
          <div className="h-px w-full bg-white/5">
            <motion.div
              className="h-full bg-[#FF4D00]"
              animate={{ width: `${parseInt(step.num, 10) * 25}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {step.specs.map((spec, i) => (
            <div key={spec} className="flex flex-col gap-1">
              <span className="font-mono-tech text-[8px] text-white/20">{spec}</span>
              <div className="h-px bg-white/5 w-full">
                <motion.div
                  className="h-full bg-[#FF4D00]/60"
                  animate={{ width: `${step.specValues[i]}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                />
              </div>
              <span className="font-mono-tech text-[8px] text-[#FF4D00]/60">{step.specValues[i]}%</span>
            </div>
          ))}
        </div>

        <div className="border border-white/5 p-3 bg-black/20">
          {step.terminal.map((line, i) => (
            <div key={i} className="font-mono-tech text-[9px] leading-5">
              <span className={i === 3 ? 'text-[#FF4D00]/60' : i === 2 ? 'text-[#FF4D00]' : 'text-white/30'}>
                {line}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section id="process" className="relative min-h-[100dvh] w-full py-20 md:py-24 px-6 md:px-12 bg-[#050505]">
      <div className="absolute inset-0 blueprint-grid opacity-15 pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto pt-8">
        <div className="mb-12 md:mb-16">
          <motion.div
            className="font-mono-tech text-[10px] text-[#FF4D00]/60 mb-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            ── SECTION_03 / THE_CODE_MATRIX
          </motion.div>
          <motion.h2
            className="font-display font-medium tracking-tight text-4xl md:text-6xl leading-[0.95]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="block text-white">Processo como</span>
            <span className="block text-white/30">arquitetura.</span>
          </motion.h2>
        </div>

        <div id="systems" className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div className="flex flex-col">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                className="border-t border-white/5 py-6 cursor-pointer group"
                style={{ opacity: activeStep === i ? 1 : 0.4, transition: 'opacity 0.3s' }}
                onClick={() => setActiveStep(i)}
                onHoverStart={() => setActiveStep(i)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <span className="font-mono-tech text-[11px] text-[#FF4D00] mt-0.5">{step.num}</span>
                    <div>
                      <div className="font-display font-medium text-white mb-2 transition-transform duration-300 group-hover:translate-x-2">
                        {step.title}
                      </div>
                      <div className="font-mono-tech text-[9px] text-white/30 leading-5 mb-3 max-w-md">
                        {step.desc}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {step.specs.map((spec) => (
                          <span
                            key={spec}
                            className="font-mono-tech text-[8px] text-white/30 border border-white/10 px-2 py-0.5"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div
                    className="w-1.5 h-1.5 mt-1 shrink-0 transition-colors"
                    style={{ background: activeStep === i ? '#FF4D00' : 'rgba(255,255,255,0.1)' }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="lg:sticky lg:top-24 self-start">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <DashboardPanel step={steps[activeStep]} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
