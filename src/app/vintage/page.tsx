import type { Metadata } from "next";
import { DirectoryBrowser } from "@/components/DirectoryBrowser";
import { pageMetadata } from "@/lib/metadata";
import { getVintageShops } from "@/lib/shops";

export const metadata: Metadata = pageMetadata({
  title: "Vintage sewing machine repair",
  description: "US shops that say they work on vintage, antique, or heirloom sewing machines.",
  path: "/vintage",
});

export default function VintagePage() {
  const shops = getVintageShops();
  return (
    <main className="wrap detail">
      <p className="kicker">Older machines</p>
      <h1>Vintage and antique repair</h1>
      <p className="lede">
        Shops on this page say they work on vintage, antique, heirloom, or older named models.
        Parts for older machines can be scarce, so ask before you travel.
      </p>
      <DirectoryBrowser shops={shops} initialSpecialty="vintage" />
    </main>
  );
}
