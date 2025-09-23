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
    const { data: profile } = await supabase
      .from('profiles')
      .select('avatar_url')
      .eq('id', user.id)
      .single();

    const userAvatarPath = profile?.avatar_url;

    if (userAvatarPath) {
      if (userAvatarPath.startsWith('http')) {
        avatarSrc = userAvatarPath;
      } else {
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
        avatarSrc = `${supabaseUrl}/storage/v1/object/public/avatars/${userAvatarPath}`;
      }
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2">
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