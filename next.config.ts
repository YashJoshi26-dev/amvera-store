import type { NextConfig } from "next";

const API_URL = process.env.API_URL ?? "http://127.0.0.1:5000/api";
const CLOUD = process.env.CLOUDINARY_CLOUD_NAME;

const nextConfig: NextConfig = {
  // Cache Components ke saath har server fetch ko Suspense/"use cache" chahiye; yahan zaroorat nahi.
  cacheComponents: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: CLOUD ? `/${CLOUD}/**` : "/**",
      },
    ],
  },
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${API_URL}/:path*` }];
  },
};

export default nextConfig;