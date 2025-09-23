'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

// Ação para criar um novo pedido de conexão (Match)
export async function createConnectionRequest(matchedUserId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Utilizador não autenticado.' }
  if (user.id === matchedUserId) return { error: 'Não pode criar uma conexão consigo mesmo.' }

  const { data: existingConnection } = await supabase
    .from('connections')
    .select('id')
    .or(`(user_id.eq.${user.id},matched_user_id.eq.${matchedUserId}),(user_id.eq.${matchedUserId},matched_user_id.eq.${user.id})`)
    .single()

  if (existingConnection) {
    return { error: 'Já existe uma conexão ou pedido pendente com este utilizador.' }
  }

  const { error } = await supabase.from('connections').insert({
    user_id: user.id,
    matched_user_id: matchedUserId,
    status: 'pending',
  })

  if (error) {
    console.error('Connection Request Error:', error)
    return { error: 'Não foi possível enviar o pedido de conexão.' }
  }

  revalidatePath('/dashboard')
  return { success: 'Pedido de conexão enviado!' }
}

// Ação para aceitar um pedido de conexão
export async function acceptConnectionRequest(connectionId: number) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Não autorizado.' }

  const { error } = await supabase
    .from('connections')
    .update({ status: 'accepted' })
    .eq('id', connectionId)
    .eq('matched_user_id', user.id)

  if (error) {
    console.error('Accept Connection Error:', error)
    return { error: 'Não foi possível aceitar o pedido.' }
  }

  revalidatePath('/matches')
  return { success: 'Conexão aceite!' }
}

// Ação para apagar/recusar uma conexão
export async function deleteConnection(connectionId: number) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Não autorizado.' }

  const { error } = await supabase
    .from('connections')
    .delete()
    .eq('id', connectionId)
    .or(`user_id.eq.${user.id},matched_user_id.eq.${user.id}`)

  if (error) {
    console.error('Delete Connection Error:', error)
    return { error: 'Não foi possível remover a conexão.' }
  }

  revalidatePath('/matches')
  return { success: 'Conexão removida.' }
}
