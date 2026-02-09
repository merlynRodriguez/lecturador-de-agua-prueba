import { createClient } from '@supabase/supabase-js'

// IMPORTANTE: Reemplaza estos valores con tus credenciales reales de Supabase
// Puedes obtenerlos desde tu proyecto en https://supabase.com/dashboard
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'TU_SUPABASE_URL'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'TU_SUPABASE_ANON_KEY'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
