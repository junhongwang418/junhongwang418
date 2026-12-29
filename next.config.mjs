/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/stealth-startup",
        destination: "/fadeaway",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
