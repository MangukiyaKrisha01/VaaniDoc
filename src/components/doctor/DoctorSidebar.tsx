import { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Activity, 
  History, 
  BarChart2, 
  Settings, 
  Menu,
  X,
  Stethoscope
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface DoctorSidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'queue', label: 'Patient Queue', icon: Users },
  { id: 'live', label: 'Live Intake', icon: Activity },
  { id: 'history', label: 'History', icon: History },
  { id: 'evaluation', label: 'Evaluation', icon: BarChart2 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function DoctorSidebar({ activePage, onNavigate }: DoctorSidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const navContent = (
    <div className="flex flex-col h-full bg-navy-900 border-r border-navy-800 text-white w-64 md:w-auto lg:w-64">
      <div className="flex items-center justify-between p-4 border-b border-navy-800">
        <div className="flex items-center space-x-2">
          <Stethoscope className="w-6 h-6 text-accent-teal" />
          <span className="font-heading font-bold text-xl tracking-wide">
            Vaani<span className="gradient-text">Doc</span>2
          </span>
        </div>
        <button className="md:hidden text-gray-400 hover:text-white" onClick={toggleSidebar}>
          <X className="w-6 h-6" />
        </button>
      </div>

      <nav className="flex-1 py-4 overflow-y-auto space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setIsOpen(false);
              }}
              className={`w-full flex items-center space-x-3 px-6 py-3 transition-colors duration-200 relative ${
                isActive 
                  ? 'bg-navy-800 text-white' 
                  : 'text-gray-400 hover:bg-navy-800/50 hover:text-gray-200'
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent-teal to-accent-mint" />
              )}
              <Icon className={`w-5 h-5 ${isActive ? 'text-accent-teal' : ''}`} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-navy-800">
        <div className="flex items-center justify-center space-x-2 bg-navy-800/50 py-2 rounded-lg border border-navy-700/50">
          <div className="w-2 h-2 rounded-full bg-accent-mint animate-pulse" />
          <span className="text-xs font-semibold text-gray-300 uppercase tracking-wider">Doctor Mode</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button 
        onClick={toggleSidebar}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-navy-800 rounded-md text-white border border-navy-700 glass-card"
      >
        <Menu className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40 md:hidden"
            onClick={toggleSidebar}
          />
        )}
      </AnimatePresence>

      <div className="hidden md:flex h-screen sticky top-0">
        {navContent}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
            className="fixed inset-y-0 left-0 z-50 md:hidden shadow-2xl"
          >
            {navContent}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
