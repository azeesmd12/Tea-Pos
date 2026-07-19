import { toast } from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { clearCart, selectCartItems } from '../../cart/cartSlice'
import { createBill } from '../billUtils'
import { createSale, selectBills, selectSaleLoading } from '../billsSlice'
import type { PaymentMethod } from '../../../types'
import { getErrorMessage } from '../../../utils/error'

export function usePayment(onSuccess: () => void) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const items = useAppSelector(selectCartItems)
  const bills = useAppSelector(selectBills)
  const isProcessing = useAppSelector(selectSaleLoading)

  const completePayment = async (paymentMethod: PaymentMethod) => {
    if (items.length === 0 || paymentMethod === 'card' || isProcessing) return

    try {
      const bill = createBill({ items, paymentMethod, billCount: bills.length })
      await dispatch(createSale(bill)).unwrap()
      dispatch(clearCart())
      toast.success('Payment Successful')
      toast.success('Bill Saved')
      onSuccess()
      navigate('/')
    } catch (error) {
      toast.error(getErrorMessage(error, 'Unable to complete payment.'))
    }
  }

  return { completePayment, isProcessing }
}
