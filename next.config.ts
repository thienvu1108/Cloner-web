import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // The CMS reads content/*.json with fs at runtime (the admin dashboard) as
  // well as at build time, so the directory has to be traced into the bundle.
  outputFileTracingIncludes: {
    "/**": ["./content/**/*"],
  },
};

export default nextConfig;
