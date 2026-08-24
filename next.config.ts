import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Pages packaging step adds the repository path after static export.
  output: "export",
  trailingSlash: false,
};

export default nextConfig;
