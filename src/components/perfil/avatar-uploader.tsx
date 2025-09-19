// src/components/perfil/avatar-uploader.tsx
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
  const [avatarUrl, setAvatarUrl] = useState<string | null>(profile.avatar_url)
  const [uploading, setUploading] = useState(false)

  // Função para baixar a imagem do Supabase Storage
  useEffect(() => {
    if (profile.avatar_url) {
      const { data } = supabase.storage.from('avatars').getPublicUrl(profile.avatar_url)
      setAvatarUrl(data.publicUrl)
    }
  }, [profile.avatar_url, supabase.storage])

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true)
      if (!event.target.files || event.target.files.length === 0) {
        throw new Error('Você precisa selecionar uma imagem para fazer upload.')
      }

      const file = event.target.files[0]
      const fileExt = file.name.split('.').pop()
      const filePath = `${profile.id}/${Math.random()}.${fileExt}`

      const { error } = await supabase.storage.from('avatars').upload(filePath, file)
      if (error) throw error

      // Dispara a função onUpload para notificar o formulário pai sobre o novo caminho do arquivo
      onUpload(filePath)
      // Atualiza a URL do avatar para exibir a nova imagem
      const { data } = supabase.storage.from('avatars').getPublicUrl(filePath)
      setAvatarUrl(data.publicUrl)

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
      {avatarUrl ? (
        <Image
          src={avatarUrl}
          alt="Avatar"
          className="rounded-full"
          width={128}
          height={128}
          priority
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