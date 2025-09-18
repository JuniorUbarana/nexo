'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

// Componente SVG para o ícone do carro, para dar um toque visual
const CarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><path d="M7 17h10"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>
    </svg>
);

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const supabase = createClient()

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setMessage('')
    setError('')

    // Validação simples para e-mail institucional (exemplo genérico)
    // Você pode tornar essa regra mais específica para o seu órgão
    const corporateDomain = ".gov.br" 
    if (!email.endsWith(corporateDomain)) {
        setError(`Acesso restrito. Use um e-mail institucional (final ${corporateDomain}).`);
        setLoading(false);
        return;
    }

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        // ESSENCIAL: A URL para onde o usuário será redirecionado após clicar no link mágico
        emailRedirectTo: `${location.origin}/auth/callback`,
      },
    })

    if (error) {
      setError('Falha ao enviar o link. Verifique o e-mail e tente novamente.')
      console.error('Supabase error:', error.message)
    } else {
      setMessage('Link de acesso enviado! Verifique sua caixa de entrada e spam.')
      setEmail('');
    }
    setLoading(false)
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
        <div className="w-full max-w-sm mx-auto p-8 space-y-6 bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-700">
            <Link href="/" aria-label="Voltar para a página inicial" className="absolute top-4 left-4 text-gray-400 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
            </Link>

            <div className="text-center space-y-3">
                <div className="inline-block p-3 bg-blue-600 bg-opacity-80 rounded-full"><CarIcon /></div>
                <h1 className="text-3xl font-bold text-white tracking-tight">Acessar Nexo</h1>
                <p className="text-gray-300">Use seu e-mail institucional para entrar.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
                <div>
                    <label htmlFor="email" className="sr-only">Email</label>
                    <input 
                        id="email" 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                        placeholder="seu-email@institucional.gov.br" 
                        className="w-full px-4 py-3 text-white bg-gray-700 border border-gray-600 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors" />
                </div>
                <button 
                    type="submit" 
                    disabled={loading || !!message} 
                    className="w-full px-4 py-3 font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed">
                    {loading ? 'Enviando...' : 'Receber link de acesso'}
                </button>
            </form>

            <div className="text-center h-6">
              {error && <p className="text-sm font-medium text-red-400">{error}</p>}
              {message && <p className="text-sm font-medium text-green-400">{message}</p>}
            </div>
        </div>
    </main>
  )
}