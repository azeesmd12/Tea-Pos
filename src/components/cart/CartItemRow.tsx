import { Minus, Plus, Trash2 } from 'lucide-react'
import type { CartItem } from '../../types'
import { formatCurrency } from '../../utils/currency'

interface CartItemRowProps {
  item: CartItem
  onDecrease: (id: string) => void
  onIncrease: (id: string) => void
  onRemove: (id: string) => void
}

export function CartItemRow({ item, onDecrease, onIncrease, onRemove }: CartItemRowProps) {
  const { product, quantity } = item

  return (
    <li className="flex gap-3 py-4">
      <img className="size-14 shrink-0 rounded-xl object-cover" src={product.image} alt="" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="truncate text-sm font-semibold text-slate-800">{product.name}</p>
          <button className="rounded-md p-1 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600" onClick={() => onRemove(product.id)} aria-label={`Remove ${product.name}`}><Trash2 size={16} aria-hidden="true" /></button>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50">
            <button className="p-1.5 text-slate-600 transition hover:bg-slate-200" onClick={() => onDecrease(product.id)} aria-label={`Decrease ${product.name} quantity`}><Minus size={14} aria-hidden="true" /></button>
            <span className="w-7 text-center text-sm font-semibold text-slate-800 transition-all">{quantity}</span>
            <button className="p-1.5 text-slate-600 transition hover:bg-slate-200" onClick={() => onIncrease(product.id)} aria-label={`Increase ${product.name} quantity`}><Plus size={14} aria-hidden="true" /></button>
          </div>
          <p className="text-sm font-bold text-slate-800">{formatCurrency(product.price * quantity)}</p>
        </div>
      </div>
    </li>
  )
}
