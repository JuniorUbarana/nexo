// src/components/users/user-card.tsx
'use client'

import { type Profile } from '@/types'
import Image from 'next/image'
import { MapPin, Heart, X } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

export function UserCard({ profile }: { profile: Profile }) {
  const supabase = createClient();

  const avatarUrl = profile.avatar_url
    ? supabase.storage.from('avatars').getPublicUrl(profile.avatar_url).data.publicUrl
    : 'https://placehold.co/128x128/E0E0E0/424242?text=Nexo';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      <div className="p-5">
        <div className="flex flex-col items-center text-center">
          <Image
            src={avatarUrl}
            alt={`Avatar de ${profile.full_name}`}
            width={96}
            height={96}
            className="rounded-full border-4 border-gray-200 dark:border-gray-700 object-cover"
          />
          <h3 className="mt-4 text-xl font-bold text-gray-800 dark:text-white">{profile.full_name}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{profile.department}</p>
        </div>
      </div>
      <div className="bg-gray-50 dark:bg-gray-700/50 px-5 py-4 border-t border-gray-200 dark:border-gray-700 text-sm">
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
          <MapPin size={16} className="text-blue-500" />
          <p><strong>Bairro:</strong> {profile.location || 'Não informado'}</p>
        </div>
      </div>
      <div className="p-3 grid grid-cols-2 gap-3 bg-gray-100 dark:bg-gray-800">
        <button className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-red-600 bg-red-100 dark:bg-red-900/50 dark:text-red-300 rounded-lg hover:bg-red-200 dark:hover:bg-red-900 transition-colors">
          <X size={16} /> Não
        </button>
        <button className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-green-600 bg-green-100 dark:bg-green-900/50 dark:text-green-300 rounded-lg hover:bg-green-200 dark:hover:bg-green-900 transition-colors">
          <Heart size={16} /> Match
        </button>
      </div>
    </div>
  )
}