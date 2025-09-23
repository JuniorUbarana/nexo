// src/app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer' // Importamos o Footer

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Nexo - Caronas TRE-PB',
  description: 'Sua plataforma de caronas do TRE-PB',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen flex flex-col bg-background`}>
        <ThemeProvider
          defaultTheme="system"
          storageKey="nexo-ui-theme"
          >
          <Header />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}