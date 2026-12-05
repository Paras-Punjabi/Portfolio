/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    outputFileTracingIncludes: {
      "/api/chat": ["./src/utils/context.txt"],
    },
  },
};

export default nextConfig;
