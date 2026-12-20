import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap detail">
      <p className="kicker">Missing page</p>
      <h1>That listing is not here.</h1>
      <p className="lede">The shop or page may have been renamed. Start again from the directory.</p>
      <p>
        <Link className="button" href="/">
          Back to the directory
        </Link>
      </p>
    </main>
  );
}
