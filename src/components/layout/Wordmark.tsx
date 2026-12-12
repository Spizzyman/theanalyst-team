import Link from "next/link";

export function Wordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="TheAnalyst Team, home"
      className={`font-heading text-xl font-bold focus-visible:outline-2 focus-visible:outline-offset-4 ${
        inverted
          ? "text-white focus-visible:outline-white"
          : "text-navy focus-visible:outline-navy"
      }`}
    >
      <span className="text-cyan">The</span>Analyst Team
    </Link>
  );
}
