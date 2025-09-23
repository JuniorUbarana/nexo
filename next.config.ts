import type { NextConfig } from 'next'

const config: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ocytifizufkuslhlkmcf.supabase.co', // Vírgula removida daqui, pois não é necessária
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co', // Vírgula removida daqui, pois não é necessária
        port: '',
        pathname: '/**',
      },
    ],
  },
}

module.exports = config