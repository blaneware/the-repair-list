import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DirectoryBrowser } from "@/components/DirectoryBrowser";
import { stateName } from "@/lib/labels";
import { getStateBySlug, getStatesWithShops } from "@/lib/shops";

type Props = { params: Promise<{ state: string }> };

export function generateStaticParams() {
  return getStatesWithShops().map((state) => ({ state: state.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params;
  const match = getStateBySlug(state);
  if (!match) return { title: "State not found" };
  const name = stateName(match.code);
  return {
    title: `Sewing machine repair in ${name}`,
    description: `Sewing machine and vintage repair shops in ${name}, including mail-in options where shops publish them.`,
    alternates: { canonical: `/states/${match.slug}` },
  };
}

export default async function StatePage({ params }: Props) {
  const { state } = await params;
  const match = getStateBySlug(state);
  if (!match) notFound();
  const name = stateName(match.code);

  return (
    <main className="wrap detail">
      <p className="kicker">{name}</p>
      <h1>Sewing machine repair in {name}</h1>
      <p className="lede">
        {match.shops.length} verified {match.shops.length === 1 ? "listing" : "listings"} in {name}.
        Confirm hours and intake with the shop before you go.
      </p>
      <DirectoryBrowser shops={match.shops} initialState={match.code} />
    </main>
  );
}
