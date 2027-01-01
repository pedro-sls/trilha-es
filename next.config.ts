import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is generated at build time, so hosting needs no server.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Each worker takes about 500 MB. The default, one per core, exhausts the
  // memory of an ordinary computer.
  experimental: { cpus: 3 },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
