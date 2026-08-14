import { HelpCircle, Info, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export interface SuggestedQuestionsProps {
  questions: string[];
  onSelect: (q: string) => void;
  selectedQuestions: string[];
}

export default function SuggestedQuestions({ questions, onSelect, selectedQuestions }: SuggestedQuestionsProps) {
  if (!questions || questions.length === 0) return null;

  return (
    <div className="space-y-4 w-full">
      <div className="flex items-center gap-2 text-white">
        <HelpCircle className="w-5 h-5 text-accent-mint" />
        <h3 className="font-heading text-lg font-semibold">AI-Generated Suggested Questions</h3>
        <div className="relative group ml-1 cursor-help">
          <Info className="w-4 h-4 text-gray-500" />
          <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-2 bg-navy-700 text-xs text-gray-200 rounded shadow-xl border border-navy-600 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 text-center">
            These are suggestions based on extracted symptoms, not diagnostic recommendations.
            <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-navy-700"></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {questions.map((q, idx) => {
          const isSelected = selectedQuestions.includes(q);
          return (
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              key={idx}
              onClick={() => onSelect(q)}
              className={`text-left p-4 rounded-xl border transition-all duration-200 flex items-start gap-3 ${
                isSelected 
                  ? 'bg-gradient-to-r from-navy-800 to-navy-700 border-accent-teal/50 shadow-[0_0_15px_rgba(14,165,233,0.1)]' 
                  : 'glass-card border-navy-700 hover:border-navy-500 hover:bg-navy-800/60'
              }`}
            >
              <div className={`mt-0.5 shrink-0 w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                isSelected 
                  ? 'border-accent-teal bg-accent-teal/20 text-accent-teal' 
                  : 'border-gray-500 text-transparent'
              }`}>
                <CheckCircle className="w-3.5 h-3.5" />
              </div>
              <span className={`text-sm md:text-base leading-snug ${isSelected ? 'text-white font-medium' : 'text-gray-300'}`}>
                {q}
              </span>
            </motion.button>
          );
        })}
      </div>

      <p className="text-xs text-gray-500 flex items-center gap-1 mt-2">
        <Info className="w-3 h-3" />
        Select questions to mark as asked during consultation.
      </p>
    </div>
  );
}
