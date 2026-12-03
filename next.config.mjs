/** @type {import('next').NextConfig} */
const nextConfig = process.env.CF_PAGES === '1' ? {
  output: 'export',
  images: { unoptimized: true },
} : {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ]
  },
}

export default nextConfig
