import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.1.147", "192.168.1.70", "192.168.1.68"],
  images: {
    remotePatterns: [],
  },
};

export default withNextIntl(nextConfig);
