'use client'

import { type Profile } from '@/types'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

export function ProfileView({ profile }: { profile: Profile }) {
  const supabase = createClient()
  let publicAvatarUrl = 'https://placehold.co/128x128/E0E0E0/424242?text=Nexo'
  if (profile.avatar_url) {
    publicAvatarUrl = profile.avatar_url.startsWith('http')
      ? profile.avatar_url
      : supabase.storage.from('avatars').getPublicUrl(profile.avatar_url).data.publicUrl
  }
  
  return (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md space-y-6">
      <div className="flex flex-col items-center gap-4">
        <Image
          src={publicAvatarUrl}
          alt="Avatar"
          className="rounded-full"
          width={128}
          height={128}
          unoptimized
        />
        {/* CORREÇÃO: Classes de cor explícitas para o modo escuro */}
        <h2 className="text-2xl font-bold text-gray-800 dark:text-slate-100">{profile.full_name}</h2>
        <p className="text-gray-500 dark:text-slate-400">{profile.department}</p>
      </div>

      <div className="border-t border-gray-200 dark:border-slate-700 pt-6 space-y-4">
        <div>
          <h3 className="font-semibold text-gray-500 dark:text-slate-400">Localização</h3>
          {/* CORREÇÃO: Classes de cor explícitas para o modo escuro */}
          <p className="text-gray-900 dark:text-slate-200">{profile.location || 'Não informado'}</p>
        </div>
        <div>
          <h3 className="font-semibold text-gray-500 dark:text-slate-400">WhatsApp</h3>
          {/* CORREÇÃO: Classes de cor explícitas para o modo escuro */}
          <p className="text-gray-900 dark:text-slate-200">{profile.whatsapp || 'Não informado'}</p>
        </div>
      </div>
      
      <div className="text-center">
        {/* O botão já usa 'bg-primary' e 'text-primary-foreground', que se adaptam ao tema a partir do globals.css */}
        <Link 
          href="/perfil?edit=true" 
          className="inline-flex items-center justify-center w-auto px-6 py-3 font-bold 
                     bg-slate-900 text-white 
                     dark:bg-slate-50 dark:text-slate-900 
                     rounded-lg shadow-sm transition-transform transform hover:-translate-y-0.5 hover:shadow-md 
                     focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 
                     dark:focus:ring-offset-slate-800"
        >
          Editar Perfil
        </Link>
      </div>
    </div>
  )
}