import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import { BillService } from '../../services/BillService'
import type { Bill } from '../../types'
import { getErrorMessage } from '../../utils/error'

interface BillsState {
  items: Bill[]
  createStatus: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: BillsState = {
  items: [],
  createStatus: 'idle',
  error: null,
}

export const createSale = createAsyncThunk<Bill, Bill, { rejectValue: string }>(
  'bills/createSale',
  async (bill, { rejectWithValue }) => {
    try { return await BillService.createSale(bill) } catch (error) { return rejectWithValue(getErrorMessage(error, 'Unable to save sale.')) }
  },
)

const billsSlice = createSlice({
  name: 'bills',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createSale.pending, (state) => { state.createStatus = 'loading'; state.error = null })
      .addCase(createSale.fulfilled, (state, action) => { state.createStatus = 'succeeded'; state.items.push(action.payload) })
      .addCase(createSale.rejected, (state, action) => { state.createStatus = 'failed'; state.error = action.payload ?? 'Unable to save sale.' })
  },
})

export const selectBills = (state: RootState) => state.bills.items
export const selectSaleLoading = (state: RootState) => state.bills.createStatus === 'loading'

export default billsSlice.reducer
