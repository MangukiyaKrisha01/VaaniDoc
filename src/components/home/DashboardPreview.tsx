import { motion } from 'framer-motion';

const DashboardPreview = () => {
  return (
    <section className="py-24 bg-navy-900 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-teal/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white font-heading section-heading"
          >
            Everything your doctor needs. Nothing they don't.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-gray-400 max-w-2xl mx-auto"
          >
            AI-generated summaries that are structured, clinical, and actionable.
          </motion.p>
        </div>

        <div className="relative">
          {/* Floating Badges */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-4 md:-left-12 top-10 z-20 glass-card bg-navy-800/80 px-4 py-2 rounded-lg border border-navy-700 shadow-xl"
          >
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-accent-teal"></div>
              <span className="text-xs font-medium text-white">Gujarati detected</span>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -right-4 md:-right-12 top-32 z-20 glass-card bg-navy-800/80 px-4 py-2 rounded-lg border border-navy-700 shadow-xl"
          >
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-accent-mint"></div>
              <span className="text-xs font-medium text-white">AI extraction complete</span>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute -left-2 md:-left-8 bottom-20 z-20 glass-card bg-navy-800/80 px-4 py-2 rounded-lg border border-navy-700 shadow-xl"
          >
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-amber-500"></div>
              <span className="text-xs font-medium text-white">Doctor review required</span>
            </div>
          </motion.div>

          {/* Main Dashboard Card */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-card rounded-2xl border border-navy-700 bg-[#0A1628] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-navy-700 flex justify-between items-center bg-navy-900/50">
              <h3 className="font-heading font-semibold text-white">Patient Intake Summary</h3>
              <span className="text-xs font-medium text-gray-400">Generated just now</span>
            </div>
            
            {/* Body */}
            <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Primary Details</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-navy-900/50 p-3 rounded-lg border border-navy-700/50">
                      <span className="text-xs text-gray-400 block mb-1">Language</span>
                      <span className="text-sm font-medium text-white">Gujarati</span>
                    </div>
                    <div className="bg-navy-900/50 p-3 rounded-lg border border-navy-700/50">
                      <span className="text-xs text-gray-400 block mb-1">Duration</span>
                      <span className="text-sm font-medium text-white">3 days</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Chief Complaint</h4>
                  <p className="text-lg text-white font-medium">Fever with mild headache</p>
                </div>

                <div>
                  <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Symptoms (AI Assessed)</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-green-500/10 border border-green-500/20 text-green-400 text-sm rounded-md">Fever</span>
                    <span className="px-3 py-1 bg-green-500/10 border border-green-500/20 text-green-400 text-sm rounded-md">Headache</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Urgency Level</h4>
                  <div className="urgency-mod inline-flex items-center space-x-2 px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-md text-amber-500 font-bold text-sm">
                    <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
                    <span>MODERATE</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Suggested Follow-up</h4>
                  <ul className="space-y-2">
                    <li className="text-sm text-gray-300 bg-navy-900/50 p-2 rounded border border-navy-700/30 border-l-2 border-l-accent-teal">
                      How severe is the fever?
                    </li>
                    <li className="text-sm text-gray-300 bg-navy-900/50 p-2 rounded border border-navy-700/30 border-l-2 border-l-accent-teal">
                      Any breathing difficulty?
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
