'use client'

import { CheckCircle2 } from 'lucide-react'
import { createContext, useCallback, useContext, useRef, useState } from 'react'

type ShowToast = (message: string) => void

const ToastContext = createContext<ShowToast>(() => {})

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState('Berhasil')
  const [visible, setVisible] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const showToast = useCallback((nextMessage: string) => {
    setMessage(nextMessage)
    setVisible(true)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setVisible(false), 2600)
  }, [])

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div
        id="toast"
        className={`px-4 py-2.5 rounded-full bg-blue-deep text-paper border border-sky-line/50 shadow-xl text-xs font-semibold flex items-center gap-2 ${visible ? 'show' : ''}`}
        role="status"
        aria-live="polite"
      >
        <CheckCircle2 className="w-4 h-4 text-gold-soft shrink-0" aria-hidden="true" />
        <span>{message}</span>
      </div>
    </ToastContext.Provider>
  )
}
