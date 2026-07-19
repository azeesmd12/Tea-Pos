import { useState } from 'react'
import { ShoppingCart } from 'lucide-react'
import { Outlet } from 'react-router-dom'
import { CartPanel } from '../components/cart'
import { Header, Sidebar } from '../components/layout'

export function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)

  return (
    <div className="min-h-screen bg-surface">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="min-h-screen lg:pl-64 lg:pr-80">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="p-4 pb-24 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
      <CartPanel isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <button className="fixed right-5 bottom-5 z-30 flex size-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg hover:bg-brand-700 lg:hidden" onClick={() => setIsCartOpen(true)} aria-label="Open cart">
        <ShoppingCart size={22} aria-hidden="true" />
      </button>
    </div>
  )
}
