import { getAffiliateOffer } from "@/lib/affiliate";

export function PartsModule() {
  const offer = getAffiliateOffer();
  return (
    <aside className="panel" aria-labelledby="parts-heading">
      <p className="kicker">Recommended replacement parts</p>
      <h2 id="parts-heading">Need a part while you wait?</h2>
      <p>
        Needles, bobbins, feet, and oil are easier to match when you know the machine model.
        Sewing Parts Online carries parts for many home machines.
      </p>
      <p>
        <a className="button secondary" href={offer.href} rel={offer.configured ? "sponsored noopener noreferrer" : "noopener noreferrer"}>
          Shop Sewing Parts Online
        </a>
      </p>
      <p className="meta-line">
        {offer.configured
          ? `Affiliate link. We may earn a commission if you buy through this ${offer.merchant} link. Shop listings are separate from this recommendation.`
          : `This is a regular link to ${offer.merchant}. It is not an affiliate link yet, so this site does not earn a commission from it.`}
      </p>
    </aside>
  );
}
