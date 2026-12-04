import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    // Image tools post a base64 data URI of a photo to a server action.
    // The Next.js default is 1 MB, which silently rejects ordinary photos.
    serverActions: {
      bodySizeLimit: '4mb',
    },
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'placehold.co', port: '', pathname: '/**' },
      { protocol: 'https', hostname: 'images.unsplash.com', port: '', pathname: '/**' },
      { protocol: 'https', hostname: 'pbs.twimg.com', port: '', pathname: '/**' },
      { protocol: 'https', hostname: 'www.google.com', port: '', pathname: '/**' },
    ],
  },
  serverExternalPackages: ['@opentelemetry/sdk-node', '@opentelemetry/exporter-jaeger', 'genkit', '@genkit-ai/core'],
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        '@opentelemetry/exporter-jaeger': false,
      };
    }
    return config;
  },
};

export default nextConfig;
