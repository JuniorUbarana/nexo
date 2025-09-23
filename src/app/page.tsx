// src/app/page.tsx
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Logo } from '@/components/ui/logo'
import { LoginForm } from '@/components/auth/login-form'

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="w-full flex-1 flex flex-col md:flex-row">
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-50 p-12 text-slate-600">
        <div className="text-center">
          <Logo className="h-24 w-24 mx-auto font-slate-950" />
          <h1 className="mt-6 text-3xl font-bold tracking-tight">Seja bem-vindo(a) ao Nexo</h1>
          <p className="mt-2 text-base opacity-90">Sua plataforma de caronas do TRE-PB</p>
        </div>
      </div>
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-12">
        <LoginForm />
      </div>
    </div>
  );
}