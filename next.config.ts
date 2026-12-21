import type { NextConfig } from "next";

const config: NextConfig = {
  trailingSlash: true,
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [{ source: "/", destination: "/en/", permanent: false }];
  },
};

export default config;
