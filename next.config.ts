import type { NextConfig } from 'next'

const config: NextConfig = {
  // A configuração de imagens com a "lista VIP" de domínios
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        // O hostname do seu Supabase Storage, copiado do erro
        hostname: 'ocytifizufkuslhlkmcf.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        // O hostname que usamos para os avatares de teste
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

module.exports = config