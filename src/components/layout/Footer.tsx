import { Link } from 'react-router-dom'
import { Mic, Activity, Shield, Accessibility, ExternalLink } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy-900 border-t border-white/5" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #0ea5e9, #10b981)' }}>
                <Mic size={14} className="text-white" strokeWidth={2.5} />
              </div>
              <span className="font-heading font-bold text-lg text-white">VaaniDoc</span>
            </div>
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              Multilingual AI-assisted health intake for inclusive healthcare. 
              Bridging language gaps between patients and healthcare professionals.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">Product</h4>
            <ul className="space-y-2">
              {[
                { label: 'Patient Intake', to: '/intake', icon: Mic },
                { label: 'Doctor Dashboard', to: '/doctor', icon: Activity },
              ].map(({ label, to, icon: Icon }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    <Icon size={12} />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">Info</h4>
            <ul className="space-y-2">
              {[
                { label: 'Privacy', href: '#privacy', icon: Shield },
                { label: 'Accessibility', href: '#accessibility', icon: Accessibility },
              ].map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                    onClick={(e) => {
                      e.preventDefault()
                      const el = document.querySelector(href)
                      if (el) el.scrollIntoView({ behavior: 'smooth' })
                    }}
                  >
                    <Icon size={12} />
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/demo"
                  className="flex items-center gap-2 text-sm text-sky-400 hover:text-sky-300 transition-colors"
                >
                  <ExternalLink size={12} />
                  Try Demo
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-white/5 pt-6">
          <p className="text-xs text-slate-500 leading-relaxed max-w-3xl">
            <span className="text-slate-400 font-medium">⚕️ Medical Disclaimer: </span>
            VaaniDoc provides AI-assisted health intake support and does not provide medical diagnosis 
            or replace a qualified healthcare professional. Always consult a licensed medical professional 
            for health advice and treatment decisions.
          </p>
          <p className="text-xs text-slate-600 mt-3">
            © 2026 VaaniDoc. Built for inclusive healthcare. 🇮🇳
          </p>
        </div>
      </div>
    </footer>
  )
}
