import { useEffect } from 'react'
import { create } from 'zustand'
import { cn } from '@/lib/utils'
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'

type ToastType = 'success' | 'error' | 'info'

interface Toast {
  id: string
  message: string
  type: ToastType
}

interface ToastStore {
  toasts: Toast[]
  add: (message: string, type?: ToastType) => void
  remove: (id: string) => void
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  add: (message, type = 'info') => {
    const id = Math.random().toString(36).slice(2)
    set((s) => ({ toasts: [...s.toasts, { id, message, type }] }))
    setTimeout(() => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })), 4000)
  },
  remove: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}))

export const toast = {
  success: (msg: string) => useToastStore.getState().add(msg, 'success'),
  error: (msg: string) => useToastStore.getState().add(msg, 'error'),
  info: (msg: string) => useToastStore.getState().add(msg, 'info'),
}

const icons = { success: CheckCircle, error: AlertCircle, info: Info }
const colors = {
  success: 'border-success/30 text-success',
  error: 'border-error/30 text-error',
  info: 'border-primary/30 text-primary',
}

export function Toaster() {
  const { toasts, remove } = useToastStore()
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 w-80">
      {toasts.map((t) => {
        const Icon = icons[t.type]
        return (
          <div
            key={t.id}
            className={cn('glass-strong rounded-xl p-4 flex items-start gap-3 border', colors[t.type])}
          >
            <Icon size={18} className="mt-0.5 shrink-0" />
            <p className="text-sm text-text flex-1">{t.message}</p>
            <button onClick={() => remove(t.id)} className="text-muted hover:text-text">
              <X size={14} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
