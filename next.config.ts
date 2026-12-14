import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

export default function nextConfig(phase: string): NextConfig {
  const config: NextConfig = {
    // The gallery serves pre-generated WebP files at these widths.
    images: { deviceSizes: [640, 1120], imageSizes: [] },
    experimental: {
      optimizePackageImports: ['lucide-react', '@radix-ui/react-icons'],
    },
  };

  const isVercel = process.env.VERCEL === '1' && process.env.CF_PAGES !== '1';
  if (phase !== PHASE_DEVELOPMENT_SERVER && !isVercel) {
    return { ...config, output: 'export' };
  }

  // Keep the Next.js server routes available during the Vercel cutover.
  return {
    ...config,
    async redirects() {
      return [
        { source: '/', destination: '/en', permanent: false },
        { source: '/posts/:slug', destination: '/en/posts/:slug', permanent: true },
      ];
    },
    async headers() {
      return [
        {
          source: '/(.*)',
          headers: [
            { key: 'X-Frame-Options', value: 'DENY' },
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
            { key: 'X-DNS-Prefetch-Control', value: 'on' },
          ],
        },
      ];
    },
  };
}
