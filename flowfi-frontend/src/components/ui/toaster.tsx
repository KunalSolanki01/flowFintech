import { create } from 'zustand'
import { cn } from '@/lib/utils'
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'

type ToastType = 'success' | 'error' | 'info'

interface ToastItem {
  id: string
  message: string
  type: ToastType
}

interface ToastStore {
  toasts: ToastItem[]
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
  success: 'border-[#22C55E]/30 text-[#22C55E]',
  error: 'border-[#DC2626]/30 text-[#DC2626]',
  info: 'border-[#10B981]/30 text-[#10B981]',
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
            className={cn(
              'bg-[#1A1F2E]/85 backdrop-blur-xl rounded-xl p-4 flex items-start gap-3 border',
              colors[t.type]
            )}
          >
            <Icon size={18} className="mt-0.5 shrink-0" />
            <p className="text-sm text-[#F9FAFB] flex-1">{t.message}</p>
            <button onClick={() => remove(t.id)} className="text-[#A1A1AA] hover:text-[#F9FAFB]">
              <X size={14} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
