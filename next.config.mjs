/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: true,
  },
  compress: true,
  generateEtags: true,
  productionBrowserSourceMaps: false,
  // Ignore TypeScript build errors
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
