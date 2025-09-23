/* eslint-disable @typescript-eslint/no-unused-vars */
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
  return ( <button type="submit" disabled={pending} className="inline-flex items-center justify-center w-3xs px-6 py-3 font-bold bg-slate-900 text-white dark:bg-slate-50 dark:text-slate-900 rounded-lg shadow-sm transition-transform transform hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50"> {pending ? 'Salvando...' : 'Salvar Alterações'} </button> );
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
    <form action={formAction} className="space-y-6 bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md">
      <AvatarUploader profile={profile} onUpload={(path) => setAvatarUrl(path)} />
      <input type="hidden" name="avatar_url" value={avatarUrl || ''} />
      
      <div className="space-y-2">
        <label htmlFor="fullName" className="font-medium text-sm text-gray-700 dark:text-slate-300">Nome Completo</label>
        {/* CORREÇÃO DE ESTILO: Classes de cor e fundo explícitas para o input */}
        <input id="fullName" name="fullName" type="text" defaultValue={profile.full_name || ''} required className="block w-full px-4 py-2.5 bg-slate-100 text-slate-900 dark:bg-slate-700 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg placeholder:text-slate-400 dark:placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" />
      </div>

      <div className="space-y-2">
        <label htmlFor="department" className="font-medium text-sm text-gray-700 dark:text-slate-300">Setor</label>
        {/* CORREÇÃO DE ESTILO: Classes de cor e fundo explícitas para o input */}
        <input id="department" name="department" type="text" defaultValue={profile.department || ''} className="block w-full px-4 py-2.5 bg-slate-100 text-slate-900 dark:bg-slate-700 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg placeholder:text-slate-400 dark:placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" />
      </div>

      <div className="space-y-2">
        <label htmlFor="whatsapp" className="font-medium text-sm text-gray-700 dark:text-slate-300">WhatsApp</label>
        {/* CORREÇÃO DE ESTILO: Classes de cor e fundo explícitas para o input */}
        <input id="whatsapp" name="whatsapp" type="tel" defaultValue={profile.whatsapp || ''} className="block w-full px-4 py-2.5 bg-slate-100 text-slate-900 dark:bg-slate-700 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg placeholder:text-slate-400 dark:placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" />
      </div>
      
      <div className="space-y-2">
        <label htmlFor="location" className="font-medium text-sm text-gray-700 dark:text-slate-300">Seu Bairro / Ponto de Referência</label>
        {/* CORREÇÃO DE ESTILO: Classes de cor e fundo explícitas para o input */}
        <input id="location" name="location" type="text" defaultValue={profile.location || ''} required className="block w-full px-4 py-2.5 bg-slate-100 text-slate-900 dark:bg-slate-700 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg placeholder:text-slate-400 dark:placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" />
      </div>

      <div className="flex flex-col items-center gap-4 pt-4">
        <SubmitButton />
        <Link href="/perfil" className="text-sm text-gray-500 dark:text-slate-400 hover:underline">Cancelar</Link>
        {state?.message && ( <p className={`text-sm ${state.status === 'success' ? 'text-green-500' : 'text-red-500'}`}>{state.message}</p> )}
      </div>
    </form>
  )
}