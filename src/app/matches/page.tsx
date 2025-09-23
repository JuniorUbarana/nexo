import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { ConnectionRequestCard } from '@/components/connections/connection-request-card'
import { type Profile } from '@/types' // Importamos o nosso tipo de Perfil

// CORREÇÃO: Criamos um tipo específico para os nossos "matches ativos".
// Ele descreve um objeto de conexão que inclui os perfis completos dos dois utilizadores.
type ActiveMatchType = {
  id: number;
  user1: Profile;
  user2: Profile;
}

export default async function MatchesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  // CORREÇÃO: Removemos a variável 'requestsError' não utilizada.
  const { data: requests } = await supabase
    .from('connections')
    .select(`*, profiles:user_id (*)`)
    .eq('matched_user_id', user.id)
    .eq('status', 'pending')

  // CORREÇÃO: Removemos a variável 'matchesError' não utilizada.
  const { data: activeMatches } = await supabase
    .from('connections')
    .select(`*, user1:user_id(*), user2:matched_user_id(*)`)
    .eq('status', 'accepted')
    .or(`user_id.eq.${user.id},matched_user_id.eq.${user.id}`)

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight">Meus Matches</h1>
        <p className="mt-2 text-lg text-foreground/70">
          Gira os seus pedidos de conexão e veja os seus matches ativos.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Pedidos Pendentes</h2>
        {requests && requests.length > 0 ? (
          <div className="space-y-4">
            {requests.map((request) => (
              request.profiles && <ConnectionRequestCard key={request.id} request={{...request, profiles: Array.isArray(request.profiles) ? request.profiles[0] : request.profiles }} />
            ))}
          </div>
        ) : (
          <p className="text-foreground/60">Não tem pedidos de conexão pendentes.</p>
        )}
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Conexões Ativas</h2>
        {activeMatches && activeMatches.length > 0 ? (
          <div className="space-y-4">
            {/* CORREÇÃO: Usamos o nosso novo tipo 'ActiveMatchType' para garantir a segurança. */}
            {(activeMatches as ActiveMatchType[]).map((match) => {
               const otherUser = match.user1.id === user.id ? match.user2 : match.user1;
               return (
                 <div key={match.id} className="bg-background rounded-lg border p-4">
                   <p>Você tem um match com <strong>{otherUser.full_name}</strong>.</p>
                 </div>
               )
            })}
          </div>
        ) : (
          <p className="text-foreground/60">Ainda não tem conexões ativas.</p>
        )}
      </section>
    </div>
  )
}