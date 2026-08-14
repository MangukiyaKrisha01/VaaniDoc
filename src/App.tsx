import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from '@/contexts/AppContext'
import HomePage from '@/pages/HomePage'
import PatientIntakePage from '@/pages/PatientIntakePage'
import DoctorDashboard from '@/pages/DoctorDashboard'
import DemoPage from '@/pages/DemoPage'
import EvaluationPage from '@/pages/EvaluationPage'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/intake" element={<PatientIntakePage />} />
          <Route path="/doctor" element={<DoctorDashboard />} />
          <Route path="/demo" element={<DemoPage />} />
          <Route path="/evaluation" element={<EvaluationPage />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
