/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
  },
  // Enable static export for better crawling if needed
  // output: 'export',
};

module.exports = nextConfig;
