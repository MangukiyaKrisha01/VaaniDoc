import { Search, Quote, ArrowRight, Lightbulb } from 'lucide-react';
import type { Symptom } from '@/types'

export interface ExplainableAIProps {
  symptoms: Symptom[];
}

export default function ExplainableAI({ symptoms }: ExplainableAIProps) {
  const explainableSymptoms = symptoms.filter(s => s.sourceText);

  if (explainableSymptoms.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-white">
        <Lightbulb className="w-5 h-5 text-accent-teal" />
        <h3 className="font-heading text-lg font-semibold">Why was this extracted?</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {explainableSymptoms.map((symptom, idx) => (
          <div key={idx} className="glass-card rounded-xl border border-navy-700 p-4 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-accent-teal/10 to-transparent rounded-bl-full pointer-events-none" />
            
            <div className="flex items-center gap-2 mb-3">
              <Search className="w-4 h-4 text-accent-teal" />
              <span className="font-semibold text-white capitalize">{symptom.name}</span>
              {symptom.confidence && (
                <span className="ml-auto text-xs bg-navy-900 border border-navy-700 text-gray-400 px-2 py-0.5 rounded-full">
                  {symptom.confidence}% confidence
                </span>
              )}
            </div>
            
            <div className="space-y-3">
              <div className="bg-navy-900/80 rounded-lg p-3 border border-navy-700/50">
                <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                  <Quote className="w-3 h-3" /> Original Source
                </p>
                <p className="text-gray-200 text-sm font-medium">
                  {symptom.sourceText}
                </p>
              </div>
              
              <div className="flex items-center justify-center">
                <ArrowRight className="w-4 h-4 text-navy-600" />
              </div>
              
              <div className="bg-accent-teal/5 rounded-lg p-3 border border-accent-teal/10">
                <p className="text-xs text-accent-teal/70 mb-1">AI Interpreted</p>
                <p className="text-gray-300 text-sm">
                  Translated as <span className="text-white font-medium">"{symptom.name}"</span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
