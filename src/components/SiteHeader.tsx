import Link from "next/link";

const LINKS = [
  { href: "/", label: "Directory" },
  { href: "/mail-in", label: "Mail-in" },
  { href: "/vintage", label: "Vintage" },
  { href: "/states", label: "States" },
  { href: "/brands", label: "Brands" },
  { href: "/submit", label: "Submit a shop" },
];

export function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="wordmark">
          The Repair List
          <span>US sewing machine repair</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
