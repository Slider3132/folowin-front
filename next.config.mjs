import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Оптимизация для быстрой навигации
  experimental: {
    optimizePackageImports: [
      '@tanstack/react-query',
      'framer-motion',
      'react-icons',
      'lodash',
      '@floating-ui/react',
      'react-hook-form',
      'zod',
    ],
    // Турбопак для ускорения сборки
    turbo: {
      resolveExtensions: ['.tsx', '.ts', '.jsx', '.js', '.mjs', '.json'],
    },
  },
  // Оптимизация импортов lodash
  modularizeImports: {
    lodash: {
      transform: 'lodash/{{member}}',
    },
    'react-icons': {
      transform: 'react-icons/{{member}}',
    },
  },
  // Оптимизация production build
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

};

export default withNextIntl(nextConfig);
