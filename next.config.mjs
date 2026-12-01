/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    return [
      {
        source: "/og/:slug([a-z0-9-]+)",
        destination: "/og/v2/:slug.png",
        permanent: true,
      },
      {
        source: "/writing/ztap-restart-continuity",
        destination: "/writing/ztap-native-policy-persistent-enforcement",
        permanent: true,
      },
      {
        source: "/writing/ztap-with-a-smaller-surface",
        destination: "/writing/ztap-native-policy-persistent-enforcement",
        permanent: true,
      },
    ];
  },
  compiler: {
    // Remove console logs in production
    removeConsole: process.env.NODE_ENV === "production",
  },
  // Next.js 16 uses Turbopack by default
  turbopack: {
    root: process.cwd(),
  },
  // Power optimizations
  poweredByHeader: false,
};

export default nextConfig;
