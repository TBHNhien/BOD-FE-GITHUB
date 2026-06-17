import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin()

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  cleanDistDir: true,
  reactStrictMode: true,
  swcMinify: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '', 
        pathname: '/**', 
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: "https",
        hostname: "mebifarmdcontent.blob.core.windows.net",
        pathname: "/**",
      },
      {
        protocol: 'https',
        hostname: 'dev-be-farm.mebisoft.vn',
        pathname: '/api/v1/files/**',
      },
      {
        protocol: "https",
        hostname: "demo-api.mebifarm.vn",
      },
      {
        protocol: "https",
        hostname: "api-mebifarm.mebisoft.vn",
      },
      {
        protocol: 'https',
        hostname: 'platform-lookaside.fbsbx.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.fbcdn.net',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.xx.fbcdn.net',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.fbsbx.com',
        port: '',
        pathname: '/**',
      },
    ]
  }
}

export default withNextIntl(nextConfig)
