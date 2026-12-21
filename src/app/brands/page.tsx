import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getBrandsWithShops } from "@/lib/shops";

export const metadata: Metadata = pageMetadata({
  title: "Sewing machine repair by brand",
  description: "Find repair shops that name Singer, Bernina, Brother, Janome, and other brands on their own pages.",
  path: "/brands",
});

export default function BrandsPage() {
  const brands = getBrandsWithShops();
  return (
    <main className="wrap detail">
      <p className="kicker">Brand pages</p>
      <h1>Shops by brand serviced</h1>
      <p className="lede">
        A shop appears here only when its own pages name that brand. Shops that say “all brands”
        without naming one are still in the main directory.
      </p>
      <ul className="brand-grid">
        {brands.map((brand) => (
          <li key={brand.slug}>
            <Link href={`/brands/${brand.slug}`}>
              {brand.name}
              <span className="meta-line"> · {brand.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
