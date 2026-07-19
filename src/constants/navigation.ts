import type { LucideIcon } from 'lucide-react'
import { BarChart3, ClipboardList, Package, ReceiptText, Settings } from 'lucide-react'

export interface NavigationItem {
  label: string
  path: string
  icon: LucideIcon
}

export const navigationItems: NavigationItem[] = [
  { label: 'Billing', path: '/', icon: ReceiptText },
  { label: 'Products', path: '/products', icon: Package },
  { label: 'History', path: '/history', icon: ClipboardList },
  { label: 'Reports', path: '/reports', icon: BarChart3 },
  { label: 'Settings', path: '/settings', icon: Settings },
]
