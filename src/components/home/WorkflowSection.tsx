import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const STEPS = [
  { num: '01', icon: '🎤', title: 'Patient Speaks', desc: 'Patient speaks symptoms naturally in their own regional language using their phone mic.', color: '#0ea5e9' },
  { num: '02', icon: '🌐', title: 'Language Detection', desc: 'AI automatically identifies the language from audio or manually selected by patient.', color: '#8b5cf6' },
  { num: '03', icon: '🧠', title: 'AI Extraction', desc: 'Symptoms, duration and severity are extracted from the natural conversation.', color: '#f59e0b' },
  { num: '04', icon: '📋', title: 'Structured Intake', desc: 'An English-language structured clinical intake form is generated instantly.', color: '#10b981' },
  { num: '05', icon: '👨‍⚕️', title: 'Doctor Review', desc: 'The doctor receives the structured intake and can review alongside original statement.', color: '#06b6d4' },
]

export default function WorkflowSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="workflow" ref={ref} className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400 mb-3">How It Works</p>
          <h2 className="section-heading text-4xl sm:text-5xl text-white mb-4">
            From Patient Voice<br />to Clinical Intake
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Five steps that transform a regional language conversation into structured medical information.
          </p>
        </motion.div>

        {/* Desktop: horizontal flow */}
        <div className="hidden lg:block relative">
          {/* Connecting line */}
          <div className="absolute top-12 left-[10%] right-[10%] h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #0ea5e9 20%, #10b981 80%, transparent)' }} />

          <div className="grid grid-cols-5 gap-4 relative z-10">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.12, duration: 0.5 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Step icon circle */}
                <div className="relative mb-4">
                  <div className="w-24 h-24 rounded-2xl flex flex-col items-center justify-center glass-card group-hover:scale-105 transition-transform duration-200"
                    style={{ border: `1px solid ${step.color}25`, background: `${step.color}08` }}>
                    <span className="text-3xl mb-1">{step.icon}</span>
                    <span className="text-xs font-bold" style={{ color: step.color }}>STEP {step.num}</span>
                  </div>
                </div>
                <h3 className="font-heading font-bold text-white text-base mb-2">{step.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="lg:hidden relative pl-8">
          <div className="absolute left-3 top-2 bottom-2 w-px"
            style={{ background: 'linear-gradient(to bottom, #0ea5e9, #10b981)' }} />
          <div className="space-y-6">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="relative"
              >
                <div className="absolute -left-8 top-3 w-4 h-4 rounded-full border-2"
                  style={{ borderColor: step.color, background: step.color + '30' }} />
                <div className="glass-card p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">{step.icon}</span>
                    <span className="text-xs font-bold" style={{ color: step.color }}>STEP {step.num}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-white mb-1">{step.title}</h3>
                  <p className="text-slate-500 text-sm">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
