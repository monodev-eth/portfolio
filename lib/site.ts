/* Canonical origin for absolute URLs (OG tags, RSS, sitemap, JSON-LD). monodev.dev is
   the site's home wherever the build runs, including the IPFS export behind monodev.eth. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://monodev.dev";
