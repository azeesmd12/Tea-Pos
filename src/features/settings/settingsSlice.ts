import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import { SettingsService } from '../../services/SettingsService'
import type { AppLanguage, AppSettings, AppTheme, SettingsDraft } from '../../types'
import { getErrorMessage } from '../../utils/error'

const defaultSettings: AppSettings = {
  shopName: 'TeaPOS', shopAddress: '', phone: '', currency: 'INR', currencySymbol: '₹', timezone: 'Asia/Kolkata',
  theme: 'light', language: 'en', paymentMethods: { cash: true, upi: true, card: false, wallet: false, upiId: '' },
  qrImageUrl: '', updatedAt: '',
}

interface SettingsState {
  data: AppSettings
  loadStatus: 'idle' | 'loading' | 'succeeded' | 'failed'
  saveStatus: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: SettingsState = { data: defaultSettings, loadStatus: 'idle', saveStatus: 'idle', error: null }

export const loadSettings = createAsyncThunk<AppSettings | null, void, { rejectValue: string }>(
  'settings/loadSettings',
  async (_, { rejectWithValue }) => {
    try { return await SettingsService.getSettings() } catch (error) { return rejectWithValue(getErrorMessage(error, 'Unable to load settings.')) }
  },
)

export const saveSettings = createAsyncThunk<AppSettings, SettingsDraft, { rejectValue: string }>(
  'settings/saveSettings',
  async (settings, { rejectWithValue }) => {
    try { return await SettingsService.saveSettings(settings) } catch (error) { return rejectWithValue(getErrorMessage(error, 'Unable to save settings.')) }
  },
)

export const uploadQrImage = createAsyncThunk<string, File, { rejectValue: string }>(
  'settings/uploadQrImage',
  async (file, { rejectWithValue }) => {
    try { return await SettingsService.uploadQrImage(file) } catch (error) { return rejectWithValue(getErrorMessage(error, 'Unable to upload QR image.')) }
  },
)

const settingsSlice = createSlice({
  name: 'settings', initialState,
  reducers: {
    updateTheme: (state, action: PayloadAction<AppTheme>) => { state.data.theme = action.payload },
    updateLanguage: (state, action: PayloadAction<AppLanguage>) => { state.data.language = action.payload },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadSettings.pending, (state) => { state.loadStatus = 'loading'; state.error = null })
      .addCase(loadSettings.fulfilled, (state, action) => { state.loadStatus = 'succeeded'; if (action.payload) state.data = action.payload })
      .addCase(loadSettings.rejected, (state, action) => { state.loadStatus = 'failed'; state.error = action.payload ?? 'Unable to load settings.' })
      .addCase(saveSettings.pending, (state) => { state.saveStatus = 'loading'; state.error = null })
      .addCase(saveSettings.fulfilled, (state, action) => { state.saveStatus = 'succeeded'; state.data = action.payload })
      .addCase(saveSettings.rejected, (state, action) => { state.saveStatus = 'failed'; state.error = action.payload ?? 'Unable to save settings.' })
      .addCase(uploadQrImage.pending, (state) => { state.saveStatus = 'loading'; state.error = null })
      .addCase(uploadQrImage.fulfilled, (state, action) => { state.saveStatus = 'succeeded'; state.data.qrImageUrl = action.payload })
      .addCase(uploadQrImage.rejected, (state, action) => { state.saveStatus = 'failed'; state.error = action.payload ?? 'Unable to upload QR image.' })
  },
})

export const { updateLanguage, updateTheme } = settingsSlice.actions
export const selectSettings = (state: RootState) => state.settings.data
export const selectSettingsSaving = (state: RootState) => state.settings.saveStatus === 'loading'

export default settingsSlice.reducer
