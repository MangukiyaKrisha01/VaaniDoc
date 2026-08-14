import { useState } from 'react'
import { Link } from 'react-router-dom'
import DoctorSidebar from '@/components/doctor/DoctorSidebar'
import PatientQueue from '@/components/doctor/PatientQueue'
import IntakeView from '@/components/doctor/IntakeView'
import SideBySideView from '@/components/doctor/SideBySideView'
import SuggestedQuestions from '@/components/doctor/SuggestedQuestions'
import ExplainableAI from '@/components/doctor/ExplainableAI'
import { MOCK_QUEUE, DEMO_CASES } from '@/data/demo-data'
import { Users, Activity, AlertCircle, Clock, ArrowRight, BarChart2 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function DoctorDashboard() {
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedPatientId, setSelectedPatientId] = useState<string | undefined>(undefined);
  const [selectedQuestions, setSelectedQuestions] = useState<string[]>([]);

  // Navigation handlers
  const handleNavigate = (page: string) => {
    setActivePage(page);
    if (page !== 'queue' && page !== 'dashboard') {
      setSelectedPatientId(undefined);
    }
  };

  const handleSelectPatient = (id: string) => {
    setSelectedPatientId(id);
    setSelectedQuestions([]);
    // Optionally auto-scroll to intake view on mobile
  };

  const handleFeedback = (feedback: any) => {
    console.log('Doctor feedback:', feedback);
  };

  const toggleQuestion = (q: string) => {
    setSelectedQuestions(prev => 
      prev.includes(q) ? prev.filter(item => item !== q) : [...prev, q]
    );
  };

  // Find selected patient intake (using DEMO_CASES for now)
  const selectedIntake = selectedPatientId ? DEMO_CASES[0]?.intake : undefined;

  const renderDashboardStats = () => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {[
        { label: 'Patients Today', value: '12', icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
        { label: 'Active Intakes', value: '3', icon: Activity, color: 'text-accent-teal', bg: 'bg-accent-teal/10' },
        { label: 'High Urgency', value: '2', icon: AlertCircle, color: 'text-red-400', bg: 'bg-red-400/10' },
        { label: 'Avg Time', value: '47s', icon: Clock, color: 'text-accent-mint', bg: 'bg-accent-mint/10' },
      ].map((stat, idx) => (
        <div key={idx} className="glass-card p-4 rounded-xl border border-navy-700 flex items-center gap-4">
          <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
            <stat.icon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-gray-400 text-xs font-semibold uppercase">{stat.label}</p>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
      case 'queue':
        return (
          <div className="space-y-8 animate-in fade-in duration-300">
            {activePage === 'dashboard' && renderDashboardStats()}
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 max-h-[80vh] overflow-y-auto pr-2 custom-scrollbar">
                <PatientQueue 
                  queue={MOCK_QUEUE} 
                  onSelectPatient={handleSelectPatient} 
                  selectedId={selectedPatientId} 
                />
              </div>
              
              <div className="lg:col-span-8">
                {selectedPatientId && selectedIntake ? (
                  <div className="space-y-8 pb-10">
                    <IntakeView intake={selectedIntake} onFeedback={handleFeedback} />
                    <div className="h-px w-full bg-navy-700 my-8" />
                    <SideBySideView intake={selectedIntake} />
                    <div className="h-px w-full bg-navy-700 my-8" />
                    <ExplainableAI symptoms={selectedIntake.symptoms} />
                    <div className="h-px w-full bg-navy-700 my-8" />
                    <SuggestedQuestions 
                      questions={selectedIntake.suggestedQuestions || []} 
                      onSelect={toggleQuestion}
                      selectedQuestions={selectedQuestions}
                    />
                  </div>
                ) : (
                  <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-gray-500 glass-card rounded-xl border border-navy-700 border-dashed">
                    <Users className="w-12 h-12 mb-4 text-navy-600" />
                    <p className="text-lg">Select a patient from the queue to view details</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      case 'live':
        return (
          <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }} 
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-16 h-16 bg-accent-teal/20 rounded-full flex items-center justify-center border border-accent-teal/30"
            >
              <Activity className="w-8 h-8 text-accent-teal" />
            </motion.div>
            <p className="text-xl text-gray-300 font-heading">Awaiting new patient intake...</p>
            <p className="text-sm text-gray-500">Live feed is active and monitoring.</p>
          </div>
        );
      case 'evaluation':
        return (
          <div className="glass-card p-8 rounded-xl border border-navy-700 text-center max-w-md mx-auto mt-20">
            <BarChart2 className="w-12 h-12 text-accent-teal mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Evaluation Metrics</h2>
            <p className="text-gray-400 mb-6">View comprehensive system accuracy and performance metrics.</p>
            <a href="/evaluation" className="btn-primary inline-flex items-center gap-2">
              See full evaluation <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        );
      case 'settings':
        return (
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-2xl font-heading font-bold text-white mb-6">Doctor Settings</h2>
            
            <div className="glass-card p-6 rounded-xl border border-navy-700 space-y-4">
              <h3 className="text-lg font-semibold text-white border-b border-navy-700 pb-2">Accessibility</h3>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-200">Large Text</p>
                  <p className="text-sm text-gray-500">Increase font size across the dashboard</p>
                </div>
                <div className="w-12 h-6 bg-navy-600 rounded-full relative cursor-pointer"><div className="absolute left-1 top-1 w-4 h-4 bg-gray-400 rounded-full"></div></div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-200">High Contrast</p>
                  <p className="text-sm text-gray-500">Improve visibility of interface elements</p>
                </div>
                <div className="w-12 h-6 bg-navy-600 rounded-full relative cursor-pointer"><div className="absolute left-1 top-1 w-4 h-4 bg-gray-400 rounded-full"></div></div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-200">Reduced Motion</p>
                  <p className="text-sm text-gray-500">Disable UI animations and transitions</p>
                </div>
                <div className="w-12 h-6 bg-navy-600 rounded-full relative cursor-pointer"><div className="absolute left-1 top-1 w-4 h-4 bg-gray-400 rounded-full"></div></div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl border border-navy-700 space-y-4">
              <h3 className="text-lg font-semibold text-white border-b border-navy-700 pb-2">Preferences</h3>
              <div className="space-y-2">
                <label className="text-sm text-gray-400">Default Summary Language</label>
                <select className="w-full bg-navy-900 border border-navy-700 text-white rounded-lg p-2.5 outline-none focus:border-accent-teal">
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Gujarati</option>
                </select>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="text-center text-gray-400 py-20">
            Page content for {activePage} goes here.
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-navy-900 font-sans">
      <DoctorSidebar activePage={activePage} onNavigate={handleNavigate} />
      
      <main className="flex-1 flex flex-col min-h-screen">
        {/* Top Navbar */}
        <header className="h-16 border-b border-navy-800 bg-navy-900/50 backdrop-blur-sm sticky top-0 z-30 flex items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-2 md:pl-0 pl-12 text-sm text-gray-400">
            <span>Dashboard</span>
            <span className="text-navy-600">/</span>
            <span className="text-white capitalize">{activePage.replace('-', ' ')}</span>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 text-xs font-semibold bg-navy-800 border border-navy-700 text-gray-300 rounded-full">
              Demo Mode
            </span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
