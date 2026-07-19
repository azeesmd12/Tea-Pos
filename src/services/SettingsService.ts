import type { AppSettings, PaymentMethods, SettingsDraft, SettingsRow } from '../types'
import { getSupabaseClient } from './supabase'

const toPaymentMethods = (value: PaymentMethods): PaymentMethods => ({
  cash: value.cash === true, upi: value.upi === true, card: value.card === true, wallet: value.wallet === true,
  upiId: typeof value.upiId === 'string' ? value.upiId : '',
})

const toSettings = (row: SettingsRow): AppSettings => ({
  shopName: row.shop_name, shopAddress: row.shop_address, phone: row.phone, currency: row.currency,
  currencySymbol: row.currency_symbol, timezone: row.timezone, theme: row.theme as AppSettings['theme'],
  language: row.language as AppSettings['language'], paymentMethods: toPaymentMethods(row.payment_methods),
  qrImageUrl: row.qr_image_url, updatedAt: row.updated_at,
})

const toRow = (settings: SettingsDraft) => ({
  id: true, shop_name: settings.shopName, shop_address: settings.shopAddress, phone: settings.phone,
  currency: settings.currency, currency_symbol: settings.currencySymbol, timezone: settings.timezone,
  theme: settings.theme, language: settings.language, payment_methods: settings.paymentMethods,
  qr_image_url: settings.qrImageUrl, updated_at: new Date().toISOString(),
})

export const SettingsService = {
  async getSettings(): Promise<AppSettings | null> {
    const { data, error } = await getSupabaseClient().from('settings').select('*').limit(1).maybeSingle()
    if (error) throw error
    return data ? toSettings(data) : null
  },

  async saveSettings(settings: SettingsDraft): Promise<AppSettings> {
    const { data, error } = await getSupabaseClient().from('settings').upsert(toRow(settings)).select().single()
    if (error || !data) throw error ?? new Error('Supabase did not return the updated settings.')
    return toSettings(data)
  },

  async uploadQrImage(file: File): Promise<string> {
    const client = getSupabaseClient()
    const extension = file.name.split('.').pop()?.toLowerCase() || 'png'
    const path = `qr/${crypto.randomUUID()}.${extension}`
    const { error } = await client.storage.from('settings').upload(path, file, { upsert: false, contentType: file.type })
    if (error) throw error
    return client.storage.from('settings').getPublicUrl(path).data.publicUrl
  },
}
