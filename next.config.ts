import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/audio/installations/tranquility.flac",
        destination: "/audio/installations/serenity.flac",
        permanent: true
      },
      {
        source: "/film-music",
        destination: "/work",
        permanent: true
      },
      {
        source: "/s-projects-basic",
        destination: "/",
        permanent: true
      }
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**"
      }
    ]
  }
};

export default nextConfig;
