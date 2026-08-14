import { motion, type Variants } from 'framer-motion'

const languages = [
  "ગુજરાતી", "हिन्दी", "मराठी", "বাংলা", "தமிழ்", "తెలుగు",
  "ಕನ್ನಡ", "മലയാളം", "ਪੰਜਾਬੀ", "ଓଡ଼ିଆ", "অসমীয়া", "English"
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 } as never,
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1, scale: 1,
    transition: { type: 'spring', stiffness: 120, damping: 14 } as never,
  },
}


const LanguageShowcase = () => {
  return (
    <section id="languages" className="py-24 bg-navy-900 px-4 sm:px-6 lg:px-8 border-t border-navy-800 overflow-hidden relative">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white font-heading section-heading mb-16"
        >
          Healthcare should speak your language.
        </motion.h2>

        <div className="relative flex justify-center items-center min-h-[400px]">
          {/* Center Animated Waveform */}
          <div className="absolute inset-0 m-auto w-32 h-32 flex items-center justify-center space-x-1.5 z-0">
             {[1, 2, 3, 4, 5, 6, 7, 8].map((bar) => (
                <motion.div
                  key={bar}
                  className="w-1.5 bg-gradient-to-t from-accent-teal to-accent-mint rounded-full opacity-50"
                  animate={{ height: [10, Math.random() * 60 + 20, 10] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: bar * 0.1, ease: "easeInOut" }}
                />
              ))}
          </div>
          
          <div className="absolute inset-0 m-auto w-64 h-64 bg-accent-teal/10 rounded-full blur-[80px] pointer-events-none"></div>

          {/* Language Chips Grid */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4 relative z-10 max-w-3xl"
          >
            {languages.map((lang, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 rounded-full bg-navy-800/80 backdrop-blur-md border border-navy-700 text-white font-medium text-lg lg:text-xl shadow-lg hover:border-accent-teal hover:shadow-[0_0_15px_rgba(14,165,233,0.3)] transition-all cursor-default select-none"
              >
                {lang}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LanguageShowcase;
