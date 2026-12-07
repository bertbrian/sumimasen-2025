import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old pages folded into the one-page showcase.
  async redirects() {
    return [
      { source: "/aboutus", destination: "/#about", permanent: true },
      { source: "/products", destination: "/#products", permanent: true },
      { source: "/certification", destination: "/#why", permanent: true },
    ];
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "csggrbzsvonmdnfyvcmv.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/product-images/**",
        search: "",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        port: "",
        pathname: "/*/**",
      },
    ],
  },
};

export default nextConfig;
