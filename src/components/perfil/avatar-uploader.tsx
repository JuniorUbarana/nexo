'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import Image from 'next/image'
import { type Profile } from '@/types'

export function AvatarUploader({
  profile,
  onUpload,
}: {
  profile: Profile
  onUpload: (filePath: string) => void
}) {
  const supabase = createClient()
  // Este estado irá guardar SEMPRE um URL completo e renderizável.
  const [displayUrl, setDisplayUrl] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)

  // CORREÇÃO DEFINITIVA: Este useEffect agora é a nossa "fonte da verdade" para a imagem.
  // Ele é executado sempre que o perfil muda.
  useEffect(() => {
    const initialAvatarPath = profile.avatar_url;
    let fullUrl = null;

    if (initialAvatarPath) {
      // Se for um URL completo (dos nossos dados de teste ou de um upload anterior), usa-o.
      if (initialAvatarPath.startsWith('http')) {
        fullUrl = initialAvatarPath;
      } else {
        // Se for um caminho relativo do Supabase, constrói o URL público.
        fullUrl = supabase.storage.from('avatars').getPublicUrl(initialAvatarPath).data.publicUrl;
      }
    }
    // Atualiza o estado de exibição com o URL correto ou nulo.
    setDisplayUrl(fullUrl);

  }, [profile.avatar_url, supabase.storage])

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true)
      if (!event.target.files || event.target.files.length === 0) {
        throw new Error('Você precisa de selecionar uma imagem para fazer o upload.')
      }

      const file = event.target.files[0]
      const fileExt = file.name.split('.').pop()
      // O caminho relativo que será guardado na base de dados.
      const filePath = `${profile.id}/${Math.random()}.${fileExt}`

      const { error } = await supabase.storage.from('avatars').upload(filePath, file)
      if (error) throw error

      // 1. Notifica o formulário pai sobre o novo CAMINHO RELATIVO para ser guardado.
      onUpload(filePath)
      // 2. Constrói o URL PÚBLICO COMPLETO para exibição imediata.
      const { data } = supabase.storage.from('avatars').getPublicUrl(filePath)
      setDisplayUrl(data.publicUrl)

    } catch (error) {
      if (error instanceof Error) {
        alert(error.message)
      }
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {displayUrl ? (
        <Image
          src={displayUrl}
          alt="Avatar"
          className="rounded-full object-cover w-32 h-32"
          width={128}
          height={128}
          priority
          unoptimized
        />
      ) : (
        <div className="w-32 h-32 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
          <span className="text-gray-500">Sem foto</span>
        </div>
      )}

      <div>
        <label htmlFor="single" className="cursor-pointer bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600">
          {uploading ? 'Enviando...' : 'Escolher foto'}
        </label>
        <input
          style={{ visibility: 'hidden', position: 'absolute' }}
          type="file"
          id="single"
          accept="image/*"
          onChange={handleUpload}
          disabled={uploading}
        />
      </div>
    </div>
  )
}