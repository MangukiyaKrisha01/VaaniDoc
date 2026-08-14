import { motion } from 'framer-motion'
import type { Language } from '@/types'
import { LANGUAGES } from '@/data/demo-data'

interface LanguageSelectorProps {
  selected: Language | null
  onSelect: (lang: Language) => void
}

export default function LanguageSelector({ selected, onSelect }: LanguageSelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
      {LANGUAGES.map((lang) => (
        <motion.button
          key={lang.code}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(lang.code)}
          className={`flex flex-col items-center justify-center p-4 min-h-[72px] rounded-xl transition-all duration-200 ${
            selected === lang.code
              ? 'border-2 shadow-lg'
              : 'glass-card hover:border-sky-500/30'
          }`}
          style={selected === lang.code ? {
            border: '2px solid #0ea5e9',
            background: 'rgba(14,165,233,0.08)',
            boxShadow: '0 0 20px rgba(14,165,233,0.15)',
          } : {}}
          aria-label={`Select ${lang.name}`}
          aria-pressed={selected === lang.code}
        >
          <span className="text-xl font-heading font-semibold text-white mb-0.5">
            {lang.nativeName}
          </span>
          <span className="text-xs text-slate-400">
            {lang.name}
          </span>
        </motion.button>
      ))}
    </div>
  )
}
