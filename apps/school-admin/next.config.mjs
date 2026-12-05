/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@student-care/shared-ui', '@student-care/design-tokens', '@student-care/shared-types'],
};

export default nextConfig;

