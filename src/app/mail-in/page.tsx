import type { Metadata } from "next";
import { DirectoryBrowser } from "@/components/DirectoryBrowser";
import { pageMetadata } from "@/lib/metadata";
import { getMailInShops } from "@/lib/shops";

export const metadata: Metadata = pageMetadata({
  title: "Mail-in sewing machine repair",
  description: "US sewing machine shops that publish a mail-in or ship-in repair option.",
  path: "/mail-in",
});

export default function MailInPage() {
  const shops = getMailInShops();
  return (
    <main className="wrap detail">
      <p className="kicker">Ship it in</p>
      <h1>Mail-in sewing machine repair</h1>
      <p className="lede">
        These shops publish a mail-in or ship-in option. Read the policy on the shop page, then call
        before you pack a machine. Shipping rules change.
      </p>
      <DirectoryBrowser shops={shops} initialService="mail-in" />
    </main>
  );
}
