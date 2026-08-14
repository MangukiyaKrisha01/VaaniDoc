// Core TypeScript types for VaaniDoc

export type Language =
  | 'gujarati' | 'hindi' | 'marathi' | 'bengali'
  | 'tamil' | 'telugu' | 'kannada' | 'malayalam'
  | 'punjabi' | 'odia' | 'assamese' | 'english'

export interface LanguageOption {
  code: Language
  name: string        // English name
  nativeName: string  // Name in native script
  flag?: string
}

export type UrgencyLevel = 'low' | 'moderate' | 'high'

export type NetworkStatus = 'online' | 'slow' | 'offline'

export type VoiceState = 'idle' | 'listening' | 'processing' | 'transcribing' | 'completed' | 'error' | 'offline'

export type IntakeStatus = 'pending' | 'processing' | 'ready' | 'reviewed'

export interface Symptom {
  name: string
  confidence?: number   // 0-1, only if backend provides it
  sourceText?: string   // original patient phrase
  sourceTranslation?: string
}

export interface ClinicalIntake {
  id: string
  sessionId: string
  language: Language
  originalText: string          // in patient's language
  translatedText?: string       // English translation
  chiefComplaint: string
  duration?: string
  severity?: string
  symptoms: Symptom[]
  possibleCategories: string[]  // NOT diagnoses
  urgency: UrgencyLevel
  missingInfo: string[]
  suggestedQuestions: string[]
  aiSummary: string             // English structured summary
  confidence?: {
    symptomExtraction?: number
    languageDetection?: number
    urgencyClassification?: number
  }
  status: IntakeStatus
  createdAt: string
  disclaimer: string
}

export interface PatientSession {
  sessionId: string
  language: Language
  inputMode: 'voice' | 'text'
  rawInput: string
  intake?: ClinicalIntake
  createdAt: string
  expiresAt: string   // session expiry
}

export interface DoctorFeedback {
  intakeId: string
  symptomFeedback: Record<string, 'correct' | 'incorrect' | 'edited'>
  urgencyFeedback?: 'correct' | 'incorrect'
  editedValues?: Partial<ClinicalIntake>
  submittedAt: string
}

export interface EvaluationCase {
  id: string
  language: Language
  patientStatement: string
  expectedSymptoms: string[]
  extractedSymptoms: string[]
  expectedUrgency: UrgencyLevel
  extractedUrgency: UrgencyLevel
  passed: boolean
  notes?: string
}

export interface DashboardStats {
  patientsToday: number
  activeIntakes: number
  highUrgency: number
  avgIntakeTimeSeconds: number
  languagesUsed: Language[]
}

export type DemoCase = {
  id: string
  label: string
  language: Language
  patientStatement: string
  intake: ClinicalIntake
}
