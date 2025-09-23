'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

// Ação para criar um novo pedido de conexão (Match)
export async function createConnectionRequest(matchedUserId: string) {
  const supabase = await createClient()

  // 1. Obter o utilizador que está a enviar o pedido
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Utilizador não autenticado.' }
  }

  // 2. Verificar se já existe uma conexão (em qualquer direção)
  const { data: existingConnection, error: existingError } = await supabase
    .from('connections')
    .select('id')
    .or(`(user_id.eq.${user.id},matched_user_id.eq.${matchedUserId}),(user_id.eq.${matchedUserId},matched_user_id.eq.${user.id})`)
    .single()

  if (existingConnection) {
    return { error: 'Já existe uma conexão ou pedido pendente com este utilizador.' }
  }

  // 3. Inserir o novo pedido de conexão na base de dados
  const { error } = await supabase.from('connections').insert({
    user_id: user.id,
    matched_user_id: matchedUserId,
    status: 'pending',
  })

  if (error) {
    console.error('Connection Request Error:', error)
    return { error: 'Não foi possível enviar o pedido de conexão.' }
  }

  // 4. Revalidar o caminho para que o cartão do utilizador possa ser removido ou atualizado no futuro
  revalidatePath('/dashboard')

  return { success: 'Pedido de conexão enviado com sucesso!' }
}