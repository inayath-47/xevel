import React from 'react'
import { CheckCircle2, Info, X } from 'lucide-react'
import { useXevelStore } from '../store/useXevelStore'

export const ToastContainer: React.FC = () => {
  const toasts = useXevelStore((s) => s.toasts)
  const removeToast = useXevelStore((s) => s.removeToast)

  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-50 flex flex-col gap-2 max-w-xs w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center justify-between gap-2.5 rounded-xl border border-[#0070F3]/40 bg-[#0B1221]/95 px-4 py-3 text-xs font-medium text-white shadow-[0_8px_30px_rgba(0,112,243,0.3)] backdrop-blur-md"
        >
          <div className="flex items-center gap-2.5">
            {toast.type === 'info' ? (
              <Info className="h-4 w-4 shrink-0 text-[#3898FF]" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0070F3]" />
            )}
            <span>{toast.text}</span>
          </div>
          <button
            type="button"
            onClick={() => removeToast(toast.id)}
            className="text-slate-400 hover:text-white"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  )
}
