import Link from "next/link";
import { SERVICE_LABELS, SPECIALTY_LABELS, STATUS_LABELS } from "@/lib/labels";
import { locationLine } from "@/lib/shops";
import type { Shop } from "@/lib/types";

export function ShopCard({ shop }: { shop: Shop }) {
  return (
    <li className="shop-row">
      <div>
        <h2>
          <Link className="title" href={`/shops/${shop.slug}`}>
            {shop.name}
          </Link>
        </h2>
        <p className="place">{locationLine(shop)}</p>
        <p className="summary">{shop.summary}</p>
        <div className="tag-row">
          {shop.services.map((service) => (
            <span className="tag" key={service}>
              {SERVICE_LABELS[service]}
            </span>
          ))}
          {shop.specialties.map((specialty) => (
            <span className="tag" key={specialty}>
              {SPECIALTY_LABELS[specialty]}
            </span>
          ))}
        </div>
      </div>
      <div>
        <p className={`meta-line status-${shop.status}`}>{STATUS_LABELS[shop.status]}</p>
        <p className="meta-line">Last verified {shop.lastVerified}</p>
        <p className="meta-line">
          {shop.brands.length > 0 ? shop.brands.join(" · ") : "Brand list not published"}
        </p>
      </div>
    </li>
  );
}
