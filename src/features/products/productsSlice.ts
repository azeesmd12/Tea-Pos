import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import { ProductService } from '../../services/ProductService'
import { StorageService } from '../../services/StorageService'
import type { Product } from '../../types'
import { getErrorMessage } from '../../utils/error'

export type ProductDraft = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>

interface ProductMutationPayload {
  draft: ProductDraft
  imageFile?: File
}

interface ProductUpdatePayload extends ProductMutationPayload {
  id: string
  createdAt: string
}

interface ProductsState {
  items: Product[]
  fetchStatus: 'idle' | 'loading' | 'succeeded' | 'failed'
  mutationStatus: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: ProductsState = {
  items: [],
  fetchStatus: 'idle',
  mutationStatus: 'idle',
  error: null,
}

export const fetchProducts = createAsyncThunk<Product[], void, { rejectValue: string }>(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try { return await ProductService.getProducts() } catch (error) { return rejectWithValue(getErrorMessage(error, 'Unable to load products.')) }
  },
)

export const createProduct = createAsyncThunk<Product, ProductMutationPayload, { rejectValue: string }>(
  'products/createProduct',
  async ({ draft, imageFile }, { rejectWithValue }) => {
    try {
      const image = imageFile ? await StorageService.uploadImage(imageFile) : draft.image
      return await ProductService.addProduct({ ...draft, image })
    } catch (error) { return rejectWithValue(getErrorMessage(error, 'Unable to create product.')) }
  },
)

export const updateProduct = createAsyncThunk<Product, ProductUpdatePayload, { rejectValue: string }>(
  'products/updateProduct',
  async ({ id, createdAt, draft, imageFile }, { rejectWithValue }) => {
    try {
      const image = imageFile ? await StorageService.uploadImage(imageFile) : draft.image
      return await ProductService.updateProduct({ ...draft, image, id, createdAt, updatedAt: new Date().toISOString() })
    } catch (error) { return rejectWithValue(getErrorMessage(error, 'Unable to update product.')) }
  },
)

export const deleteProduct = createAsyncThunk<string, string, { rejectValue: string }>(
  'products/deleteProduct',
  async (id, { rejectWithValue }) => {
    try { return await ProductService.deleteProduct(id) } catch (error) { return rejectWithValue(getErrorMessage(error, 'Unable to delete product.')) }
  },
)

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.fetchStatus = 'loading'; state.error = null })
      .addCase(fetchProducts.fulfilled, (state, action) => { state.fetchStatus = 'succeeded'; state.items = action.payload })
      .addCase(fetchProducts.rejected, (state, action) => { state.fetchStatus = 'failed'; state.error = action.payload ?? 'Unable to load products.' })
      .addCase(createProduct.pending, (state) => { state.mutationStatus = 'loading'; state.error = null })
      .addCase(createProduct.fulfilled, (state, action) => { state.mutationStatus = 'succeeded'; state.items.push(action.payload) })
      .addCase(createProduct.rejected, (state, action) => { state.mutationStatus = 'failed'; state.error = action.payload ?? 'Unable to create product.' })
      .addCase(updateProduct.pending, (state) => { state.mutationStatus = 'loading'; state.error = null })
      .addCase(updateProduct.fulfilled, (state, action) => { state.mutationStatus = 'succeeded'; const index = state.items.findIndex((product) => product.id === action.payload.id); if (index >= 0) state.items[index] = action.payload })
      .addCase(updateProduct.rejected, (state, action) => { state.mutationStatus = 'failed'; state.error = action.payload ?? 'Unable to update product.' })
      .addCase(deleteProduct.pending, (state) => { state.mutationStatus = 'loading'; state.error = null })
      .addCase(deleteProduct.fulfilled, (state, action) => { state.mutationStatus = 'succeeded'; state.items = state.items.filter((product) => product.id !== action.payload) })
      .addCase(deleteProduct.rejected, (state, action) => { state.mutationStatus = 'failed'; state.error = action.payload ?? 'Unable to delete product.' })
  },
})

export const selectProducts = (state: RootState) => state.products.items
export const selectProductsLoading = (state: RootState) => state.products.fetchStatus === 'loading' || state.products.mutationStatus === 'loading'
export const selectProductsError = (state: RootState) => state.products.error

export default productsSlice.reducer
