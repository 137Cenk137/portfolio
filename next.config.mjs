const canonicalHost = 'cenkkiran.com';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  async headers() {
    return [
      {
        // Versioned folder: bump the version in public/models when assets change.
        source: '/models/v2/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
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
      { source: '/services', destination: '/en/services', permanent: true },
      { source: '/contact', destination: '/en/contact', permanent: true },
    ];
  },
};

export default nextConfig;
