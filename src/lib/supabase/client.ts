import { createBrowserClient } from '@supabase/ssr'

// Define a função que cria o cliente Supabase para o lado do cliente (navegador)
export function createClient() {
  // Extrai as variáveis de ambiente necessárias
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

  // Retorna uma instância do cliente Supabase
  // O createBrowserClient é otimizado para uso em componentes de cliente no Next.js
  return createBrowserClient(supabaseUrl, supabaseAnonKey)
}
