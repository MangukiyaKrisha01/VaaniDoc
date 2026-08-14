import { useState } from 'react'
import { Pencil, Check, X } from 'lucide-react'
import type { ClinicalIntake } from '@/types'

interface ConfirmationCardProps {
  intake: ClinicalIntake
  onConfirm: () => void
  onBack: () => void
  onEdit: (field: string, value: string) => void
}

export default function ConfirmationCard({ intake, onConfirm, onBack, onEdit }: ConfirmationCardProps) {
  const [editingField, setEditingField] = useState<string | null>(null)
  const [editValue, setEditValue] = useState('')

  const handleEdit = (field: string, value: string) => {
    setEditingField(field)
    setEditValue(value)
  }

  const handleSave = () => {
    if (editingField) onEdit(editingField, editValue)
    setEditingField(null)
  }

  const renderField = (label: string, field: string, value: string | undefined) => (
    <div key={field} className="py-3 border-b border-white/5 last:border-0">
      <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold block mb-1">{label}</span>
      {editingField === field ? (
        <div className="flex gap-2 items-center">
          <input
            type="text"
            className="flex-1 bg-navy-900 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-sky-500"
            value={editValue}
            onChange={e => setEditValue(e.target.value)}
            autoFocus
          />
          <button onClick={handleSave} className="p-2 text-mint-500 hover:bg-mint-500/10 rounded-lg">
            <Check size={16} />
          </button>
          <button onClick={() => setEditingField(null)} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg">
            <X size={16} />
          </button>
        </div>
      ) : (
        <div className="flex justify-between items-center group">
          <span className="text-white">{value ?? 'Not specified'}</span>
          <button onClick={() => handleEdit(field, value ?? '')} className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-500 hover:text-white transition-all">
            <Pencil size={13} />
          </button>
        </div>
      )}
    </div>
  )

  return (
    <div className="glass-card rounded-2xl p-6 md:p-8 w-full max-w-2xl mx-auto">
      <h2 className="section-heading text-2xl text-white mb-1">Please check your information</h2>
      <p className="text-sm text-slate-500 mb-6">AI-generated summary — Doctor review required. Not a diagnosis.</p>

      <div className="glass-card-light rounded-xl p-4 mb-6">
        {renderField('Language', 'language', intake.language)}
        {renderField('Chief Complaint', 'chiefComplaint', intake.chiefComplaint)}
        {renderField('Duration', 'duration', intake.duration)}
        {renderField('Severity', 'severity', intake.severity)}

        <div className="py-3">
          <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold block mb-2">Extracted Symptoms</span>
          <div className="flex flex-wrap gap-2">
            {intake.symptoms.map(sym => (
              <span key={sym.name} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-sm font-medium text-white"
                style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
                {sym.name}
                <button onClick={() => onEdit('removeSymptom', sym.name)} className="text-slate-500 hover:text-red-400 transition-colors">
                  <X size={11} />
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button onClick={onBack} className="btn-secondary flex-1 py-3 order-2 sm:order-1">← Go Back</button>
        <button onClick={onConfirm} className="btn-primary flex-1 py-3 order-1 sm:order-2">Send to Doctor →</button>
      </div>
    </div>
  )
}
