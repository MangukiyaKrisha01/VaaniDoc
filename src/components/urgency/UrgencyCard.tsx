import { AlertTriangle, Clock, ShieldAlert } from 'lucide-react'
import type { UrgencyLevel } from '@/types'

interface UrgencyCardProps {
  urgency: UrgencyLevel
  compact?: boolean
}

export default function UrgencyCard({ urgency, compact = false }: UrgencyCardProps) {
  const isHigh = urgency === 'high'

  const config: Record<UrgencyLevel, {
    color: string; bg: string; border: string
    icon: typeof ShieldAlert; title: string; badgeClass: string; label: string
  }> = {
    high: {
      color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/30',
      icon: ShieldAlert,
      title: 'Prompt medical evaluation recommended.',
      badgeClass: 'bg-red-500/20 text-red-400 border border-red-500/30',
      label: 'HIGH',
    },
    moderate: {
      color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/30',
      icon: Clock,
      title: 'Doctor review recommended soon.',
      badgeClass: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
      label: 'MODERATE',
    },
    low: {
      color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/30',
      icon: AlertTriangle,
      title: 'Routine consultation. Doctor review at your convenience.',
      badgeClass: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
      label: 'LOW',
    },
  }

  const current = config[urgency]
  const Icon = current.icon

  if (compact) {
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${current.badgeClass}`}>
        <Icon className="w-3 h-3" />
        {current.label} URGENCY
      </span>
    )
  }

  return (
    <div className={`rounded-xl border p-5 ${current.bg} ${current.border}`}>
      <div className="flex items-start gap-4">
        <div className={`p-2.5 rounded-lg bg-navy-800/50 ${current.color} flex-shrink-0`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 text-left">
          <span className={`text-xs font-bold tracking-widest ${current.color} uppercase`}>
            {current.label} Urgency — AI-Generated Assessment
          </span>
          <h4 className="text-white font-medium text-base mt-1">{current.title}</h4>

          {isHigh && (
            <div className="mt-3 bg-red-950/40 border border-red-500/20 p-3 rounded-lg">
              <p className="text-red-200 text-sm font-medium">
                ⚠ Potential red-flag symptoms detected. Please inform the attending healthcare professional immediately.
              </p>
            </div>
          )}

          <div className="mt-3 flex flex-col gap-0.5">
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Doctor review required</p>
            <p className="text-xs text-slate-500">Not a medical diagnosis — AI-generated urgency assessment</p>
          </div>
        </div>
      </div>
    </div>
  )
}
