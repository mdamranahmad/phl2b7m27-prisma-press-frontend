import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    cacheComponents: true,
    images: {
        remotePatterns: [
            { hostname: "bernardmarr.com" },
            { hostname: "static.vecteezy.com" },
            { hostname: "thumbs.dreamstime.com" },
            { hostname: "images.unsplash.com" },
            {
                hostname: "example.com",
            },
            {
                hostname: "via.placeholder.com",
            },
        ],
    },
};

export default nextConfig;
