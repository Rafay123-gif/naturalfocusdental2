/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  reactStrictMode: false,
  allowedDevOrigins: [
    'ais-dev-nyegtxmp6xsm22scqxtq4c-972208644546.asia-southeast1.run.app',
    'ais-pre-nyegtxmp6xsm22scqxtq4c-972208644546.asia-southeast1.run.app',
    '*.asia-southeast1.run.app',
    '**.run.app',
    'localhost',
    '127.0.0.1',
  ],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
