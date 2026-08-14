import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'
import LanguageSelector from '@/components/patient/LanguageSelector'
import VoiceRecorder from '@/components/voice/VoiceRecorder'
import ProcessingScreen from '@/components/intake/ProcessingScreen'
import ConfirmationCard from '@/components/intake/ConfirmationCard'
import UrgencyCard from '@/components/urgency/UrgencyCard'
import NetworkIndicator from '@/components/ui/NetworkIndicator'
import PrivacyIndicator from '@/components/ui/PrivacyIndicator'
import type { Language, ClinicalIntake } from '@/types'
import { LANGUAGES } from '@/data/demo-data'

export default function PatientIntakePage() {
  const [step, setStep] = useState(1);
  const [language, setLanguage] = useState<Language | null>(null);
  const [inputMode, setInputMode] = useState<'voice' | 'text'>('voice');
  const [textInput, setTextInput] = useState('');
  const [intake, setIntake] = useState<ClinicalIntake | null>(null);

  const handleNextStep = () => setStep((s) => Math.min(s + 1, 5));
  const handlePrevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleEditIntake = (field: string, value: string) => {
    if (!intake) return
    if (field === 'removeSymptom') {
      setIntake({ ...intake, symptoms: intake.symptoms.filter(s => s.name !== value) })
    } else {
      setIntake({ ...intake, [field]: value })
    }
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8">
            <div className="text-center space-y-3 mb-8">
              <h1 className="text-3xl md:text-4xl font-heading text-white">Select Your Language</h1>
              <p className="text-gray-400">Please choose the language you prefer to communicate in.</p>
            </div>
            <LanguageSelector selected={language} onSelect={setLanguage} />
            <div className="flex justify-center pt-8">
              <button 
                onClick={handleNextStep} 
                disabled={!language} 
                className={`btn-primary w-full md:w-auto md:px-12 py-3 ${!language ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                Continue
              </button>
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8 max-w-2xl mx-auto">
             <div className="text-center space-y-3 mb-6 relative">
               <div className="absolute right-0 top-0">
                 <NetworkIndicator variant="inline" />
               </div>
               <h1 className="text-3xl font-heading text-white">Describe Your Symptoms</h1>
               <p className="text-slate-400">Listening in {LANGUAGES.find(l => l.code === language)?.nativeName ?? language}</p>
             </div>
             
             {inputMode === 'voice' ? (
               <VoiceRecorder 
                 language={language!} 
                 onTranscript={(text) => { setTextInput(text); handleNextStep(); }} 
                 onError={() => {}} 
                 onSwitchToText={() => setInputMode('text')} 
               />
             ) : (
               <div className="glass-card p-6 rounded-2xl space-y-6">
                  <textarea 
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    placeholder="Type your symptoms here..."
                    className="w-full h-40 bg-navy-900 border border-navy-700 rounded-xl p-4 text-white focus:outline-none focus:border-accent-teal resize-none"
                  />
                  <div className="flex gap-4">
                     <button onClick={() => setInputMode('voice')} className="btn-secondary flex-1 py-3">Use Voice</button>
                     <button onClick={handleNextStep} disabled={!textInput.trim()} className={`btn-primary flex-1 py-3 ${!textInput.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}>Submit</button>
                  </div>
               </div>
             )}
          </motion.div>
        );
      case 3:
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <ProcessingScreen 
               input={textInput} 
               language={language!} 
               onComplete={(data) => { setIntake(data); handleNextStep(); }} 
            />
          </motion.div>
        );
      case 4:
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            {intake && (
              <ConfirmationCard 
                 intake={intake} 
                 onConfirm={handleNextStep} 
                 onBack={() => setStep(2)} 
                 onEdit={handleEditIntake}
              />
            )}
          </motion.div>
        );
      case 5:
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 max-w-2xl mx-auto">
             <div className="glass-card p-8 rounded-2xl text-center space-y-6">
                <div className="w-20 h-20 bg-accent-mint/20 text-accent-mint rounded-full flex items-center justify-center mx-auto mb-4 border border-accent-mint/30">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h2 className="text-2xl font-heading text-white">Your information has been sent to the doctor.</h2>
                <p className="text-gray-400">The healthcare professional will review your symptoms shortly.</p>
                
                {intake && <UrgencyCard urgency={intake.urgency} />}
                
                <div className="pt-6 mt-6 border-t border-navy-700/50 flex flex-col items-center gap-4">
                  <p className="text-sm text-amber-500/80 bg-amber-500/10 px-4 py-2 rounded-full">Session will expire automatically</p>
                  <PrivacyIndicator />
                  <Link to="/" className="btn-secondary w-full md:w-auto md:px-8 mt-4 inline-block">Return to Home</Link>
                </div>
             </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-navy-900 flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 md:py-12 flex flex-col">
        {/* Progress bar */}
        <div className="flex justify-center mb-12">
           <div className="flex items-center gap-2">
             {[1, 2, 3, 4, 5].map((i) => (
                 <div key={i} className="flex items-center">
                   <div className={`w-3 h-3 rounded-full transition-all duration-300 ${step >= i ? 'bg-sky-400 shadow-[0_0_10px_rgba(14,165,233,0.5)]' : 'bg-white/10'}`} />
                   {i < 5 && <div className={`w-8 h-0.5 transition-all duration-300 ${step > i ? 'bg-sky-400' : 'bg-white/10'}`} />}
                 </div>
              ))}
           </div>
        </div>

        <div className="flex-1 flex flex-col">
           <AnimatePresence mode="wait">
             {renderStep()}
           </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
