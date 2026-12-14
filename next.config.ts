import type { NextConfig } from "next";

const remotePatterns: NonNullable<NonNullable<NextConfig["images"]>["remotePatterns"]> = [
  { protocol: "https", hostname: "images.unsplash.com" },
];

try {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (supabaseUrl) {
    const projectUrl = new URL(supabaseUrl);
    remotePatterns.push({ protocol: "https", hostname: projectUrl.hostname, pathname: "/storage/v1/object/public/**" });
  }
} catch {
  // Invalid optional URL: keep the default image hosts and let runtime config report the issue.
}

const nextConfig: NextConfig = {
  basePath: "/itech27",
  trailingSlash: true,
  output: "standalone",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    remotePatterns,
  },
};

export default nextConfig;
