// src/app/cadastro/page.tsx
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

export default function CadastroPage() {
  // As variáveis de estado
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [department, setDepartment] = useState('')
  const [location, setLocation] = useState('')
  const [whatsapp, setWhatsapp] = useState('') // Adicionando whatsapp que faltava

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  // A variável 'supabase' é usada aqui
  const supabase = createClient()

  // A função handleSignUp é usada no formulário
  const handleSignUp = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          department: department,
          location: location,
          whatsapp: whatsapp, // Adicionando whatsapp que faltava
        },
      },
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/?message=Cadastro realizado com sucesso! Faça seu login.')
    }
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 space-y-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center">Crie sua Conta no Nexo</h1>
        {/* A função é conectada ao 'onSubmit' e os estados ao 'value' e 'onChange' */}
        <form onSubmit={handleSignUp} className="space-y-4">
          <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} required placeholder="Nome Completo" className="block w-full px-4 py-2.5 text-foreground bg-transparent border border-input rounded-lg transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="E-mail" className="block w-full px-4 py-2.5 text-foreground bg-transparent border border-input rounded-lg transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          <input type="text" value={department} onChange={(e) => setDepartment(e.target.value)} required placeholder="Setor" className="block w-full px-4 py-2.5 text-foreground bg-transparent border border-input rounded-lg transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          <input type="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="WhatsApp (Opcional)" className="block w-full px-4 py-2.5 text-foreground bg-transparent border border-input rounded-lg transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} placeholder="Senha (mínimo 6 caracteres)" className="block w-full px-4 py-2.5 text-foreground bg-transparent border border-input rounded-lg transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
          <hr className="border-gray-300 dark:border-gray-600"/>
          <p className="text-sm text-center text-gray-500">Qual o seu principal ponto de partida/chegada?</p>
          <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} required placeholder="Seu Bairro (Ex: Bairro dos Estados)" className="input-style" />
          <button type="submit" disabled={loading} className="inline-flex items-center justify-center w-full px-6 py-3 font-bold bg-primary text-primary-foreground rounded-lg shadow-sm transition-transform transform hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:pointer-events-none">{loading ? 'Aguarde...' : 'Criar Conta'}</button>
        </form>
        {error && <p className="text-sm text-center text-red-500">{error}</p>}
        <p className="text-sm text-center">Já tem uma conta?{' '}<Link href="/" className="font-medium text-blue-600 hover:underline">Faça login</Link></p>
      </div>
    </main>
  )
}