import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { Language, NetworkStatus } from '@/types'

interface AccessibilitySettings {
  largeText: boolean
  highContrast: boolean
  reducedMotion: boolean
  simpleMode: boolean
}

interface AppContextValue {
  language: Language
  setLanguage: (lang: Language) => void
  networkStatus: NetworkStatus
  accessibility: AccessibilitySettings
  setAccessibility: (s: Partial<AccessibilitySettings>) => void
  isDemoMode: boolean
  setDemoMode: (v: boolean) => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('gujarati')
  const [networkStatus, setNetworkStatus] = useState<NetworkStatus>('online')
  const [isDemoMode, setDemoMode] = useState(false)
  const [accessibility, setAccessibilityState] = useState<AccessibilitySettings>({
    largeText: false,
    highContrast: false,
    reducedMotion: false,
    simpleMode: false,
  })

  useEffect(() => {
    const update = () => setNetworkStatus(navigator.onLine ? 'online' : 'offline')
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    update()
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])

  // Apply accessibility classes to body
  useEffect(() => {
    document.body.classList.toggle('large-text', accessibility.largeText)
    document.body.classList.toggle('high-contrast', accessibility.highContrast)
    document.body.classList.toggle('simple-mode', accessibility.simpleMode)
  }, [accessibility])

  const setAccessibility = (s: Partial<AccessibilitySettings>) => {
    setAccessibilityState(prev => ({ ...prev, ...s }))
  }

  return (
    <AppContext.Provider value={{
      language, setLanguage,
      networkStatus,
      accessibility, setAccessibility,
      isDemoMode, setDemoMode,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
