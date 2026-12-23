import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { getDataset, getShops } from "@/lib/shops";

export const metadata: Metadata = pageMetadata({
  title: "How listings are checked",
  description: "How The Repair List verifies sewing machine repair shops and what the status labels mean.",
  path: "/about",
});

export default function AboutPage() {
  const data = getDataset();
  const shops = getShops();
  return (
    <main className="wrap detail prose">
      <p className="kicker">About the list</p>
      <h1>How listings are checked</h1>
      <p>
        This directory lists {shops.length} shops. Each one was checked against its own
        website. Most listings were checked on 2026-12-20; shops added later were checked on{" "}
        {data.updated}. Phone numbers, addresses, and policies are included only when
        those pages published them. Missing details say “not listed.”
      </p>
      <h2>Status labels</h2>
      <p>
        “Accepting drop-off” means the shop’s page says walk-ins or drop-off without an appointment
        are welcome. “Waitlist” means the shop publishes a waitlist. “Call to confirm” means the
        page does not say whether the bench is open to new work.
      </p>
      <h2>What this is not</h2>
      <p>
        A listing is not an endorsement, a warranty, or a guarantee that a shop is still taking
        machines today. Call before you travel or ship. If a shop has closed, use the submit form.
      </p>
      <h2>Adding shops</h2>
      <p>
        New shops and state pages are added by updating the directory data file after the same
        check: a real shop, a source page, and no invented phone numbers.
      </p>
    </main>
  );
}
