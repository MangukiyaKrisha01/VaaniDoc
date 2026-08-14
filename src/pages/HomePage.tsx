import { Link } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/home/Hero'
import TrustBar from '@/components/home/TrustBar'
import WorkflowSection from '@/components/home/WorkflowSection'
import DashboardPreview from '@/components/home/DashboardPreview'
import BentoFeatures from '@/components/home/BentoFeatures'
import LanguageShowcase from '@/components/home/LanguageShowcase'
import PrivacySection from '@/components/home/PrivacySection'
import LowBandwidthSection from '@/components/home/LowBandwidthSection'
import AccessibilitySection from '@/components/home/AccessibilitySection'
import FinalCTA from '@/components/home/FinalCTA'
import { ArrowRight } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-navy-900" style={{ background: '#060d1a' }}>
      <Navbar />

      {/* Demo Mode Banner */}
      <div className="fixed bottom-4 right-4 z-40">
        <Link
          to="/demo"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg transition-all duration-200 hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, rgba(245,158,11,0.9), rgba(251,191,36,0.9))',
            color: '#1a1000',
            backdropFilter: 'blur(8px)',
          }}
          aria-label="Open demo mode"
        >
          <span className="w-2 h-2 rounded-full bg-white/80 animate-pulse" />
          Try Demo
          <ArrowRight size={14} />
        </Link>
      </div>

      <main>
        <Hero />
        <TrustBar />
        <WorkflowSection />
        <DashboardPreview />
        <BentoFeatures />
        <LanguageShowcase />
        <PrivacySection />
        <LowBandwidthSection />
        <AccessibilitySection />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  )
}
