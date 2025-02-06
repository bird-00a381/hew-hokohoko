import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;

module.exports = {
    experimental: {
        turbo: false, // Turbopackを無効にする
    },
};