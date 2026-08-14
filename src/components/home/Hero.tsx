import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Mic, ArrowRight, Shield, Zap } from 'lucide-react'

// Floating language characters for background
const FLOAT_CHARS = ['ગ', 'हि', 'த', 'తె', 'ম', 'ক', 'മ', 'ਪ', 'ଓ', 'অ']

function WaveformBars({ count = 9, active = true }: { count?: number; active?: boolean }) {
  return (
    <div className="flex items-end justify-center gap-1 h-8">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={active ? 'waveform-bar' : 'inline-block w-[3px] rounded-full bg-white/10'}
          style={active ? {
            height: `${12 + Math.sin(i * 0.9) * 10}px`,
            animationDelay: `${i * 0.1}s`,
          } : { height: '6px' }}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-grid-pattern" aria-label="Hero">
      {/* Background radial gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #0ea5e9 0%, transparent 70%)' }} />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full opacity-8"
          style={{ background: 'radial-gradient(circle, #10b981 0%, transparent 70%)' }} />
        {/* Floating language chars */}
        {FLOAT_CHARS.map((ch, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl font-heading font-bold select-none pointer-events-none"
            style={{
              left: `${8 + (i * 9)}%`,
              top: `${15 + (i % 3) * 25}%`,
              opacity: 0.04,
              color: i % 2 === 0 ? '#0ea5e9' : '#10b981',
            }}
            animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 5 + i * 0.7, repeat: Infinity, ease: 'easeInOut' }}
          >
            {ch}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT */}
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6"
                style={{ background: 'rgba(14,165,233,0.12)', color: '#38bdf8', border: '1px solid rgba(14,165,233,0.2)' }}>
                🇮🇳 Built for multilingual healthcare
              </div>

              {/* Heading */}
              <h1 className="section-heading text-5xl sm:text-6xl lg:text-7xl text-white mb-2 text-balance">
                Speak in Your
                <br />Language.
              </h1>
              <h2 className="section-heading text-5xl sm:text-6xl lg:text-7xl mb-6 text-balance">
                <span className="gradient-text">Let Your Doctor</span>
                <br />
                <span className="gradient-text">Understand.</span>
              </h2>

              {/* Supporting text */}
              <p className="text-slate-400 text-lg leading-relaxed max-w-lg mb-8">
                VaaniDoc uses AI-assisted multilingual voice and text intake to transform 
                regional-language patient conversations into structured clinical information 
                for doctors.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 mb-6">
                <Link to="/intake" className="btn-primary text-base px-6 py-3" aria-label="Start health intake">
                  <Mic size={18} />
                  Start Health Intake
                </Link>
                <a href="#workflow" className="btn-secondary text-base px-6 py-3"
                  onClick={e => { e.preventDefault(); document.querySelector('#workflow')?.scrollIntoView({ behavior: 'smooth' }) }}>
                  See How It Works
                  <ArrowRight size={16} />
                </a>
              </div>

              {/* Trust line */}
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                {['12+ Indian languages', 'Voice-first', 'Privacy-first', 'Low-bandwidth ready'].map(t => (
                  <span key={t} className="flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-mint-500" />
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT — Product Visualization */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            {/* Main floating card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card p-6 relative z-10"
            >
              {/* Patient voice card */}
              <div className="glass-card-light p-4 rounded-xl mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #0ea5e9, #10b981)' }}>
                    <Mic size={14} className="text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Patient speaking</div>
                    <div className="text-xs font-semibold text-sky-400">ગુજરાતી</div>
                  </div>
                  <div className="ml-auto flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-xs text-red-400">LIVE</span>
                  </div>
                </div>
                <p className="text-white text-sm leading-relaxed mb-3">
                  "મને ત્રણ દિવસથી તાવ આવે છે..."
                </p>
                <WaveformBars active />
              </div>

              {/* Flow steps */}
              <div className="space-y-2">
                {[
                  { label: 'Gujarati detected', icon: '🌐', color: 'sky', done: true },
                  { label: 'AI Processing', icon: '🧠', color: 'purple', done: true },
                  { label: 'Structured Clinical Intake', icon: '📋', color: 'mint', done: true },
                  { label: 'Doctor Dashboard', icon: '👨‍⚕️', color: 'green', done: false },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + i * 0.15 }}
                    className="flex items-center gap-3 p-2.5 rounded-lg"
                    style={{
                      background: item.done ? 'rgba(16,185,129,0.06)' : 'rgba(14,165,233,0.06)',
                      border: `1px solid rgba(${item.done ? '16,185,129' : '14,165,233'},0.15)`,
                    }}
                  >
                    <span className="text-base">{item.icon}</span>
                    <span className="text-sm text-white font-medium flex-1">{item.label}</span>
                    {item.done && (
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7" cy="7" r="6.5" stroke="#10b981" strokeWidth="1" />
                        <path d="M4.5 7l2 2 3-3" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                    {!item.done && (
                      <div className="w-3.5 h-3.5 rounded-full border-2 border-sky-500 border-t-transparent animate-spin" />
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -top-4 -right-4 glass-card px-3 py-2 flex items-center gap-2 z-20"
            >
              <Shield size={12} className="text-mint-500" />
              <span className="text-xs font-medium text-slate-300">Privacy Protected</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-4 -left-4 glass-card px-3 py-2 flex items-center gap-2 z-20"
            >
              <Zap size={12} className="text-amber-400" />
              <span className="text-xs font-medium text-slate-300">Low-bandwidth mode</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
