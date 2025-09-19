// src/components/auth/login-form.tsx
'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

export function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  
  const router = useRouter()
  const searchParams = useSearchParams()
  const supabase = createClient()

  useEffect(() => {
    const successMessage = searchParams.get('message')
    if (successMessage) {
      setMessage(successMessage)
    }
  }, [searchParams])

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setError(null)
    setMessage(null)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError('E-mail ou senha inválidos.')
      setLoading(false)
    } else {
      router.push('/dashboard')
      router.refresh()
    }
  }

  return (
    <div className="w-full max-w-sm">
      <div className="text-left mb-8">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
          Acessar sua conta
        </h2>

      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label htmlFor="email" className="sr-only">Email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="E-mail" className="block w-full px-4 py-2.5 text-foreground bg-transparent border border-input rounded-lg transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
        </div>
        <div>
          <label htmlFor="password" className="sr-only">Senha</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="Senha" className="block w-full px-4 py-2.5 text-foreground bg-transparent border border-input rounded-lg transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background" />
        </div>
        <button type="submit" disabled={loading} className="inline-flex items-center justify-center w-full px-6 py-3 font-bold bg-primary text-primary-foreground rounded-lg shadow-sm transition-transform transform hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:pointer-events-none">
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <div className="mt-4 text-center text-sm h-5">
        {error && <p className="font-medium text-red-500">{error}</p>}
        {message && <p className="font-medium text-green-600">{message}</p>}
      </div>
      
      <p className="mt-6 text-sm text-center text-gray-500 dark:text-gray-400">
        Não tem uma conta?{' '}
        <Link href="/cadastro" className="font-medium text-primary hover:underline">
          Cadastre-se aqui!
        </Link>
      </p>
    </div>
  )
}