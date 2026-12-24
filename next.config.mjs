/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  async redirects() {
    return [
      { source: '/', destination: '/en', permanent: false },
      { source: '/about', destination: '/en/about', permanent: false },
      { source: '/projects', destination: '/en/projects', permanent: false },
      { source: '/projects/:slug', destination: '/en/projects/:slug', permanent: false },
      { source: '/contact', destination: '/en/contact', permanent: false },
    ];
  },
};

export default nextConfig;
