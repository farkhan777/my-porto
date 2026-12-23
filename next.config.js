/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: '/articles', destination: '/', permanent: false }]
  },
}

module.exports = nextConfig
