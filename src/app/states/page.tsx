import type { Metadata } from "next";
import Link from "next/link";
import { stateName } from "@/lib/labels";
import { pageMetadata } from "@/lib/metadata";
import { getStatesWithShops } from "@/lib/shops";

export const metadata: Metadata = pageMetadata({
  title: "Sewing machine repair by state",
  description: "Browse verified US sewing machine repair shops by state.",
  path: "/states",
});

export default function StatesPage() {
  const states = getStatesWithShops();
  return (
    <main className="wrap detail">
      <p className="kicker">State pages</p>
      <h1>Repair shops by state</h1>
      <p className="lede">
        These pages list shops whose own websites were checked for this directory. States without a
        verified listing are omitted until a shop is added.
      </p>
      <ul className="state-grid">
        {states.map((state) => (
          <li key={state.code}>
            <Link href={`/states/${state.slug}`}>
              {stateName(state.code)}
              <span className="meta-line"> · {state.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
