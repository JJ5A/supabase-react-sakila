import { createClient } from '@supabase/supabase-js'

// Obtener las variables de entorno para Supabase Self-Hosted
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Debug para verificar las variables
console.log('🔍 Debug variables entorno:', {
  url: supabaseUrl,
  urlType: typeof supabaseUrl,
  key: supabaseAnonKey ? `${supabaseAnonKey.substring(0, 20)}...` : 'undefined',
  keyType: typeof supabaseAnonKey,
  envVars: import.meta.env
})

// Validar que las variables estén configuradas
if (!supabaseUrl || !supabaseAnonKey) {
  const error = `Variables de entorno faltantes: URL=${supabaseUrl}, KEY=${supabaseAnonKey ? 'presente' : 'ausente'}`
  console.error('❌', error)
  throw new Error(error)
}

// Validar que la URL sea válida
try {
  new URL(supabaseUrl)
} catch (urlError) {
  const error = `URL inválida: ${supabaseUrl} - ${urlError}`
  console.error('❌', error)
  throw new Error(error)
}

console.log('✅ Variables válidas, creando cliente Supabase...')

// Crear cliente Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Configuración para desarrollo local
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Log para verificar la configuración en desarrollo
if (import.meta.env.DEV) {
  console.log('🚀 Supabase configurado:', {
    url: supabaseUrl,
    key: `${supabaseAnonKey.substring(0, 20)}...`,
    mode: 'Self-Hosted Local'
  })
}