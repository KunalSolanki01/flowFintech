import { useState, useCallback, useEffect } from 'react'
import { CheckCircle, AlertTriangle, XCircle, Info, X } from 'lucide-react'
import { cn } from '@/lib/utils'

type ToastType = 'success' | 'warning' | 'error' | 'info'

interface Toast {
  id: string
  type: ToastType
  title: string
  message?: string
}

const icons = {
  success: <CheckCircle size={18} className="text-[#22C55E]" />,
  warning: <AlertTriangle size={18} className="text-[#F97316]" />,
  error: <XCircle size={18} className="text-[#DC2626]" />,
  info: <Info size={18} className="text-[#10B981]" />,
}

const borders = {
  success: 'border-[#22C55E]/30',
  warning: 'border-[#F97316]/30',
  error: 'border-[#DC2626]/30',
  info: 'border-[#10B981]/30',
}

let toastFn: ((toast: Omit<Toast, 'id'>) => void) | null = null

export function toast(t: Omit<Toast, 'id'>) {
  toastFn?.(t)
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([])

  const add = useCallback((t: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).slice(2)
    setToasts((prev) => [...prev, { ...t, id }])
    setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== id)), 4000)
  }, [])

  useEffect(() => {
    toastFn = add
    return () => { toastFn = null }
  }, [add])

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            'bg-[#1A1F2E]/85 backdrop-blur-xl rounded-[20px] flex items-start gap-3 px-4 py-3 min-w-[300px] pointer-events-auto border',
            borders[t.type]
          )}
        >
          {icons[t.type]}
          <div className="flex-1">
            <p className="text-sm font-semibold text-[#F9FAFB]">{t.title}</p>
            {t.message && <p className="text-xs text-[#A1A1AA] mt-0.5">{t.message}</p>}
          </div>
          <button
            onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
            className="text-[#A1A1AA] hover:text-[#F9FAFB] transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}
