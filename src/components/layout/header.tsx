import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Logo } from '@/components/ui/logo'
import { LogoutButton } from '@/components/auth/logout-button'
import Image from 'next/image'

import { ThemeToggleButton } from '@/components/ui/theme-toggle-button'

// ... (função getPublicAvatarUrl permanece a mesma)
function getPublicAvatarUrl(avatarPath: string | null): string {
    const placeholderAvatar = 'https://placehold.co/40x40/E0E0E0/424242?text=N';
    if (!avatarPath) return placeholderAvatar;
    const supabaseUrl = process.env.NEXT_PUBLIC_supabase_URL!;
    const cleanAvatarPath = avatarPath.startsWith('/') ? avatarPath.substring(1) : avatarPath;
    return `${supabaseUrl}/storage/v1/object/public/avatars/${cleanAvatarPath}`;
}


export async function Header() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  // ... (lógica de buscar perfil e avatarSrc permanece a mesma)
  let avatarSrc = 'https://placehold.co/40x40/E0E0E0/424242?text=N';
  if (user) {
    const { data: profile } = await supabase.from('profiles').select('avatar_url').eq('id', user.id).single();
    avatarSrc = getPublicAvatarUrl(profile?.avatar_url || null);
  }

  return (
    // CORREÇÃO DE COR E ESTILO:
    // Adicionamos as cores diretamente e garantimos que o texto tenha contraste.
    <header className="sticky top-0 z-50 w-full border-b border-emerald-400/50 dark:border-border/40 bg-slate-300 dark:bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-slate-300/60 dark:supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2">
          <Logo className="text-slate-950 dark:text-slate-600" />
          <span className="text-xl font-bold text-slate-950 dark:text-white hidden sm:inline">
            Nexo
          </span>
        </Link>
        <nav className="flex items-center gap-4">
          <ThemeToggleButton />
          {/* ... (lógica de exibir login/logout permanece a mesma) */}
          {user ? (
            <>
              <Link href="/perfil">
                <Image src={avatarSrc} alt="Seu avatar" width={32} height={32} className="rounded-full" />
              </Link>
              <LogoutButton />
            </>
          ) : (
            <Link href="/" className="text-sm font-medium bg-primary text-primary-foreground px-3 py-1.5 rounded-md hover:opacity-90 transition-opacity">Login</Link>
          )}
        </nav>
      </div>
    </header>
  )
}