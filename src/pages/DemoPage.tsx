import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import { DEMO_CASES, LANGUAGES } from '@/data/demo-data'
import type { DemoCase, Language } from '@/types'
import { Mic, ArrowRight, CheckCircle, Loader2, AlertTriangle } from 'lucide-react'

type DemoStep = 'select' | 'recording' | 'processing' | 'result'

const PROCESSING_STEPS = [
  { label: 'Language detected', delay: 600 },
  { label: 'Symptoms identified', delay: 1400 },
  { label: 'Duration extracted', delay: 2200 },
  { label: 'Urgency assessed', delay: 3000 },
  { label: 'Clinical intake generated', delay: 3800 },
]

export default function DemoPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState<DemoStep>('select')
  const [selectedCase, setSelectedCase] = useState<DemoCase | null>(null)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  const handleSelectCase = (dc: DemoCase) => {
    setSelectedCase(dc)
    setStep('recording')
  }

  const handleStartProcessing = () => {
    setStep('processing')
    setCompletedSteps([])
    PROCESSING_STEPS.forEach((s, i) => {
      setTimeout(() => {
        setCompletedSteps(prev => [...prev, i])
        if (i === PROCESSING_STEPS.length - 1) {
          setTimeout(() => setStep('result'), 600)
        }
      }, s.delay)
    })
  }

  const urgencyColor = (u: string) => u === 'high' ? 'text-red-400' : u === 'moderate' ? 'text-amber-400' : 'text-green-400'
  const urgencyBg   = (u: string) => u === 'high' ? 'bg-red-500/10 border-red-500/20' : u === 'moderate' ? 'bg-amber-500/10 border-amber-500/20' : 'bg-green-500/10 border-green-500/20'

  return (
    <div className="min-h-screen bg-navy-900">
      <Navbar />
      <div className="pt-24 pb-16 px-4 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.3)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            DEMO MODE — No Real Patient Information
          </div>
          <h1 className="section-heading text-4xl md:text-5xl text-white mb-3">
            See VaaniDoc in Action
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Choose a sample patient case to walk through the complete AI-assisted intake workflow.
          </p>
        </div>

        {/* Step: Select Case */}
        <AnimatePresence mode="wait">
          {step === 'select' && (
            <motion.div key="select" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <h2 className="text-white font-semibold text-lg mb-4">Select a Sample Patient</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {DEMO_CASES.map(dc => {
                  const lang = LANGUAGES.find(l => l.code === dc.language)
                  return (
                    <motion.button
                      key={dc.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSelectCase(dc)}
                      className="glass-card p-5 text-left hover:border-sky-500/30 transition-all duration-200 group"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <span className="text-2xl font-heading font-bold text-white">{lang?.nativeName}</span>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${urgencyBg(dc.intake.urgency)} ${urgencyColor(dc.intake.urgency)}`}>
                          {dc.intake.urgency.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mb-2">{lang?.name}</p>
                      <p className="text-sm text-slate-300 leading-relaxed line-clamp-2">{dc.patientStatement}</p>
                      <div className="mt-3 flex items-center gap-1 text-sky-400 text-xs font-medium group-hover:gap-2 transition-all">
                        Select this case <ArrowRight size={12} />
                      </div>
                    </motion.button>
                  )
                })}
              </div>
            </motion.div>
          )}

          {/* Step: Recording simulation */}
          {step === 'recording' && selectedCase && (
            <motion.div key="recording" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="text-center max-w-lg mx-auto">
              <div className="glass-card p-8 mb-6">
                <div className="text-slate-400 text-sm mb-2">Patient speaking in</div>
                <div className="text-2xl font-heading font-bold text-white mb-6">
                  {LANGUAGES.find(l => l.code === selectedCase.language)?.nativeName}
                </div>

                {/* Mic with ripple */}
                <div className="relative w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-sky-500/20 ripple-effect" />
                  <div className="absolute inset-0 rounded-full bg-sky-500/15 ripple-effect-2" />
                  <div className="w-24 h-24 rounded-full flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #0ea5e9, #10b981)' }}>
                    <Mic size={32} className="text-white" />
                  </div>
                </div>

                {/* Waveform */}
                <div className="flex items-end justify-center gap-1 h-10 mb-6">
                  {[4,7,5,9,6,8,4,7,5,6,8,5,7,4,6].map((h, i) => (
                    <div key={i} className="waveform-bar" style={{ height: `${h * 4}px`, animationDelay: `${i * 0.08}s` }} />
                  ))}
                </div>

                {/* Patient statement */}
                <div className="glass-card-light p-4 rounded-xl mb-4 text-right">
                  <p className="text-sm text-slate-400 mb-1">Patient says:</p>
                  <p className="text-white text-lg leading-relaxed">{selectedCase.patientStatement}</p>
                </div>

                <p className="text-xs text-amber-400 mb-6">⚠ Demo Data — Not Real Patient Information</p>

                <div className="flex gap-3 justify-center">
                  <button onClick={() => setStep('select')} className="btn-secondary px-5 py-2.5 text-sm">
                    ← Back
                  </button>
                  <button onClick={handleStartProcessing} className="btn-primary px-5 py-2.5 text-sm">
                    Process with AI <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step: AI Processing */}
          {step === 'processing' && (
            <motion.div key="processing" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="max-w-lg mx-auto text-center">
              <div className="glass-card p-8">
                <div className="w-14 h-14 rounded-full mx-auto mb-6 flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #0ea5e9, #10b981)' }}>
                  <Loader2 size={24} className="text-white animate-spin" />
                </div>
                <h2 className="font-heading font-bold text-xl text-white mb-2">AI Processing</h2>
                <p className="text-slate-400 text-sm mb-8">Analyzing patient statement...</p>
                <div className="space-y-3 text-left">
                  {PROCESSING_STEPS.map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="flex items-center gap-3 p-3 rounded-lg"
                      style={{ background: completedSteps.includes(i) ? 'rgba(16,185,129,0.08)' : 'rgba(255,255,255,0.03)' }}>
                      {completedSteps.includes(i)
                        ? <CheckCircle size={18} className="text-mint-500 flex-shrink-0" />
                        : i === completedSteps.length
                        ? <Loader2 size={18} className="text-sky-400 animate-spin flex-shrink-0" />
                        : <div className="w-4.5 h-4.5 rounded-full border border-white/10 flex-shrink-0" />
                      }
                      <span className={`text-sm ${completedSteps.includes(i) ? 'text-white' : 'text-slate-500'}`}>
                        {s.label}
                      </span>
                      {i === 0 && completedSteps.includes(0) && (
                        <span className="ml-auto text-xs font-medium text-mint-400">
                          {LANGUAGES.find(l => l.code === selectedCase?.language)?.name}
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Step: Result */}
          {step === 'result' && selectedCase && (
            <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div className="flex items-center gap-2 mb-6">
                <CheckCircle size={20} className="text-mint-500" />
                <span className="text-white font-semibold">AI-Assisted Intake Generated</span>
                <span className="ml-auto text-xs px-2 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  Demo Data
                </span>
              </div>

              {/* Original vs English side by side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="glass-card p-5">
                  <div className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-2">
                    Original — {LANGUAGES.find(l => l.code === selectedCase.language)?.nativeName}
                  </div>
                  <p className="text-white text-lg leading-relaxed">{selectedCase.patientStatement}</p>
                </div>
                <div className="glass-card p-5 border-sky-500/20">
                  <div className="text-xs text-sky-400 font-medium uppercase tracking-wider mb-2">
                    English AI Summary
                  </div>
                  <p className="text-slate-200 text-sm leading-relaxed">{selectedCase.intake.aiSummary}</p>
                  <p className="text-xs text-slate-500 mt-2">AI-translated — Doctor review required</p>
                </div>
              </div>

              {/* Clinical Intake Card */}
              <div className="glass-card p-6 mb-6">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-heading font-bold text-white">Clinical Intake</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">AI-Assisted</span>
                    <span className="text-xs text-slate-500">Not a Diagnosis</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
                  {[
                    { label: 'Language', value: LANGUAGES.find(l => l.code === selectedCase.language)?.name || '' },
                    { label: 'Chief Complaint', value: selectedCase.intake.chiefComplaint },
                    { label: 'Duration', value: selectedCase.intake.duration || 'Not specified' },
                    { label: 'Severity', value: selectedCase.intake.severity || 'Not specified' },
                  ].map(f => (
                    <div key={f.label} className="glass-card-light p-3 rounded-xl">
                      <div className="text-xs text-slate-500 mb-1">{f.label}</div>
                      <div className="text-white font-medium text-sm">{f.value}</div>
                    </div>
                  ))}
                </div>
                <div className="mb-5">
                  <div className="text-xs text-slate-500 mb-2">Extracted Symptoms</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedCase.intake.symptoms.map(s => (
                      <span key={s.name} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-sm font-medium text-white"
                        style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.25)' }}>
                        <CheckCircle size={12} className="text-mint-500" />
                        {s.name}
                        {s.confidence && <span className="text-xs text-slate-400">{Math.round(s.confidence * 100)}%</span>}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={`p-4 rounded-xl border flex items-start gap-3 ${urgencyBg(selectedCase.intake.urgency)}`}>
                  <AlertTriangle size={16} className={urgencyColor(selectedCase.intake.urgency)} />
                  <div>
                    <div className={`text-sm font-bold ${urgencyColor(selectedCase.intake.urgency)}`}>
                      AI Urgency Assessment: {selectedCase.intake.urgency.toUpperCase()}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">AI-generated assessment — Doctor review required — Not a medical diagnosis</div>
                  </div>
                </div>

                {/* Explainable AI */}
                {selectedCase.intake.symptoms.filter(s => s.sourceText).length > 0 && (
                  <div className="mt-5 pt-5 border-t border-white/5">
                    <div className="text-xs text-slate-500 mb-3">Why was this extracted?</div>
                    <div className="space-y-2">
                      {selectedCase.intake.symptoms.filter(s => s.sourceText).map(s => (
                        <div key={s.name} className="glass-card-light p-3 rounded-xl flex items-center gap-3 text-sm flex-wrap">
                          <span className="text-white font-medium">{s.name}</span>
                          <span className="text-slate-500">←</span>
                          <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-300 font-medium">{s.sourceText}</span>
                          <span className="text-slate-500">({s.sourceTranslation})</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3 justify-center">
                <button onClick={() => { setStep('select'); setSelectedCase(null); setCompletedSteps([]) }}
                  className="btn-secondary">Try Another Case</button>
                <button onClick={() => navigate('/doctor')} className="btn-primary">
                  Open Doctor Dashboard <ArrowRight size={14} />
                </button>
              </div>
              <p className="text-center text-xs text-slate-600 mt-4">
                All data shown is demo data. No real patient information used.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
