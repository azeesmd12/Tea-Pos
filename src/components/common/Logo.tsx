import { CupSoda } from 'lucide-react'

interface LogoProps {
  compact?: boolean
}

export function Logo({ compact = false }: LogoProps) {
  return (
    <div className="flex items-center gap-3" aria-label="TeaPOS">
      <span className="flex size-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
        <CupSoda size={20} aria-hidden="true" />
      </span>
      {!compact && <span className="text-xl font-bold tracking-tight text-slate-900">TeaPOS</span>}
    </div>
  )
}
