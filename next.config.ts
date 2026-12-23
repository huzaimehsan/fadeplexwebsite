import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
};

export default config;
