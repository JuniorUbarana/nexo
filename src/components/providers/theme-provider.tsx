'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

// Define o tipo para o contexto do tema
type ThemeContextType = {
  theme: string
  setTheme: (theme: string) => void
}

// Cria o contexto com um valor padrão
const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

// Componente Provider que irá envolver nossa aplicação
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState('system') // 'light', 'dark', ou 'system'

  useEffect(() => {
    const storedTheme = localStorage.getItem('nexo-theme') || 'system'
    setTheme(storedTheme)
  }, [])

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove('light', 'dark')

    let systemTheme = 'light'
    if (theme === 'system') {
      systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }

    const currentTheme = theme === 'system' ? systemTheme : theme
    root.classList.add(currentTheme)
    
    localStorage.setItem('nexo-theme', theme)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// Hook customizado para usar o contexto do tema facilmente
export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}