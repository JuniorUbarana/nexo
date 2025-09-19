// src/components/perfil/profile-view.tsx
'use client'

import { type Profile } from '@/types'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

export function ProfileView({ profile }: { profile: Profile }) {
  const supabase = createClient()
  let publicAvatarUrl = 'https://placehold.co/128x128/E0E0E0/424242?text=Nexo'
  if (profile.avatar_url) {
    publicAvatarUrl = supabase.storage.from('avatars').getPublicUrl(profile.avatar_url).data.publicUrl
  }
  
  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md space-y-6">
      <div className="flex flex-col items-center gap-4">
        <Image
          src={publicAvatarUrl}
          alt="Avatar"
          className="rounded-full"
          width={128}
          height={128}
        />
        <h2 className="text-2xl font-bold">{profile.full_name}</h2>
        <p className="text-gray-500 dark:text-gray-400">{profile.department}</p>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-4">
        <div>
          <h3 className="font-semibold text-gray-500">E-mail</h3>
          <p>{profile.id === 'user_email_placeholder' ? 'Carregando...' : 'Não exibido por segurança'}</p>
        </div>
        <div>
          <h3 className="font-semibold text-gray-500">WhatsApp</h3>
          <p>{profile.whatsapp || 'Não informado'}</p>
        </div>
      </div>
      
      <div className="text-center">
        <Link href="/perfil?edit=true" className="btn-primary w-auto">
          Editar Perfil
        </Link>
      </div>
    </div>
  )
}