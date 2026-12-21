import type { Metadata } from "next";
import { DirectoryBrowser } from "@/components/DirectoryBrowser";
import { PartsModule } from "@/components/PartsModule";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, pageMetadata } from "@/lib/metadata";
import { getDataset, getShops } from "@/lib/shops";

export const metadata: Metadata = pageMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const shops = getShops();
  const data = getDataset();

  return (
    <main className="wrap">
      <section className="hero">
        <p className="kicker">A working directory</p>
        <h1>Find a sewing machine technician.</h1>
        <p className="lede">
          Home sewers, quilters, vintage collectors, and alterations shops still need a real
          bench. This list covers US repair shops, including mail-in specialists, with the
          details each shop publishes.
        </p>
      </section>
      <div className="layout-split">
        <DirectoryBrowser shops={shops} />
        <div>
          <PartsModule />
          <p className="meta-line" style={{ marginTop: "1rem" }}>
            {data.verificationNote}
          </p>
        </div>
      </div>
    </main>
  );
}
