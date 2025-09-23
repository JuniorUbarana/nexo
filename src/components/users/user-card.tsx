'use client'

import { type Profile } from '@/types'
import Image from 'next/image'
import { MapPin, Heart, X } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { createConnectionRequest } from '@/app/connections/actions'
import { useState } from 'react'

export function UserCard({ profile }: { profile: Profile }) {
  const supabase = createClient();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const finalAvatarUrl = profile.avatar_url
    ? (profile.avatar_url.startsWith('http')
      ? profile.avatar_url
      : supabase.storage.from('avatars').getPublicUrl(profile.avatar_url).data.publicUrl)
    : 'https://placehold.co/128x128/E0E0E0/424242?text=Nexo';

  const handleMatch = async () => {
    setIsLoading(true);
    setMessage(null);
    const result = await createConnectionRequest(profile.id);

    if (result.error) {
      setMessage(result.error);
    } else {
      setMessage(result.success || null);
    }
    
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="bg-teal-600 dark:bg-teal-700 text-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 flex flex-col">
      {/*
        CORREÇÃO DE LAYOUT:
        - A div principal agora é 'flex items-center' para o alinhamento horizontal.
        - O avatar tem um tamanho ligeiramente reduzido para melhor equilíbrio.
        - O nome e o setor estão agora num contentor separado e alinhados à esquerda.
      */}
      <div className="p-4 flex-1 flex items-center gap-4">
        <Image
          src={finalAvatarUrl}
          alt={`Avatar de ${profile.full_name}`}
          width={64}
          height={64}
          className="rounded-full border-4 border-teal-400 dark:border-teal-500 object-cover flex-shrink-0"
          unoptimized
        />
        <div className="text-left">
          <h3 className="text-lg font-bold text-white">{profile.full_name}</h3>
          <p className="text-sm text-teal-100 dark:text-teal-200">{profile.department}</p>
        </div>
      </div>
      
      <div className="bg-teal-700 dark:bg-teal-800/50 px-4 py-3 border-t border-teal-500 dark:border-teal-600 text-sm">
        <div className="flex items-center gap-2 text-teal-100 dark:text-teal-200">
          <MapPin size={16} className="text-teal-300" />
          <p><strong>Bairro:</strong> {profile.location || 'Não informado'}</p>
        </div>
      </div>

      <div className="p-2 grid grid-cols-2 gap-2 bg-teal-800 dark:bg-teal-900/50">
        <button disabled={isLoading} className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-red-100 bg-red-500/50 rounded-lg hover:bg-red-500/75 transition-colors disabled:opacity-50">
          <X size={16} /> Não
        </button>
        <button onClick={handleMatch} disabled={isLoading} className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-green-100 bg-green-500/50 rounded-lg hover:bg-green-500/75 transition-colors disabled:opacity-50">
          <Heart size={16} /> {isLoading ? 'Aguarde...' : 'Match'}
        </button>
      </div>

      {message && <p className="p-2 text-center text-xs bg-teal-800">{message}</p>}
    </div>
  )
}