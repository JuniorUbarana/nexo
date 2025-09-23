import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { EditProfileForm } from '@/components/perfil/edit-profile-form'
import { ProfileView } from '@/components/perfil/profile-view'

export default async function PerfilPage({
  searchParams,
}: {
  searchParams: { edit?: string }
}) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    redirect('/')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (!profile) {
    redirect('/dashboard?error=ProfileNotFound')
  }

  const isEditing = searchParams.edit === 'true'

  return (
    <div className="container max-w-2xl mx-auto px-4 py-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Meu Perfil</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          {isEditing 
            ? 'Faça as alterações e salve o seu perfil.' 
            : 'Visualize os seus dados ou inicie a edição.'}
        </p>

        {isEditing 
          ? <EditProfileForm profile={profile} /> 
          : <ProfileView profile={profile} />}
      </div>
    </div>
  )
}