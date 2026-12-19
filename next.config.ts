import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["busload-onward-operative.ngrok-free.dev", "*.ngrok-free.dev"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
