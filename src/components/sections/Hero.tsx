import { Container } from "@/components/layout/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { hero } from "@/content/site";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-white py-16 md:py-24 lg:py-32"
    >
      <Container>
        <h1
          id="hero-heading"
          className="max-w-3xl font-heading text-4xl font-bold leading-tight text-navy md:text-5xl"
        >
          {hero.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8">{hero.subheadline}</p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <WhatsAppButton />
          <a
            href="#services"
            className="inline-flex min-h-11 items-center border-2 border-navy px-5 py-2 text-sm font-semibold text-navy transition-colors hover:bg-ice focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            View services &amp; pricing
          </a>
        </div>
      </Container>
    </section>
  );
}
