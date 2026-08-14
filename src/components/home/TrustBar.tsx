import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Globe, Lock, Zap, Star } from 'lucide-react'

const STATS = [
  { value: '12+', label: 'Indian Languages', icon: Globe, color: '#0ea5e9' },
  { value: '<100 KB/s', label: 'Low Bandwidth Target', icon: Zap, color: '#10b981' },
  { value: '20', label: 'Validation Cases', icon: Star, color: '#f59e0b' },
  { value: 'Session-only', label: 'Privacy Model', icon: Lock, color: '#8b5cf6' },
]

export default function TrustBar() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section ref={ref} className="py-8 border-y border-white/5" style={{ background: 'rgba(14,165,233,0.02)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card p-4 flex flex-col items-center text-center gap-2"
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${stat.color}18`, border: `1px solid ${stat.color}30` }}>
                  <Icon size={17} style={{ color: stat.color }} />
                </div>
                <div className="font-heading font-bold text-xl text-white">{stat.value}</div>
                <div className="text-xs text-slate-500 leading-tight">{stat.label}</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
