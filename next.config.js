/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,

  // Optimizaciones para desarrollo más rápido
  experimental: {
    // Usar el compilador optimizado de Next.js
    optimizePackageImports: ["lucide-react", "@supabase/supabase-js"],

    // Configuración de Turbopack (más rápido que Webpack)
    turbo: {
      resolveAlias: {
        // Alias para resolver módulos más rápido
        "@": "./src",
      },
      resolveExtensions: [".tsx", ".ts", ".jsx", ".js", ".json"],
    },
  },

  // Reducir el tiempo de compilación
  swcMinify: true,

  // Configuración de imágenes (si usas next/image)
  images: {
    domains: ["vcookbbebnfalcenwkdk.supabase.co"],
    unoptimized: true, // Más rápido en dev, optimiza en build
  },

  // Transpilar módulos específicos si es necesario
  transpilePackages: ["jspdf", "jspdf-autotable"],
};

module.exports = nextConfig;
