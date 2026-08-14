import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, X } from 'lucide-react';

export default function PrivacyIndicator() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-800 border border-navy-700 text-xs font-medium text-gray-300 hover:text-white hover:border-navy-600 transition-colors"
      >
        <Lock className="w-3 h-3 text-accent-teal" />
        Privacy Protected
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 p-4 rounded-xl glass-card border border-navy-700 shadow-xl z-50 text-left"
          >
            <button onClick={() => setIsOpen(false)} className="absolute top-2 right-2 text-gray-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-start gap-3 mt-2">
              <Lock className="w-5 h-5 text-accent-teal shrink-0 mt-0.5" />
              <p className="text-xs text-gray-300 leading-relaxed">
                Your health information is used only for this consultation session and is not retained after the session ends. Session data expires automatically after your consultation.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
