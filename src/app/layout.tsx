import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Importe os novos componentes
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Header } from "@/components/layout/header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nexo",
  description: "Conectando servidores, otimizando rotas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.className} bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200`}>
        {/* Envolva tudo com o ThemeProvider */}
        <ThemeProvider>
          {/* Adicione o Header */}
          <Header />
          {/* O conteúdo das páginas será renderizado aqui, com um espaçamento para não ficar sob o header */}
          <main className="pt-16">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}