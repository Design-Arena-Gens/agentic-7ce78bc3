/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // App Router is default in Next 14; this keeps intent explicit.
  experimental: {
    appDir: true
  }
};

export default nextConfig;

