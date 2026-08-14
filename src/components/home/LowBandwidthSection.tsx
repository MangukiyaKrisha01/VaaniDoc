import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Wifi, WifiOff, Zap } from 'lucide-react'

export default function LowBandwidthSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-20 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: connectivity visual */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}>
            <div className="glass-card p-6 space-y-4">
              <h3 className="font-heading font-bold text-white mb-4">Works on Any Connection</h3>
              {[
                { icon: Wifi, label: 'Strong Connection', sub: 'Full feature set, voice input', color: '#10b981', bars: 4 },
                { icon: Wifi, label: 'Slow Connection', sub: 'Low-bandwidth mode enabled, text input preferred', color: '#f59e0b', bars: 2 },
                { icon: WifiOff, label: 'Offline', sub: 'Text input, queue for submission when back online', color: '#ef4444', bars: 0 },
              ].map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div key={item.label}
                    initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2 + i * 0.15 }}
                    className="glass-card-light p-4 rounded-xl flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${item.color}18`, border: `1px solid ${item.color}30` }}>
                      <Icon size={18} style={{ color: item.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-white font-semibold text-sm">{item.label}</span>
                        {/* Signal bars */}
                        <div className="flex items-end gap-0.5 ml-auto">
                          {[1, 2, 3, 4].map(b => (
                            <div key={b} className="w-1.5 rounded-sm transition-all"
                              style={{
                                height: `${b * 4}px`,
                                background: b <= item.bars ? item.color : 'rgba(255,255,255,0.1)',
                              }} />
                          ))}
                        </div>
                      </div>
                      <p className="text-slate-500 text-xs">{item.sub}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Right: text */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-3">Last-Mile Ready</p>
            <h2 className="section-heading text-4xl sm:text-5xl text-white mb-5">
              Built for<br />the last mile.
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              Healthcare doesn't stop when the internet slows down. 
              VaaniDoc's lightweight interface adapts to real-world connectivity in rural India.
            </p>
            <div className="space-y-3">
              {[
                { icon: Zap, text: 'Compressed request payloads', color: '#f59e0b' },
                { icon: Zap, text: 'Text input fallback for voice', color: '#f59e0b' },
                { icon: Zap, text: 'Lightweight animated interface', color: '#f59e0b' },
                { icon: Zap, text: 'Cached static assets (PWA-ready)', color: '#f59e0b' },
                { icon: Zap, text: 'Queue & retry on reconnection', color: '#f59e0b' },
              ].map(({ icon: Icon, text, color }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-slate-300">
                  <Icon size={14} style={{ color }} />
                  {text}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
