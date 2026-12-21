import type { Metadata } from "next";
import { getAffiliateOffer } from "@/lib/affiliate";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Affiliate disclosure",
  description: "How The Repair List handles the Sewing Parts Online parts recommendation.",
  path: "/disclosure",
});

export default function DisclosurePage() {
  const offer = getAffiliateOffer();
  return (
    <main className="wrap detail prose">
      <p className="kicker">Disclosure</p>
      <h1>Parts links and featured listings</h1>
      <p>
        Shop listings are not paid placements. A shop appears because its repair service was checked
        against a public page.
      </p>
      <p>
        The “Recommended replacement parts” module points to {offer.merchant}. The intended affiliate
        network is {offer.network}.{" "}
        {offer.configured
          ? "The current parts link is an affiliate link, and this site may earn a commission if you buy through it."
          : "The parts link is currently a regular link to the merchant, and this site does not earn a commission from it."}
      </p>
      <p>
        Featured listing requests are collected through the submit form. Sending a request does not
        change a listing or create a paid placement by itself.
      </p>
    </main>
  );
}
