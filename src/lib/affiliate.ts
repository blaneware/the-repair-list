const MERCHANT_URL = "https://www.sewingpartsonline.com/";

export type AffiliateOffer = {
  merchant: string;
  network: string;
  href: string;
  configured: boolean;
};

export function getAffiliateOffer(): AffiliateOffer {
  const configuredUrl = process.env.SEWING_PARTS_AFFILIATE_URL?.trim() ?? "";
  const usable = configuredUrl.startsWith("https://");
  return {
    merchant: "Sewing Parts Online",
    network: "Awin",
    href: usable ? configuredUrl : MERCHANT_URL,
    configured: usable,
  };
}
