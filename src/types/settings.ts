export type AppTheme = 'light' | 'dark' | 'system'
export type AppLanguage = 'en' | 'ta'

export interface PaymentMethods {
  cash: boolean
  upi: boolean
  card: boolean
  wallet: boolean
  upiId: string
}

export interface AppSettings {
  shopName: string
  shopAddress: string
  phone: string
  currency: string
  currencySymbol: string
  timezone: string
  theme: AppTheme
  language: AppLanguage
  paymentMethods: PaymentMethods
  qrImageUrl: string
  updatedAt: string
}

export type SettingsDraft = Omit<AppSettings, 'updatedAt'>
