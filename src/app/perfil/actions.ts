/* eslint-disable @typescript-eslint/no-unused-vars */
// src/app/perfil/actions.ts
'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export type FormState = { message: string; status: 'success' | 'error'; } | null

export async function updateProfile( prevState: FormState, formData: FormData ): Promise<FormState> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { status: 'error', message: 'Usuário não autenticado.' };
  }

  const fullName = formData.get('fullName') as string;
  const department = formData.get('department') as string;
  const whatsapp = formData.get('whatsapp') as string;
  const avatar_url = formData.get('avatar_url') as string;
  const location = formData.get('location') as string;

  if (!fullName || fullName.length < 3) {
    return { status: 'error', message: 'O nome completo é obrigatório.' }
  }
  if (!location) {
      return { status: 'error', message: 'A localização é obrigatória.' }
  }

  const { error } = await supabase
    .from('profiles')
    .update({
      full_name: fullName,
      department: department,
      whatsapp: whatsapp,
      avatar_url: avatar_url,
      location: location,
      updated_at: new Date().toISOString(),
    })
    .eq('id', user.id)

  if (error) {
    console.error('Update Profile Error:', error)
    return { status: 'error', message: 'Erro ao atualizar o perfil.' }
  }

  revalidatePath('/perfil')
  return { status: 'success', message: 'Perfil atualizado com sucesso!' }
}