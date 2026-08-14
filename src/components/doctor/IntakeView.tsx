import { useState } from 'react'
import type { ClinicalIntake, DoctorFeedback } from '@/types'
import UrgencyCard from '@/components/urgency/UrgencyCard'
import { CheckCircle, Pencil, Info } from 'lucide-react'

interface IntakeViewProps {
  intake: ClinicalIntake
  onFeedback: (feedback: DoctorFeedback) => void
}

export default function IntakeView({ intake, onFeedback }: IntakeViewProps) {
  const [symptomFeedback, setSymptomFeedback] = useState<Record<string, 'correct' | 'incorrect' | 'edited'>>({})
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false)

  const markSymptom = (name: string, status: 'correct' | 'incorrect') => {
    setSymptomFeedback(prev => ({ ...prev, [name]: status }))
  }

  const submitFeedback = () => {
    onFeedback({
      intakeId: intake.id,
      symptomFeedback,
      submittedAt: new Date().toISOString(),
    })
    setFeedbackSubmitted(true)
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="glass-card p-5 rounded-xl">
        <div className="flex items-start justify-between mb-4 flex-wrap gap-2">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-400">AI-Assisted Clinical Intake</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">NOT A DIAGNOSIS</span>
            </div>
            <p className="text-xs text-slate-500">Session: {intake.sessionId} · Doctor review required</p>
          </div>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
          {[
            { label: 'Language', value: intake.language },
            { label: 'Chief Complaint', value: intake.chiefComplaint },
            { label: 'Duration', value: intake.duration ?? 'Not specified' },
            { label: 'Severity', value: intake.severity ?? 'Not specified' },
          ].map(f => (
            <div key={f.label} className="glass-card-light p-3 rounded-xl">
              <div className="text-xs text-slate-500 mb-1">{f.label}</div>
              <div className="text-white font-medium text-sm capitalize">{f.value}</div>
            </div>
          ))}
        </div>

        {/* Symptoms with feedback */}
        <div className="mb-5">
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Extracted Symptoms</div>
          <div className="space-y-2">
            {intake.symptoms.map(sym => (
              <div key={sym.name} className="flex items-center justify-between p-2.5 glass-card-light rounded-xl">
                <div className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-mint-500" />
                  <span className="text-white text-sm font-medium">{sym.name}</span>
                  {sym.confidence && (
                    <span className="text-xs text-slate-500">{Math.round(sym.confidence * 100)}%</span>
                  )}
                </div>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => markSymptom(sym.name, 'correct')}
                    className={`text-xs px-2 py-1 rounded-lg transition-colors ${symptomFeedback[sym.name] === 'correct' ? 'bg-mint-500/20 text-mint-400' : 'text-slate-500 hover:text-mint-400'}`}
                  >✓ Correct</button>
                  <button
                    onClick={() => markSymptom(sym.name, 'incorrect')}
                    className={`text-xs px-2 py-1 rounded-lg transition-colors ${symptomFeedback[sym.name] === 'incorrect' ? 'bg-red-500/20 text-red-400' : 'text-slate-500 hover:text-red-400'}`}
                  >✕ Incorrect</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Urgency */}
        <UrgencyCard urgency={intake.urgency} />

        {/* Possible categories */}
        <div className="mt-4">
          <div className="flex items-center gap-1.5 mb-2">
            <Info size={12} className="text-slate-500" />
            <span className="text-xs text-slate-500 uppercase tracking-wider">Possible Symptom Categories — Not Diagnosis</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {intake.possibleCategories.map(cat => (
              <span key={cat} className="text-xs px-2.5 py-1 rounded-lg glass-card-light text-slate-300">{cat}</span>
            ))}
          </div>
        </div>

        {/* Missing info */}
        {intake.missingInfo.length > 0 && (
          <div className="mt-4 pt-4 border-t border-white/5">
            <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">What the AI still needs to know</div>
            <ul className="space-y-1">
              {intake.missingInfo.map((info, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                  <span className="text-amber-400 mt-0.5">?</span>{info}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* AI Confidence */}
        {intake.confidence && (
          <div className="mt-4 pt-4 border-t border-white/5">
            <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">AI Confidence (from backend)</div>
            <div className="flex gap-4 flex-wrap">
              {intake.confidence.symptomExtraction && (
                <div className="text-sm"><span className="text-slate-400">Symptoms: </span><span className="text-white font-medium">{Math.round(intake.confidence.symptomExtraction * 100)}%</span></div>
              )}
              {intake.confidence.languageDetection && (
                <div className="text-sm"><span className="text-slate-400">Language: </span><span className="text-white font-medium">{Math.round(intake.confidence.languageDetection * 100)}%</span></div>
              )}
              {intake.confidence.urgencyClassification && (
                <div className="text-sm"><span className="text-slate-400">Urgency: </span><span className="text-white font-medium">{Math.round(intake.confidence.urgencyClassification * 100)}%</span></div>
              )}
            </div>
          </div>
        )}

        {/* AI Summary */}
        <div className="mt-4 pt-4 border-t border-white/5">
          <div className="text-xs text-sky-400 uppercase tracking-wider mb-2">AI-Generated Summary</div>
          <p className="text-slate-300 text-sm leading-relaxed">{intake.aiSummary}</p>
          <p className="text-xs text-slate-600 mt-2">AI-assisted summary — Doctor review required — {intake.disclaimer}</p>
        </div>

        {/* Feedback button */}
        {!feedbackSubmitted ? (
          <button onClick={submitFeedback} className="mt-5 btn-secondary w-full flex items-center justify-center gap-2 text-sm">
            <Pencil size={14} /> Submit Doctor Feedback
          </button>
        ) : (
          <div className="mt-5 p-3 rounded-xl bg-mint-500/10 border border-mint-500/20 text-center text-sm text-mint-400">
            ✓ Feedback submitted — Thank you
          </div>
        )}
      </div>
    </div>
  )
}
