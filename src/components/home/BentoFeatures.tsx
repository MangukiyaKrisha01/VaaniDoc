import { motion } from 'framer-motion';
import { Mic, Languages, Brain, Wifi, Shield, Stethoscope } from 'lucide-react';

const BentoFeatures = () => {
  return (
    <section id="features" className="py-24 bg-navy-900 px-4 sm:px-6 lg:px-8 border-t border-navy-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white font-heading section-heading"
          >
            Built different. For real impact.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {/* Feature 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="col-span-1 md:col-span-2 row-span-1 glass-card rounded-2xl p-6 border border-navy-700 bg-navy-800/40 hover:bg-navy-800/60 transition-all group flex flex-col justify-end relative overflow-hidden"
          >
            <div className="absolute top-6 right-6 p-3 rounded-full bg-accent-teal/10 text-accent-teal group-hover:scale-110 transition-transform">
              <Mic className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 font-heading">Voice First</h3>
            <p className="text-gray-400 text-sm">Patients speak naturally in their language, removing literacy and typing barriers.</p>
          </motion.div>

          {/* Feature 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="col-span-1 row-span-1 glass-card rounded-2xl p-6 border border-navy-700 bg-navy-800/40 hover:bg-navy-800/60 transition-all group flex flex-col justify-end relative overflow-hidden"
          >
            <div className="absolute top-6 right-6 p-3 rounded-full bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform">
              <Languages className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 font-heading">12+ Languages</h3>
            <p className="text-gray-400 text-sm">Designed around India's linguistic diversity.</p>
          </motion.div>

          {/* Feature 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="col-span-1 row-span-1 glass-card rounded-2xl p-6 border border-navy-700 bg-navy-800/40 hover:bg-navy-800/60 transition-all group flex flex-col justify-end relative overflow-hidden"
          >
            <div className="absolute top-6 right-6 p-3 rounded-full bg-purple-500/10 text-purple-400 group-hover:scale-110 transition-transform">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 font-heading">AI Extraction</h3>
            <p className="text-gray-400 text-sm">Unstructured speech → structured intake.</p>
          </motion.div>

          {/* Feature 4 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="col-span-1 md:col-span-2 row-span-1 glass-card rounded-2xl p-6 border border-navy-700 bg-navy-800/40 hover:bg-navy-800/60 transition-all group flex flex-col justify-end relative overflow-hidden"
          >
            <div className="absolute top-6 right-6 flex items-end space-x-1 opacity-50 group-hover:opacity-100 transition-opacity">
               <div className="w-1.5 h-3 bg-accent-mint rounded-t-sm"></div>
               <div className="w-1.5 h-5 bg-accent-mint rounded-t-sm"></div>
               <div className="w-1.5 h-7 bg-accent-mint rounded-t-sm"></div>
               <div className="w-1.5 h-9 bg-accent-mint rounded-t-sm"></div>
            </div>
            <div className="absolute top-6 right-20 p-3 rounded-full bg-accent-mint/10 text-accent-mint group-hover:scale-110 transition-transform">
              <Wifi className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 font-heading">Low Bandwidth</h3>
            <p className="text-gray-400 text-sm">Built for rural connectivity. Works reliably even on slower networks.</p>
          </motion.div>

          {/* Feature 5 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="col-span-1 row-span-1 glass-card rounded-2xl p-6 border border-navy-700 bg-navy-800/40 hover:bg-navy-800/60 transition-all group flex flex-col justify-end relative overflow-hidden"
          >
            <div className="absolute top-6 right-6 p-3 rounded-full bg-amber-500/10 text-amber-500 group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 font-heading">Privacy First</h3>
            <p className="text-gray-400 text-sm">Session-oriented data handling.</p>
          </motion.div>

          {/* Feature 6 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="col-span-1 row-span-1 glass-card rounded-2xl p-6 border border-navy-700 bg-navy-800/40 hover:bg-navy-800/60 transition-all group flex flex-col justify-end relative overflow-hidden"
          >
            <div className="absolute top-6 right-6 p-3 rounded-full bg-pink-500/10 text-pink-400 group-hover:scale-110 transition-transform">
              <Stethoscope className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 font-heading">Doctor-in-the-Loop</h3>
            <p className="text-gray-400 text-sm">AI assists, doctors decide.</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BentoFeatures;
