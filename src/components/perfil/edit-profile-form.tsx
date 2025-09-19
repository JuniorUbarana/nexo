// src/components/perfil/edit-profile-form.tsx
'use client'

import { useState, useEffect, useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { useRouter } from 'next/navigation'
import { updateProfile, type FormState } from '@/app/perfil/actions'
import { type Profile } from '@/types'
import { AvatarUploader } from './avatar-uploader'
import Link from 'next/link'

function SubmitButton() {
  const { pending } = useFormStatus();
  return ( <button type="submit" disabled={pending} className="btn-primary"> {pending ? 'Salvando...' : 'Salvar Alterações'} </button> );
}

export function EditProfileForm({ profile }: { profile: Profile }) {
  const router = useRouter()
  const [state, formAction] = useActionState(updateProfile, null)
  const [avatarUrl, setAvatarUrl] = useState(profile.avatar_url)

  useEffect(() => {
    if (state?.status === 'success') {
      router.push('/perfil')
    }
  }, [state, router])

  return (
    <form action={formAction} className="space-y-6 bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
      <AvatarUploader profile={profile} onUpload={(path) => setAvatarUrl(path)} />
      <input type="hidden" name="avatar_url" value={avatarUrl || ''} />
      
      <input id="fullName" name="fullName" type="text" defaultValue={profile.full_name || ''} required className="block w-full px-4 py-2.5 text-foreground bg-transparent border border-input rounded-lg transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" placeholder="Nome Completo" />
      <input id="department" name="department" type="text" defaultValue={profile.department || ''} className="block w-full px-4 py-2.5 text-foreground bg-transparent border border-input rounded-lg transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" placeholder="Setor" />
      <input id="whatsapp" name="whatsapp" type="tel" defaultValue={profile.whatsapp || ''} className="block w-full px-4 py-2.5 text-foreground bg-transparent border border-input rounded-lg transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" placeholder="WhatsApp" />
      
      <hr className="border-gray-300 dark:border-gray-600"/>
      <p className="text-sm text-center text-gray-500">Seu Bairro / Ponto de Referência</p>
      <input id="location" name="location" type="text" defaultValue={profile.location || ''} required className="block w-full px-4 py-2.5 text-foreground bg-transparent border border-input rounded-lg transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" placeholder="Ex: Bairro dos Estados" />

      <div className="flex flex-col items-center gap-4 pt-4">
        <SubmitButton />
        <Link href="/perfil" className="text-sm text-gray-500 hover:underline">Cancelar</Link>
        {state?.message && ( <p className={`text-sm ${state.status === 'success' ? 'text-green-500' : 'text-red-500'}`}>{state.message}</p> )}
      </div>
    </form>
  )
}