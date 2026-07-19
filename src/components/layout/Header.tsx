import { Menu, Search } from 'lucide-react'
import { formatCurrentDate } from '../../utils/date'

interface HeaderProps {
  onMenuClick: () => void
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="flex min-h-20 items-center gap-4 border-b border-slate-200 bg-white px-4 sm:px-6">
      <button className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" onClick={onMenuClick} aria-label="Open navigation">
        <Menu size={22} aria-hidden="true" />
      </button>
      <p className="hidden text-sm font-medium text-slate-500 md:block">{formatCurrentDate()}</p>
      <div className="relative ml-auto w-full max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} aria-hidden="true" />
        <input className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition focus:border-brand-600 focus:bg-white focus:ring-4 focus:ring-brand-100" placeholder="Search products, bills..." aria-label="Search" />
      </div>
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700" aria-label="User account">AD</div>
    </header>
  )
}
