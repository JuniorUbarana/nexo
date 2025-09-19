// src/app/auth/actions.ts
'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function logout() {
  const supabase = await createClient()

  // Realiza o logout no Supabase, invalidando a sessão do usuário
  await supabase.auth.signOut()

  // Limpa o cache para garantir que dados antigos não sejam exibidos
  revalidatePath('/', 'layout')
  
  // Redireciona o usuário de volta para a página de login
  redirect('/login')
}