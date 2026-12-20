export const SITE_NAME = "The Repair List";
export const SITE_TAGLINE = "US sewing machine and vintage repair shops";

export function siteUrl(): string {
  const configured = process.env.SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");
  return "http://127.0.0.1:3000";
}
