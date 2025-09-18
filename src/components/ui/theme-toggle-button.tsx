'use client'

import { useTheme } from '@/components/providers/theme-provider'
import { Sun, Moon } from 'lucide-react' // Ícones para o botão

export function ThemeToggleButton() {
  const { theme, setTheme } = useTheme()

  // Determina o tema atual, considerando a preferência do sistema
  let currentTheme = theme
  if (theme === 'system') {
    currentTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  const toggleTheme = () => {
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
  }

  // Instale os ícones com: npm install lucide-react
  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900"
      aria-label="Toggle theme"
    >
      {currentTheme === 'dark' ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  )
}