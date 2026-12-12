import Link from "next/link";

export function Wordmark() {
  return (
    <Link
      href="/"
      aria-label="TheAnalyst Team, home"
      className="font-heading text-xl font-bold text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
    >
      <span className="text-cyan">The</span>Analyst Team
    </Link>
  );
}
