/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['image.pollinations.ai', 'imgix.cosmicjs.com', 'cdn.cosmicjs.com'],
  },
}

module.exports = nextConfig