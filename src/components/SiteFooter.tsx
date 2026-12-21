import Link from "next/link";
import { getDataset } from "@/lib/shops";

export function SiteFooter() {
  const data = getDataset();
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <p>
          Listings checked {data.updated}. Call before you travel or ship a machine.
        </p>
        <p>
          <Link href="/about">How listings are checked</Link>
          {" · "}
          <Link href="/disclosure">Affiliate disclosure</Link>
          {" · "}
          <Link href="/submit">Claim or correct a listing</Link>
          {" · "}
          <a href="mailto:bwareracing@gmail.com?subject=Featured%20Shop%20on%20The%20Repair%20List">
            Feature Your Shop
          </a>
        </p>
      </div>
    </footer>
  );
}
