const BASE_PATH = "/home";

function withProtocol(value: string) {
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

export function getSiteBaseUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
    || process.env.VERCEL_URL?.trim();
  const origin = withProtocol(vercelUrl || configuredUrl || "http://localhost:3100")
    .replace(/\/+$/, "")
    .replace(/\/home$/, "");

  return `${origin}${BASE_PATH}`;
}
