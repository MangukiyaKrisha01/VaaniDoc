import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Mic, ArrowRight, Activity } from 'lucide-react'

export default function FinalCTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-8"
          style={{ background: 'radial-gradient(ellipse, #0ea5e9 0%, transparent 70%)' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400 mb-4">Get Started</p>
          <h2 className="section-heading text-5xl sm:text-6xl text-white mb-5 text-balance">
            Better communication.<br />
            Better intake.<br />
            <span className="gradient-text">Better care.</span>
          </h2>
          <p className="text-slate-400 text-xl max-w-xl mx-auto mb-10">
            VaaniDoc bridges the language gap between patients and healthcare professionals 
            across India's linguistic diversity.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <Link to="/intake" className="btn-primary text-base px-8 py-4">
              <Mic size={20} />
              Start Health Intake
            </Link>
            <Link to="/doctor" className="btn-secondary text-base px-8 py-4">
              <Activity size={18} />
              Doctor Dashboard
              <ArrowRight size={16} />
            </Link>
          </div>

          <Link to="/demo" className="inline-flex items-center gap-2 text-sm text-sky-400 hover:text-sky-300 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            Try the hackathon demo first
            <ArrowRight size={14} />
          </Link>

          {/* Disclaimer */}
          <div className="mt-10 glass-card p-4 rounded-xl max-w-2xl mx-auto">
            <p className="text-xs text-slate-500 leading-relaxed">
              ⚕️ <strong className="text-slate-400">Medical Disclaimer:</strong> VaaniDoc provides 
              AI-assisted health intake support and does not provide medical diagnosis or replace a 
              qualified healthcare professional. Always consult a licensed medical professional for 
              health advice and treatment decisions.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
