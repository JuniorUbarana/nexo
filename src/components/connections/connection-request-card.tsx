'use client'

import { type Profile } from '@/types'
import Image from 'next/image'
import { Check, X } from 'lucide-react'
import { acceptConnectionRequest, deleteConnection } from '@/app/connections/actions'
import { createClient } from '@/lib/supabase/client'
import { useState } from 'react'

type ProfileWithConnection = {
  id: number
  profiles: Profile
}

export function ConnectionRequestCard({ request }: { request: ProfileWithConnection }) {
  const supabase = createClient();
  const requesterProfile = request.profiles;
  const [isProcessing, setIsProcessing] = useState(false);

  const avatarUrl = requesterProfile.avatar_url
    ? (requesterProfile.avatar_url.startsWith('http')
      ? requesterProfile.avatar_url
      : supabase.storage.from('avatars').getPublicUrl(requesterProfile.avatar_url).data.publicUrl)
    : 'https://placehold.co/128x128/E0E0E0/424242?text=Nexo';

  // CORREÇÃO: Criamos funções 'handler' que são chamadas pelo 'onClick'.
  // Estas funções podem chamar as nossas Server Actions e lidar com o resultado.
  const handleDecline = async () => {
    setIsProcessing(true);
    await deleteConnection(request.id);
    // O revalidatePath na Server Action irá tratar de recarregar os dados.
  }

  const handleAccept = async () => {
    setIsProcessing(true);
    await acceptConnectionRequest(request.id);
  }

  return (
    <div className="bg-background rounded-lg border p-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <Image
          src={avatarUrl}
          alt={`Avatar de ${requesterProfile.full_name}`}
          width={48}
          height={48}
          className="rounded-full object-cover"
          unoptimized
        />
        <div>
          <p className="font-bold">{requesterProfile.full_name}</p>
          <p className="text-sm text-foreground/70">{requesterProfile.department}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {/*
          CORREÇÃO: Em vez de <form action={...}>, usamos <button onClick={...}>.
          Isto resolve o erro de tipo do React de forma definitiva.
        */}
        <button 
          onClick={handleDecline} 
          disabled={isProcessing}
          className="p-2 rounded-full bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-900 disabled:opacity-50"
        >
          <X size={16} />
        </button>
        <button 
          onClick={handleAccept}
          disabled={isProcessing}
          className="p-2 rounded-full bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-900 disabled:opacity-50"
        >
          <Check size={16} />
        </button>
      </div>
    </div>
  )
}