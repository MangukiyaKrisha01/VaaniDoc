import { useState } from 'react';
import { Globe, Languages, ArrowRightLeft } from 'lucide-react';
import type { ClinicalIntake } from '@/types'
import { motion } from 'framer-motion';

export interface SideBySideViewProps {
  intake: ClinicalIntake;
}

export default function SideBySideView({ intake }: SideBySideViewProps) {
  const [activeTab, setActiveTab] = useState<'original' | 'summary'>('original');

  return (
    <div className="w-full">
      {/* Mobile Tabs */}
      <div className="flex md:hidden mb-4 bg-navy-900 rounded-lg p-1 border border-navy-700">
        <button
          onClick={() => setActiveTab('original')}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
            activeTab === 'original' 
              ? 'bg-navy-800 text-white shadow-sm border border-navy-600' 
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          Original Text
        </button>
        <button
          onClick={() => setActiveTab('summary')}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
            activeTab === 'summary' 
              ? 'bg-navy-800 text-white shadow-sm border border-navy-600' 
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          AI Summary
        </button>
      </div>

      {/* Desktop side-by-side / Mobile stacked based on tab */}
      <div className="flex flex-col md:flex-row gap-6">
        
        {/* Left Panel: Original Text */}
        <div className={`flex-1 flex-col space-y-3 ${activeTab !== 'original' && 'hidden md:flex'}`}>
          <div className="flex items-center gap-2 text-gray-400 mb-2">
            <Globe className="w-4 h-4 text-accent-teal" />
            <span className="text-sm font-semibold uppercase tracking-wider">{intake.language} Statement</span>
          </div>
          
          <div className="glass-card rounded-xl p-5 border border-navy-700 h-full min-h-[250px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-3 opacity-10">
              <Languages className="w-16 h-16" />
            </div>
            <p className="text-xl leading-relaxed text-gray-200 font-medium relative z-10" style={{ wordBreak: 'break-word' }}>
              "{intake.originalText || intake.chiefComplaint}"
            </p>
            <div className="absolute bottom-4 left-5">
              <span className="text-xs text-gray-500 font-medium bg-navy-900/80 px-2 py-1 rounded border border-navy-800">
                Original patient statement
              </span>
            </div>
          </div>
        </div>

        {/* Visual Separator for Desktop */}
        <div className="hidden md:flex flex-col items-center justify-center py-8">
          <div className="w-px h-full bg-gradient-to-b from-transparent via-navy-600 to-transparent relative">
            <motion.div 
              animate={{ y: [0, 100, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="absolute -left-[3px] top-1/4 w-[7px] h-[7px] rounded-full bg-accent-teal shadow-[0_0_10px_rgba(14,165,233,0.8)]"
            />
          </div>
          <div className="bg-navy-800 p-2 rounded-full border border-navy-700 my-2 z-10">
            <ArrowRightLeft className="w-4 h-4 text-gray-400" />
          </div>
          <div className="w-px h-full bg-gradient-to-b from-transparent via-navy-600 to-transparent" />
        </div>

        {/* Right Panel: AI Summary */}
        <div className={`flex-1 flex-col space-y-3 ${activeTab !== 'summary' && 'hidden md:flex'}`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-gray-400">
              <Languages className="w-4 h-4 text-accent-mint" />
              <span className="text-sm font-semibold uppercase tracking-wider">English AI Summary</span>
            </div>
          </div>

          <div className="glass-card rounded-xl p-5 border border-accent-teal/20 bg-navy-800/40 h-full min-h-[250px] flex flex-col relative shadow-[inset_0_0_20px_rgba(14,165,233,0.03)]">
            <p className="text-gray-300 leading-relaxed whitespace-pre-wrap flex-1 relative z-10">
              {intake.aiSummary || "Summary generated based on patient statements."}
            </p>
            <div className="mt-4 pt-4 border-t border-navy-700/50 flex items-center justify-between z-10">
              <span className="text-xs text-amber-500/80 italic">
                AI-translated summary — Doctor review required
              </span>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
