import { AlertTriangle } from 'lucide-react'
import { Dialog } from './Dialog'

interface ConfirmDialogProps {
  isOpen: boolean
  title: string
  message: string
  confirmLabel: string
  onClose: () => void
  onConfirm: () => void
}

export function ConfirmDialog({ isOpen, title, message, confirmLabel, onClose, onConfirm }: ConfirmDialogProps) {
  return (
    <Dialog isOpen={isOpen} title={title} onClose={onClose}>
      <div className="p-5">
        <div className="flex gap-3 rounded-xl bg-rose-50 p-4 text-sm text-rose-800"><AlertTriangle className="shrink-0" size={20} aria-hidden="true" />{message}</div>
        <div className="mt-6 flex justify-end gap-3">
          <button className="h-10 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50" onClick={onClose}>Cancel</button>
          <button className="h-10 rounded-xl bg-rose-600 px-4 text-sm font-semibold text-white transition hover:bg-rose-700" onClick={onConfirm}>{confirmLabel}</button>
        </div>
      </div>
    </Dialog>
  )
}
