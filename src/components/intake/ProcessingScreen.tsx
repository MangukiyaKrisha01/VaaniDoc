import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Loader2 } from 'lucide-react'
import type { Language, ClinicalIntake } from '@/types'
import { DEMO_CASES } from '@/data/demo-data'

interface ProcessingScreenProps {
  onComplete: (intake: ClinicalIntake) => void
  input: string
  language: Language
}

const STEPS = [
  'Language Detection',
  'Speech Understanding',
  'Symptom Extraction',
  'Urgency Assessment',
  'Intake Generation',
]

export default function ProcessingScreen({ onComplete, language }: ProcessingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>
    if (currentStep < STEPS.length) {
      timeout = setTimeout(() => setCurrentStep(prev => prev + 1), 800)
    } else {
      timeout = setTimeout(() => {
        const mockCase = DEMO_CASES.find(c => c.language === language) ?? DEMO_CASES[0]
        onComplete(mockCase.intake)
      }, 600)
    }
    return () => clearTimeout(timeout)
  }, [currentStep, onComplete, language])

  return (
    <div className="flex flex-col justify-center items-center p-8 space-y-8 glass-card rounded-2xl w-full max-w-md mx-auto">
      <div className="w-14 h-14 rounded-full flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, #0ea5e9, #10b981)' }}>
        <Loader2 size={24} className="text-white animate-spin" />
      </div>
      <h2 className="text-xl font-heading font-bold text-white text-center">AI Processing Intake</h2>

      <div className="w-full space-y-3">
        {STEPS.map((step, index) => {
          const isActive = index === currentStep
          const isComplete = index < currentStep
          return (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: isComplete || isActive ? 1 : 0.35, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex items-center gap-4 p-3 rounded-lg"
              style={{
                background: isComplete ? 'rgba(16,185,129,0.06)' : isActive ? 'rgba(14,165,233,0.06)' : 'transparent',
              }}
            >
              <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">
                {isComplete
                  ? <CheckCircle2 size={20} className="text-mint-500" />
                  : isActive
                  ? <div className="w-4 h-4 border-2 border-sky-400 border-t-transparent rounded-full animate-spin" />
                  : <div className="w-3 h-3 rounded-full bg-white/10" />
                }
              </div>
              <span className={`text-sm transition-colors ${isComplete ? 'text-slate-300' : isActive ? 'text-white font-medium' : 'text-slate-600'}`}>
                {step}
              </span>
              {isComplete && index === 0 && (
                <span className="ml-auto text-xs text-mint-400 font-medium capitalize">{language}</span>
              )}
            </motion.div>
          )
        })}
      </div>

      <p className="text-xs text-slate-600 text-center">
        AI-assisted intake generation. Not a medical diagnosis.
      </p>
    </div>
  )
}
