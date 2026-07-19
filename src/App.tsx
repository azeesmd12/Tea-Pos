import { useEffect } from 'react'
import { toast } from 'react-hot-toast'
import { useAppDispatch } from './app/hooks'
import { fetchProducts } from './features/products/productsSlice'
import { loadSettings } from './features/settings/settingsSlice'
import { AppRoutes } from './routes'
import { isSupabaseConfigured } from './services/supabase'
import { getErrorMessage } from './utils/error'

function App() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    if (!isSupabaseConfigured) return
    void dispatch(fetchProducts()).unwrap().catch((error: unknown) => {
      toast.error(getErrorMessage(error, 'Unable to load products.'))
    })
    void dispatch(loadSettings()).unwrap().catch((error: unknown) => {
      toast.error(getErrorMessage(error, 'Unable to load settings.'))
    })
  }, [dispatch])

  return <AppRoutes />
}

export default App
