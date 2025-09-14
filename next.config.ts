import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "i.scdn.co", // Spotify CDN
      "images.unsplash.com", // Unsplash
    ],// allow Unsplash
  },
};

export default nextConfig;
