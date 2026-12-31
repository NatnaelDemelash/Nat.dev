import type { NextConfig } from "next";

// Cloudflare Pages sets CF_PAGES=1 and serves plain files from dist/.
// Everywhere else (Vercel, local) the normal Next.js build is used.
const nextConfig: NextConfig = process.env.CF_PAGES
  ? { output: "export", distDir: "dist", images: { unoptimized: true } }
  : {};

export default nextConfig;
