import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // The guide used to live at /docs
  redirects: async () => [{ source: '/docs/:path*', destination: '/guide/:path*', permanent: true }],
};

export default withMDX(config);
