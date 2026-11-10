/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  optimizeFonts: false,
  transpilePackages: ['@student-care/shared-ui', '@student-care/design-tokens', '@student-care/shared-types'],
};

export default nextConfig;

