'use client'

const BASE_PATH = "/itech27";

// Serve images directly from /public (no optimizer) while keeping the basePath.
// next/image does not prefix basePath for local src when images are unoptimized,
// which caused 404s like /external-links-banner.jpg instead of /itech27/external-links-banner.jpg.
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("/") && !src.startsWith("//") && !src.startsWith(`${BASE_PATH}/`)) {
    return `${BASE_PATH}${src}?w=${width}`;
  }
  return src;
}
