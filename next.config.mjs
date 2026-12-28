const canonicalHost = 'cenkkiran.com';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  async redirects() {
    return [
      {
        source: '/',
        has: [{ type: 'host', value: 'www.cenkkiran.com' }],
        destination: `https://${canonicalHost}/en`,
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.cenkkiran.com' }],
        destination: `https://${canonicalHost}/:path*`,
        permanent: true,
      },
      {
        source: '/',
        has: [{ type: 'host', value: 'kimdir.cenkkiran.com' }],
        destination: `https://${canonicalHost}/en`,
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'kimdir.cenkkiran.com' }],
        destination: `https://${canonicalHost}/:path*`,
        permanent: true,
      },
      { source: '/', destination: '/en', permanent: true },
      { source: '/index.html', destination: '/en', permanent: true },
      { source: '/about', destination: '/en/about', permanent: true },
      { source: '/projects', destination: '/en/projects', permanent: true },
      { source: '/projects/:slug', destination: '/en/projects/:slug', permanent: true },
      { source: '/contact', destination: '/en/contact', permanent: true },
    ];
  },
};

export default nextConfig;
