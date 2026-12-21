import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PartsModule } from "@/components/PartsModule";
import { SERVICE_LABELS, SPECIALTY_LABELS, STATUS_LABELS, stateName, stateSlug } from "@/lib/labels";
import { DEFAULT_DESCRIPTION, pageMetadata } from "@/lib/metadata";
import { getShop, getShops, locationLine } from "@/lib/shops";
import { siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getShops().map((shop) => ({ slug: shop.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const shop = getShop(slug);
  if (!shop) {
    return pageMetadata({
      title: "Shop not found",
      description: DEFAULT_DESCRIPTION,
      path: `/shops/${slug}`,
    });
  }
  const place = locationLine(shop);
  return pageMetadata({
    title: `${shop.name} in ${place}`,
    description: `${shop.summary} Last verified ${shop.lastVerified}.`,
    path: `/shops/${shop.slug}`,
  });
}

export default async function ShopPage({ params }: Props) {
  const { slug } = await params;
  const shop = getShop(slug);
  if (!shop) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: shop.name,
    url: shop.website ?? `${siteUrl()}/shops/${shop.slug}`,
    telephone: shop.phones[0]?.number,
    email: shop.email ?? undefined,
    address: shop.address
      ? {
          "@type": "PostalAddress",
          streetAddress: shop.address,
          addressLocality: shop.city ?? undefined,
          addressRegion: shop.state,
          addressCountry: "US",
        }
      : {
          "@type": "PostalAddress",
          addressLocality: shop.city ?? undefined,
          addressRegion: shop.state,
          addressCountry: "US",
        },
  };

  return (
    <main className="wrap detail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <p className="kicker">
        <Link href={`/states/${stateSlug(shop.state)}`}>{stateName(shop.state)}</Link>
      </p>
      <h1>{shop.name}</h1>
      <p className="lede">{shop.summary}</p>
      <div className="detail-grid">
        <div>
          <dl className="facts">
            <div>
              <dt>Location</dt>
              <dd>{shop.address ?? `${locationLine(shop)} · street address not listed`}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                {shop.phones.length === 0
                  ? "Not listed"
                  : shop.phones.map((phone) => (
                      <div key={phone.number}>
                        <a href={`tel:${phone.number.replace(/[^\d+]/g, "")}`}>{phone.number}</a>
                        <span className="meta-line"> · {phone.label}</span>
                      </div>
                    ))}
              </dd>
            </div>
            <div>
              <dt>Website</dt>
              <dd>
                {shop.website ? (
                  <a href={shop.website} rel="noopener noreferrer">
                    {shop.website.replace(/^https?:\/\//, "")}
                  </a>
                ) : (
                  "Not listed"
                )}
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{shop.email ? <a href={`mailto:${shop.email}`}>{shop.email}</a> : "Not listed"}</dd>
            </div>
            <div>
              <dt>Brands</dt>
              <dd>
                {shop.brands.length > 0 ? shop.brands.join(", ") : "Named brand list not published"}
                {shop.brandsNote ? <p className="meta-line">{shop.brandsNote}</p> : null}
              </dd>
            </div>
            <div>
              <dt>Services</dt>
              <dd>{shop.services.map((service) => SERVICE_LABELS[service]).join(" · ") || "Not listed"}</dd>
            </div>
            <div>
              <dt>Specialties</dt>
              <dd>
                {shop.specialties.length > 0
                  ? shop.specialties.map((specialty) => SPECIALTY_LABELS[specialty]).join(" · ")
                  : "Not listed"}
              </dd>
            </div>
            <div>
              <dt>Mail-in policy</dt>
              <dd>{shop.mailInPolicy ?? "Mail-in repair is not listed."}</dd>
            </div>
            <div>
              <dt>Turnaround</dt>
              <dd>{shop.turnaround ?? "Not listed"}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd className={`status-${shop.status}`}>{STATUS_LABELS[shop.status]}</dd>
            </div>
            <div>
              <dt>Last verified</dt>
              <dd>{shop.lastVerified}</dd>
            </div>
          </dl>
          {shop.notes.length > 0 ? (
            <section className="prose">
              <h2>Notes from the shop’s pages</h2>
              <ul className="notes">
                {shop.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </section>
          ) : null}
          {shop.unverified.length > 0 ? (
            <section className="prose">
              <h2>Not listed or unconfirmed</h2>
              <ul className="notes">
                {shop.unverified.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}
          <p className="meta-line">
            Sources checked:{" "}
            {shop.sources.map((source, index) => (
              <span key={source}>
                {index > 0 ? " · " : ""}
                <a href={source} rel="noopener noreferrer">
                  {source.replace(/^https?:\/\//, "")}
                </a>
              </span>
            ))}
          </p>
          <p>
            <Link href={`/submit?shop=${encodeURIComponent(shop.slug)}`}>Claim or correct this listing</Link>
          </p>
        </div>
        <PartsModule />
      </div>
    </main>
  );
}
