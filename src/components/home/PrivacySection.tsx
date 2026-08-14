import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Lock, Eye, Trash2, ShieldCheck, Timer } from 'lucide-react'

const LIFECYCLE = [
  { icon: '🎙️', label: 'Patient Input', desc: 'Voice or text captured in-session' },
  { icon: '⏱️', label: 'Temporary Session', desc: 'Session-scoped data, no persistence' },
  { icon: '🧠', label: 'AI Processing', desc: 'On-demand extraction and analysis' },
  { icon: '👨‍⚕️', label: 'Doctor Review', desc: 'Structured intake presented to clinician' },
  { icon: '🔚', label: 'Session Ends', desc: 'Consultation concluded' },
  { icon: '🗑️', label: 'Data Cleared', desc: 'Session data no longer accessible' },
]

export default function PrivacySection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="privacy" ref={ref} className="py-20 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060d1a 0%, #0a1628 50%, #060d1a 100%)' }}>
      {/* Subtle glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #10b981 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}>
            <p className="text-xs font-semibold uppercase tracking-widest text-mint-500 mb-3">Privacy by Design</p>
            <h2 className="section-heading text-4xl sm:text-5xl text-white mb-5">
              Your story<br />stays yours.
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Designed around session-based processing and privacy-first healthcare workflows. 
              No permanent patient profiles. No unnecessary data retention.
            </p>
            <div className="space-y-3">
              {[
                { icon: Lock, text: 'Session-only data processing' },
                { icon: Eye, text: 'No permanent patient profiles' },
                { icon: Timer, text: 'Automatic session expiry' },
                { icon: ShieldCheck, text: 'Minimal data transmission' },
                { icon: Trash2, text: 'Data not retained after session' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-slate-300">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.2)' }}>
                    <Icon size={13} className="text-mint-500" />
                  </div>
                  {text}
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-600 mt-6">
              * Privacy claims reflect frontend session design. Backend implementation determines actual data handling.
            </p>
          </motion.div>

          {/* Right: lifecycle */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
            <div className="glass-card p-6">
              <h3 className="font-heading font-bold text-white mb-5 text-center">Session Lifecycle</h3>
              <div className="relative pl-8">
                {/* Vertical line */}
                <div className="absolute left-3 top-2 bottom-2 w-px"
                  style={{ background: 'linear-gradient(to bottom, #0ea5e9, #10b981)' }} />
                <div className="space-y-5">
                  {LIFECYCLE.map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: 10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="relative flex items-start gap-3"
                    >
                      <div className="absolute -left-8 top-1 w-3.5 h-3.5 rounded-full border-2 border-mint-500 bg-navy-800" />
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-base">{item.icon}</span>
                          <span className="font-semibold text-white text-sm">{item.label}</span>
                        </div>
                        <p className="text-slate-500 text-xs">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
