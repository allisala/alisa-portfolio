import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="label">404</p>
      <h1>This page is not in the archive.</h1>
      <Link className="text-link" href="/">
        Return to the index →
      </Link>
    </section>
  );
}
