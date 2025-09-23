import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import Image from 'next/image'
import { Logo } from '@/components/ui/logo'
import { LogoutButton } from '@/components/auth/logout-button'
import { ThemeToggleButton } from '@/components/ui/theme-toggle-button'
import { DropdownMenu, DropdownMenuItem } from '@/components/ui/dropdown-menu'

export async function Header() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  let avatarSrc = 'https://placehold.co/40x40/E0E0E0/424242?text=N';

  if (user) {
    const { data: profile } = await supabase.from('profiles').select('avatar_url').eq('id', user.id).single();
    const userAvatarPath = profile?.avatar_url || null;

    // --- LÓGICA CORRIGIDA E ROBUSTA PARA O HEADER ---
    if (userAvatarPath) {
      // Se for um URL completo (dos nossos dados de teste), usa-o diretamente.
      if (userAvatarPath.startsWith('http')) {
        avatarSrc = userAvatarPath;
      } else {
        // Se for um caminho do Supabase, constrói o URL completo.
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
        avatarSrc = `${supabaseUrl}/storage/v1/object/public/avatars/${userAvatarPath}`;
      }
    }
    // Se não houver userAvatarPath, o placeholder definido acima será usado.
    // --- FIM DA LÓGICA CORRIGIDA ---
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center px-3 justify-between">
        <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2">
          {/*
            A CORREÇÃO DEFINITIVA ESTÁ AQUI:
            Passamos a className diretamente para o componente Logo.
            - 'text-foreground' garante que a logo terá a cor principal do texto,
              que já se adapta ao tema claro/escuro.
          */}
          <Logo className="text-foreground" />
          <span className="text-xl font-bold hidden sm:inline">Nexo</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <ThemeToggleButton />
          {user ? (
            <DropdownMenu 
              trigger={
                <button className="rounded-full focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background">
                  <Image 
                    src={avatarSrc} 
                    alt="Seu avatar" 
                    width={32} 
                    height={32} 
                    className="rounded-full" 
                    // CORREÇÃO: Adicionamos 'unoptimized' para o caso de o URL ser um SVG
                    unoptimized 
                  />
                </button>
              }
            >
              <DropdownMenuItem>
                <Link href="/perfil" className="w-full text-left">Meu Perfil</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/matches" className="w-full text-left">Meus Matches</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <LogoutButton />
              </DropdownMenuItem>
            </DropdownMenu>
          ) : (
            <Link href="/" className="text-sm font-medium bg-primary text-primary-foreground px-3 py-1.5 rounded-md hover:opacity-90 transition-opacity">Login</Link>
          )}
        </nav>
      </div>
    </header>
  )
}