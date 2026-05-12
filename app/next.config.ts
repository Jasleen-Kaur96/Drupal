import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'encrypted-tbn0.gstatic.com',
        pathname: '/images',
        port: '',
      },
      {
        protocol: 'https',
        hostname: 'ssl.cdn-redfin.com',
        pathname: '/photo/45/**',
        port: '',
      },
      {
        protocol: 'https',
        hostname: 'media.istockphoto.com',
        pathname: '/id/1165384568/photo/**',
        port: '',
      },
      {
        protocol: 'http',
        hostname: 'drupal-decoupled.ddev.site',
        pathname: '/sites/default/**',
        port: '',
      }
    ]
  }
};

export default nextConfig;