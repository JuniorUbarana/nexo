'use client'

import * as React from 'react'
import { ThemeProvider as NextThemesProvider } from 'next-themes'
// CORREÇÃO DEFINITIVA: Importamos os tipos diretamente do pacote principal 'next-themes',
// que é a forma robusta e oficial, em vez de um caminho interno.
import { type ThemeProviderProps } from 'next-themes'

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}