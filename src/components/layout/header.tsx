import Link from 'next/link'
import { ThemeToggleButton } from '@/components/ui/theme-toggle-button'

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Nexo
        </Link>
        <nav className="flex items-center gap-4">
          <ThemeToggleButton />
          {/* Futuramente, aqui podem entrar links de navegação ou o perfil do usuário */}
        </nav>
      </div>
    </header>
  )
}