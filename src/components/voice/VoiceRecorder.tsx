import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mic, Square, AlertCircle, WifiOff } from 'lucide-react'
import type { Language } from '@/types'
import { LANGUAGES } from '@/data/demo-data'

type RecorderState = 'idle' | 'listening' | 'processing' | 'transcribing' | 'completed' | 'error' | 'offline'

interface VoiceRecorderProps {
  language: Language
  onTranscript: (text: string) => void
  onError: (error: string) => void
  onSwitchToText: () => void
}

// Language code mapping to BCP 47 for Web Speech API
const LANG_BCP47: Record<Language, string> = {
  gujarati: 'gu-IN', hindi: 'hi-IN', marathi: 'mr-IN', bengali: 'bn-IN',
  tamil: 'ta-IN', telugu: 'te-IN', kannada: 'kn-IN', malayalam: 'ml-IN',
  punjabi: 'pa-IN', odia: 'or-IN', assamese: 'as-IN', english: 'en-IN',
}

export default function VoiceRecorder({ language, onTranscript, onError, onSwitchToText }: VoiceRecorderProps) {
  const [state, setState] = useState<RecorderState>(navigator.onLine ? 'idle' : 'offline')
  const [timer, setTimer] = useState(0)
  const [transcript, setTranscript] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const timerRef = { current: null as ReturnType<typeof setInterval> | null }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = { current: null as any }

  const langOption = LANGUAGES.find(l => l.code === language)
  const nativeName = langOption?.nativeName ?? language

  const startRecording = () => {
    const SpeechRecognition = (window as unknown as Record<string, unknown>).SpeechRecognition
      || (window as unknown as Record<string, unknown>).webkitSpeechRecognition
    if (!SpeechRecognition) {
      setState('error')
      setErrorMessage('Speech recognition is not supported in this browser.')
      return
    }
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const recognition = new (SpeechRecognition as any)()
      recognitionRef.current = recognition
      recognition.continuous = true
      recognition.interimResults = true
      recognition.lang = LANG_BCP47[language] ?? 'hi-IN'

      recognition.onstart = () => {
        setState('listening')
        setTimer(0)
        timerRef.current = setInterval(() => setTimer(t => t + 1), 1000)
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onresult = (event: any) => {
        let final = ''
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) final += event.results[i][0].transcript
        }
        if (final) setTranscript(prev => prev + final + ' ')
        setState('transcribing')
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onerror = (event: any) => {
        setState('error')
        setErrorMessage(event.error === 'not-allowed' ? 'Microphone access unavailable. Please allow microphone permission.' : 'An error occurred during recording.')
        if (timerRef.current) clearInterval(timerRef.current)
        onError(event.error)
      }
      recognition.onend = () => {
        if (timerRef.current) clearInterval(timerRef.current)
        setState('processing')
        setTimeout(() => {
          setState('completed')
          onTranscript(transcript)
        }, 1200)
      }
      recognition.start()
    } catch {
      setState('error')
      setErrorMessage('Could not start recording.')
    }
  }

  const stopRecording = () => {
    if (recognitionRef.current) recognitionRef.current.stop()
    if (timerRef.current) clearInterval(timerRef.current)
  }

  const cancelRecording = () => {
    if (recognitionRef.current) recognitionRef.current.abort()
    if (timerRef.current) clearInterval(timerRef.current)
    setState('idle')
    setTranscript('')
    setTimer(0)
  }

  const fmt = (s: number) =>
    `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`

  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-6 glass-card rounded-2xl w-full max-w-md mx-auto">
      {/* Offline */}
      {state === 'offline' && (
        <div className="text-center space-y-4">
          <WifiOff size={48} className="text-red-400 mx-auto" />
          <h3 className="text-xl font-heading text-white">You are offline</h3>
          <p className="text-slate-400">Your intake will be queued when you reconnect.</p>
          <button onClick={onSwitchToText} className="btn-secondary w-full">Type Instead</button>
        </div>
      )}

      {/* Error */}
      {state === 'error' && (
        <div className="text-center space-y-4 w-full">
          <AlertCircle size={48} className="text-red-400 mx-auto" />
          <h3 className="text-lg font-heading text-white">{errorMessage}</h3>
          <div className="flex gap-3 w-full">
            <button onClick={() => setState('idle')} className="btn-primary flex-1">Try Again</button>
            <button onClick={onSwitchToText} className="btn-secondary flex-1">Type Instead</button>
          </div>
        </div>
      )}

      {/* Idle */}
      {state === 'idle' && (
        <div className="text-center space-y-5">
          <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-sky-500/10 ripple-effect" />
            <div className="absolute inset-0 rounded-full bg-sky-500/08 ripple-effect-2" />
            <motion.button
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={startRecording}
              className="w-28 h-28 rounded-full flex items-center justify-center relative z-10"
              style={{ background: 'linear-gradient(135deg, #0ea5e9, #10b981)' }}
              aria-label="Tap to speak"
            >
              <Mic size={36} className="text-white" />
            </motion.button>
          </div>
          <div>
            <h3 className="text-2xl font-heading font-bold text-white">Tap to Speak</h3>
            <p className="text-slate-400 mt-1 text-sm">Listening in <span className="text-sky-400">{nativeName}</span></p>
          </div>
          <button onClick={onSwitchToText} className="text-sm text-mint-500 hover:text-mint-400 underline underline-offset-4 transition-colors">
            Type Instead
          </button>
        </div>
      )}

      {/* Listening / Transcribing */}
      {(state === 'listening' || state === 'transcribing') && (
        <div className="text-center w-full space-y-4">
          <div className="flex justify-center items-end gap-1 h-14">
            {[4, 7, 5, 9, 6, 8, 4, 7, 5].map((h, i) => (
              <div key={i} className="waveform-bar" style={{ height: `${h * 5}px`, animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
          <div className="text-2xl font-mono text-white">{fmt(timer)}</div>
          <p className="text-sky-400 animate-pulse text-sm">Listening in {nativeName}...</p>
          {transcript && (
            <div className="glass-card-light p-3 rounded-xl text-left max-h-24 overflow-y-auto">
              <p className="text-slate-200 text-sm">{transcript}</p>
            </div>
          )}
          <div className="flex gap-3 w-full">
            <button onClick={cancelRecording} className="btn-secondary flex-1 text-red-400 border-red-500/20">Cancel</button>
            <button onClick={stopRecording} className="btn-primary flex-1 flex items-center justify-center gap-2">
              <Square size={16} className="fill-white" /> Stop
            </button>
          </div>
        </div>
      )}

      {/* Processing */}
      {state === 'processing' && (
        <div className="text-center space-y-4">
          <div className="w-14 h-14 border-4 border-sky-500/30 border-t-sky-400 rounded-full animate-spin mx-auto" />
          <h3 className="text-lg font-heading text-white">Understanding your words...</h3>
        </div>
      )}

      {/* Completed */}
      {state === 'completed' && (
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-full mx-auto flex items-center justify-center"
            style={{ background: 'rgba(16,185,129,0.12)' }}>
            <svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="13" stroke="#10b981" strokeWidth="1.5" /><path d="M9 14.5l4 4 7-7" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <h3 className="text-lg font-heading text-white">Recording complete</h3>
        </div>
      )}
    </div>
  )
}
