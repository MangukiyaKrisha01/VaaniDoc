import { motion, AnimatePresence } from 'framer-motion';
import { Clock, AlertCircle, CheckCircle2, Loader2, User } from 'lucide-react';
import { MOCK_QUEUE } from '@/data/demo-data';

export interface PatientQueueProps {
  queue: typeof MOCK_QUEUE;
  onSelectPatient: (sessionId: string) => void;
  selectedId?: string;
}

const urgencyColors = {
  high: 'bg-red-500/10 text-red-500 border-red-500/20',
  mod: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  low: 'bg-green-500/10 text-green-500 border-green-500/20'
};

const statusConfig = {
  processing: { icon: Loader2, className: 'text-accent-teal animate-spin', label: 'Processing' },
  ready: { icon: CheckCircle2, className: 'text-blue-400', label: 'Ready' },
  reviewed: { icon: CheckCircle2, className: 'text-gray-500', label: 'Reviewed' }
};

export default function PatientQueue({ queue, onSelectPatient, selectedId }: PatientQueueProps) {
  return (
    <div className="w-full">
      <h2 className="section-heading mb-4 flex items-center justify-between text-white">
        <span>Patient Queue</span>
        <span className="text-sm font-normal text-gray-400 bg-navy-800 px-3 py-1 rounded-full border border-navy-700">
          {queue.length} Waitlisted
        </span>
      </h2>
      
      <div className="space-y-3">
        <AnimatePresence>
          {queue.map((patient, index) => {
            const isSelected = selectedId === patient.sessionId;
            const StatusIcon = statusConfig[patient.status as keyof typeof statusConfig]?.icon || User;
            const statusStyle = statusConfig[patient.status as keyof typeof statusConfig];
            
            return (
              <motion.div
                key={patient.sessionId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onSelectPatient(patient.sessionId)}
                className={`glass-card p-4 rounded-xl cursor-pointer border transition-all duration-200 ${
                  isSelected 
                    ? 'border-accent-teal bg-navy-800/80 shadow-[0_0_15px_rgba(14,165,233,0.15)]' 
                    : 'border-navy-700 hover:border-navy-600 hover:bg-navy-800/50'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-navy-900 rounded-full p-3 border border-navy-700 shrink-0">
                      <User className="w-5 h-5 text-gray-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-white">
                          ID: {patient.sessionId}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded bg-navy-900 text-gray-400 border border-navy-700">
                          {patient.language}
                        </span>
                      </div>
                      <p className="text-sm text-gray-300 line-clamp-1">{patient.chiefComplaint}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 md:justify-end shrink-0">
                    <div className={`px-3 py-1 rounded-full border text-xs font-medium flex items-center gap-1 ${urgencyColors[patient.urgency as keyof typeof urgencyColors] || urgencyColors.low}`}>
                      <AlertCircle className="w-3 h-3" />
                      {patient.urgency.toUpperCase()}
                    </div>
                    
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 bg-navy-900 px-2.5 py-1.5 rounded-md border border-navy-700">
                      <StatusIcon className={`w-3.5 h-3.5 ${statusStyle?.className}`} />
                      <span className="hidden sm:inline">{statusStyle?.label}</span>
                    </div>
                    
                    <div className="flex items-center gap-1 text-xs text-gray-500 whitespace-nowrap">
                      <Clock className="w-3 h-3" />
                      {patient.time}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        
        {queue.length === 0 && (
          <div className="text-center py-10 glass-card rounded-xl border border-navy-700">
            <p className="text-gray-400">No patients currently in queue.</p>
          </div>
        )}
      </div>
    </div>
  );
}
