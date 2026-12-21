import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // On Linux/Vercel, keep native/socket DB packages external.
  // On Windows (especially OneDrive), Turbopack fails creating junction points (os error 5).
  serverExternalPackages:
    process.platform === "win32" ? [] : ["@neondatabase/serverless", "ws"],
};

export default nextConfig;
