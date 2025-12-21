/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // Configuración de Turbopack (Next.js 16+)
  turbopack: {},
  // Mantener webpack para compatibilidad si se usa --webpack flag
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      };
    }
    return config;
  },
};

module.exports = nextConfig;

