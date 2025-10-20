import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    async headers() {
        return [
            {
                source: "/file/:path*",
                headers: [
                    {
                        key: "Content-Type",
                        value: "application/pdf",
                    },
                ],
            },
        ];
    },
    webpack: (config) => {
        config.resolve.alias.canvas = false;
        return config;
    },
};

export default nextConfig;
