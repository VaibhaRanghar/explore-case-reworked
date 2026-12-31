import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["busload-onward-operative.ngrok-free.dev", "*.ngrok-free.dev"],
  async redirects() {
    return [
      {
        source: "/chardham-yatra",
        destination: "/chardham-yatra-service-in-uttarakhand",
        permanent: true,
      },
      {
        source: "/triyuginarayan-destination-wedding",
        destination: "/triyuginarayan-destination-wedding-planner-uttarakhand",
        permanent: true,
      },
    ];
  },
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
