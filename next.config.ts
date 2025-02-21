import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    env: {
        MONGODB_URI: process.env.MONGODB_URI, // 環境変数を追加
    },
};

export default nextConfig;
