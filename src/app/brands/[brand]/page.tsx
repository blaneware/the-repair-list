import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DirectoryBrowser } from "@/components/DirectoryBrowser";
import { DEFAULT_DESCRIPTION, pageMetadata } from "@/lib/metadata";
import { getBrandBySlug, getBrandsWithShops } from "@/lib/shops";

type Props = { params: Promise<{ brand: string }> };

export function generateStaticParams() {
  return getBrandsWithShops().map((brand) => ({ brand: brand.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand } = await params;
  const match = getBrandBySlug(brand);
  if (!match) {
    return pageMetadata({
      title: "Brand not found",
      description: DEFAULT_DESCRIPTION,
      path: `/brands/${brand}`,
    });
  }
  return pageMetadata({
    title: `${match.name} sewing machine repair`,
    description: `US repair shops that list ${match.name} service on their own websites.`,
    path: `/brands/${match.slug}`,
  });
}

export default async function BrandPage({ params }: Props) {
  const { brand } = await params;
  const match = getBrandBySlug(brand);
  if (!match) notFound();

  return (
    <main className="wrap detail">
      <p className="kicker">Brand</p>
      <h1>{match.name} repair shops</h1>
      <p className="lede">
        {match.shops.length} {match.shops.length === 1 ? "shop names" : "shops name"} {match.name} on
        the pages checked for this directory.
      </p>
      <DirectoryBrowser shops={match.shops} initialBrand={match.name} />
    </main>
  );
}
