// src/app/dashboard/page.tsx
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { UserCard } from '@/components/users/user-card'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  // Busca todos os perfis, EXCETO o do próprio usuário logado
  const { data: profiles, error } = await supabase
    .from('profiles')
    .select('*')
    .neq('id', user.id)

  if (error) {
    console.error("Erro ao buscar perfis:", error)
    return <p className="text-center text-red-500">Não foi possível carregar os perfis.</p>
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold tracking-tight">Conecte-se com Colegas</h1>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
          Encontre servidores com rotas compatíveis e inicie uma conexão.
        </p>
      </div>

      {profiles && profiles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {profiles.map((profile) => (
            <UserCard key={profile.id} profile={profile} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">Nenhum outro servidor encontrado.</p>
      )}
    </div>
  )
}