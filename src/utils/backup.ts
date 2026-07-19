import type { AppSettings, Bill, Product } from '../types'

export interface TeaPosBackup {
  version: 1
  exportedAt: string
  products: Product[]
  bills: Bill[]
  settings: AppSettings
}

export function createBackup(products: Product[], bills: Bill[], settings: AppSettings): TeaPosBackup {
  return { version: 1, exportedAt: new Date().toISOString(), products, bills, settings }
}

export function parseBackup(content: string): TeaPosBackup {
  const parsed: unknown = JSON.parse(content)
  if (!isBackup(parsed)) throw new Error('The selected file is not a valid TeaPOS backup.')
  return parsed
}

function isBackup(value: unknown): value is TeaPosBackup {
  if (!value || typeof value !== 'object') return false
  const backup = value as Record<string, unknown>
  return backup.version === 1 && Array.isArray(backup.products) && Array.isArray(backup.bills) && typeof backup.settings === 'object' && backup.settings !== null
}
