import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() ?? ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? ''

const isPlaceholderUrl =
  !supabaseUrl ||
  supabaseUrl.includes('your-new-project') ||
  supabaseUrl.includes('your-project') ||
  supabaseUrl.includes('example.com')

const isPlaceholderKey =
  !supabaseAnonKey ||
  supabaseAnonKey.includes('your-anon-key') ||
  supabaseAnonKey.includes('your-supabase')

export const isSupabaseConfigured = !isPlaceholderUrl && !isPlaceholderKey

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key',
)
