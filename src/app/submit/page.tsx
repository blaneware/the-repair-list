import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { pageMetadata } from "@/lib/metadata";
import { getShop } from "@/lib/shops";

export const metadata: Metadata = pageMetadata({
  title: "Submit or claim a repair shop",
  description: "Suggest a sewing machine repair shop, claim a listing, report a closure, or ask about featured placement.",
  path: "/submit",
});

type Props = { searchParams: Promise<{ shop?: string }> };

export default async function SubmitPage({ searchParams }: Props) {
  const { shop: slug } = await searchParams;
  const shop = slug ? getShop(slug) : undefined;

  return (
    <main className="wrap detail">
      <p className="kicker">Keep the list honest</p>
      <h1>Submit or claim a shop</h1>
      <p className="lede">
        Shop owners and customers can suggest a listing, claim one, report a closure, or ask about
        featured placement. Notes are reviewed before the directory changes. Featured placement is
        an inquiry, not an automatic purchase.
      </p>
      <InquiryForm defaultShop={shop?.name ?? ""} />
    </main>
  );
}
