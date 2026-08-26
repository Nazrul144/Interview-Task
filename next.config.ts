import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "airplane.ictbangladesh.bd",
      },
    ],
  },
};

export default nextConfig;
