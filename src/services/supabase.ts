import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '../types'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// This browser client intentionally uses only the anonymous key. Table and
// storage access must be granted by Supabase Row Level Security policies.
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase: SupabaseClient<Database, 'public', 'public'> | null = isSupabaseConfigured
  ? createClient<Database, 'public', 'public'>(supabaseUrl!, supabaseAnonKey!)
  : null

export function getSupabaseClient(): SupabaseClient<Database, 'public', 'public'> {
  if (!supabase) throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local.')
  return supabase
}
