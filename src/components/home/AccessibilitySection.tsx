import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mic, Type, Eye, Volume2 } from 'lucide-react'

export default function AccessibilitySection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="accessibility" ref={ref} className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
          className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400 mb-3">Inclusive Design</p>
          <h2 className="section-heading text-4xl sm:text-5xl text-white mb-4">Designed for everyone.</h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Whether you are comfortable with technology or not, VaaniDoc works for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Standard Mode */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 }}>
            <div className="glass-card p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">Standard Mode</div>
              <div className="space-y-3">
                <div className="glass-card-light p-3 rounded-xl">
                  <p className="text-sm text-slate-300 mb-2">Tell us about your symptoms</p>
                  <div className="flex gap-2">
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white"
                      style={{ background: 'linear-gradient(135deg, #0ea5e9, #10b981)' }}>
                      <Mic size={11} /> Record
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 glass-card-light">
                      <Type size={11} /> Type
                    </button>
                  </div>
                </div>
                <div className="text-xs text-slate-500 space-y-1">
                  <div className="flex items-center gap-2"><span className="text-mint-500">✓</span> Full feature access</div>
                  <div className="flex items-center gap-2"><span className="text-mint-500">✓</span> Multi-step intake form</div>
                  <div className="flex items-center gap-2"><span className="text-mint-500">✓</span> Detailed review screens</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Simple Mode */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }}>
            <div className="glass-card p-6 border-sky-500/20"
              style={{ border: '1px solid rgba(14,165,233,0.2)' }}>
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs font-semibold uppercase tracking-widest text-sky-400">Simple Mode</div>
                <div className="text-xs px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  Low-literacy friendly
                </div>
              </div>
              <div className="text-center py-4">
                <div className="relative w-20 h-20 mx-auto mb-3 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-sky-500/10 ripple-effect" />
                  <div className="w-20 h-20 rounded-full flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #0ea5e9, #10b981)' }}>
                    <Mic size={28} className="text-white" />
                  </div>
                </div>
                <p className="text-2xl font-heading font-bold text-white mb-1">Speak</p>
                <p className="text-sm text-slate-400">Tap the button and speak</p>
              </div>
              <div className="text-xs text-slate-500 space-y-1">
                <div className="flex items-center gap-2"><span className="text-sky-400">✓</span> Larger buttons & text</div>
                <div className="flex items-center gap-2"><span className="text-sky-400">✓</span> Minimal navigation</div>
                <div className="flex items-center gap-2"><span className="text-sky-400">✓</span> Voice instructions</div>
                <div className="flex items-center gap-2"><span className="text-sky-400">✓</span> High contrast icons</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Accessibility features */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4 }}
          className="mt-10 max-w-3xl mx-auto">
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-white mb-4 text-center">Accessibility Features</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Eye, label: 'High Contrast' },
                { icon: Type, label: 'Large Text' },
                { icon: Mic, label: 'Voice Navigation' },
                { icon: Volume2, label: 'Screen Reader' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="glass-card-light p-3 rounded-xl flex flex-col items-center gap-1.5 text-center">
                  <Icon size={18} className="text-sky-400" />
                  <span className="text-xs text-slate-400">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
