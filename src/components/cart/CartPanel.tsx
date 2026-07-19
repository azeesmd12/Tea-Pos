import { ShoppingBag, Trash2, X } from 'lucide-react'
import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { PaymentModal } from '../payment'
import { clearCart, decreaseQuantity, increaseQuantity, removeItem, selectCartItems, selectGrandTotal } from '../../features/cart/cartSlice'
import { formatCurrency } from '../../utils/currency'
import { CartItemRow } from './CartItemRow'

interface CartPanelProps {
  isOpen: boolean
  onClose: () => void
}

export function CartPanel({ isOpen, onClose }: CartPanelProps) {
  const dispatch = useAppDispatch()
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
  const items = useAppSelector(selectCartItems)
  const grandTotal = useAppSelector(selectGrandTotal)
  const isEmpty = items.length === 0

  return (
    <aside className={`fixed inset-x-0 bottom-0 z-40 flex h-[72vh] translate-y-full flex-col rounded-t-2xl border border-slate-200 bg-white p-5 shadow-2xl transition-transform duration-200 lg:inset-y-0 lg:right-0 lg:left-auto lg:h-auto lg:w-80 lg:translate-y-0 lg:rounded-none lg:border-y-0 ${isOpen ? 'translate-y-0' : ''}`}>
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <ShoppingBag className="text-brand-600" size={20} aria-hidden="true" />
          <h2 className="font-semibold text-slate-900">Current order</h2>
        </div>
        <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden" onClick={onClose} aria-label="Close cart">
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      {isEmpty ? (
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-slate-100 text-slate-400"><ShoppingBag size={24} aria-hidden="true" /></div>
          <p className="mt-4 font-medium text-slate-700">No products added</p>
          <p className="mt-1 text-sm text-slate-400">Add products to begin a sale.</p>
        </div>
      ) : (
        <>
          <ul className="min-h-0 flex-1 divide-y divide-slate-100 overflow-y-auto">
            {items.map((item) => <CartItemRow key={item.product.id} item={item} onDecrease={(id) => dispatch(decreaseQuantity(id))} onIncrease={(id) => dispatch(increaseQuantity(id))} onRemove={(id) => dispatch(removeItem(id))} />)}
          </ul>
        </>
      )}
      <div className="border-t border-slate-200 pt-4">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-slate-500"><span>Subtotal</span><span>{formatCurrency(grandTotal)}</span></div>
          <div className="flex justify-between text-slate-500"><span>Tax</span><span>{formatCurrency(0)}</span></div>
          <div className="flex justify-between pt-2 text-base font-bold text-slate-900"><span>Grand total</span><span>{formatCurrency(grandTotal)}</span></div>
        </div>
        <div className="mt-4 flex gap-2">
          {!isEmpty && <button className="rounded-xl p-3 text-slate-500 transition hover:bg-slate-100 hover:text-rose-600" onClick={() => dispatch(clearCart())} aria-label="Clear cart"><Trash2 size={18} aria-hidden="true" /></button>}
          <button className="h-12 flex-1 rounded-xl bg-brand-600 px-4 font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400" onClick={() => setIsPaymentModalOpen(true)} disabled={isEmpty}>Pay {formatCurrency(grandTotal)}</button>
        </div>
      </div>
      <PaymentModal isOpen={isPaymentModalOpen} onClose={() => setIsPaymentModalOpen(false)} />
    </aside>
  )
}
