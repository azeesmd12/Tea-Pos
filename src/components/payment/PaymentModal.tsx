import { Banknote, CheckCircle2, CreditCard, QrCode } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { useAppSelector } from '../../app/hooks'
import { Dialog } from '../common'
import { selectGrandTotal } from '../../features/cart/cartSlice'
import { usePayment } from '../../features/bills/hooks/usePayment'
import type { PaymentMethod } from '../../types'
import { formatCurrency } from '../../utils/currency'

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
}

interface PaymentOption {
  value: PaymentMethod
  label: string
  icon: LucideIcon
}

const paymentOptions: PaymentOption[] = [
  { value: 'cash', label: 'Cash', icon: Banknote },
  { value: 'upi', label: 'UPI', icon: QrCode },
  { value: 'card', label: 'Card', icon: CreditCard },
]

export function PaymentModal({ isOpen, onClose }: PaymentModalProps) {
  const grandTotal = useAppSelector(selectGrandTotal)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash')
  const { completePayment, isProcessing } = usePayment(onClose)
  const isCardPayment = paymentMethod === 'card'
  const isDisabled = grandTotal === 0 || isCardPayment || isProcessing

  return (
    <Dialog isOpen={isOpen} title="Payment" onClose={onClose}>
      <div className="p-5">
        <div className="rounded-xl bg-brand-50 p-4 text-center">
          <p className="text-sm font-medium text-brand-700">Grand total</p>
          <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">{formatCurrency(grandTotal)}</p>
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-semibold text-slate-800">Select payment method</legend>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {paymentOptions.map(({ value, label, icon: Icon }) => {
              const isSelected = paymentMethod === value
              return (
                <button key={value} type="button" className={`flex flex-col items-center gap-2 rounded-xl border px-3 py-3 text-sm font-medium transition ${isSelected ? 'border-brand-600 bg-brand-50 text-brand-700 ring-2 ring-brand-100' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`} onClick={() => setPaymentMethod(value)} aria-pressed={isSelected}>
                  <Icon size={20} aria-hidden="true" />
                  {label}
                </button>
              )
            })}
          </div>
        </fieldset>

        <div className="mt-5 min-h-32 rounded-xl border border-slate-200 bg-slate-50 p-4">
          {paymentMethod === 'cash' && (
            <div className="flex h-full items-center gap-3 text-slate-600"><CheckCircle2 className="shrink-0 text-emerald-600" size={24} aria-hidden="true" /><p className="text-sm font-medium">Receive cash from customer.</p></div>
          )}
          {paymentMethod === 'upi' && (
            <div className="flex items-center gap-4">
              <img className="size-24 rounded-lg border border-slate-200 bg-white p-1" src="https://placehold.co/192x192/png?text=TeaPOS+UPI" alt="TeaPOS UPI payment QR code placeholder" />
              <div><p className="font-semibold text-slate-800">Scan and Pay</p><p className="mt-1 text-sm text-slate-500">teapos@upi</p></div>
            </div>
          )}
          {paymentMethod === 'card' && (
            <div className="flex h-full items-center gap-3 text-slate-500"><CreditCard className="shrink-0" size={24} aria-hidden="true" /><p className="text-sm font-medium">Card payment coming soon.</p></div>
          )}
        </div>

        <div className="mt-6 flex gap-3">
          <button className="h-11 flex-1 rounded-xl border border-slate-200 px-4 font-semibold text-slate-700 transition hover:bg-slate-50" onClick={onClose} disabled={isProcessing}>Cancel</button>
          <button className="h-11 flex-1 rounded-xl bg-brand-600 px-4 font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400" onClick={() => completePayment(paymentMethod)} disabled={isDisabled}>{isProcessing ? 'Processing...' : 'Complete Payment'}</button>
        </div>
      </div>
    </Dialog>
  )
}
