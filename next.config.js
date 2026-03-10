/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'finviz.com' },
    ],
  },
};

module.exports = nextConfig;
