import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@majornutcracker/design-system-core",
    "@majornutcracker/design-system-react",
  ],
};

export default nextConfig;
