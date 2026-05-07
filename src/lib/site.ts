export const siteConfig = {
  name: "DevUtility",
  shortName: "DevUtility",
  description:
    "Private, browser-based developer tools for JSON, encoding, tokens, regex, CSS, HTTP, timestamps, and launch checklists.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://devutility.vercel.app",
  email: "hello@devutility.dev",
};

export function absoluteUrl(path: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url.replace(/\/$/, "")}${normalizedPath}`;
}

export function normalizeTitle(title: string) {
  return `${title} | ${siteConfig.name}`;
}
