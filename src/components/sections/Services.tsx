import { Container } from "@/components/layout/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { services } from "@/content/services";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-white py-16 md:py-24"
    >
      <Container>
        <p className="text-sm font-semibold uppercase tracking-wide text-navy">
          Services &amp; Pricing
        </p>
        <h2
          id="services-heading"
          className="mt-2 font-heading text-3xl font-bold text-navy md:text-4xl"
        >
          Statistical analysis for students, researchers and businesses
        </h2>
        <p className="mt-4 max-w-2xl text-lg">
          We provide statistical analysis, interpretation and guidance. You
          bring the research question and the data.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.id}
              className={`flex flex-col border-2 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-navy hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                service.featured ? "border-navy" : "border-slate/10"
              }`}
            >
              {service.featured && (
                <p className="mb-3 w-fit bg-ice px-2 py-1 text-xs font-semibold uppercase tracking-wide text-navy">
                  Flagship service
                </p>
              )}
              <h3 className="font-heading text-lg font-bold text-navy">
                {service.title}
              </h3>
              <p className="mt-1 text-sm text-muted">{service.audience}</p>
              <p className="mt-6 font-heading text-2xl font-bold text-navy">
                {service.price}
              </p>
              <p className="text-sm text-muted">{service.priceNote}</p>
              <ul className="mt-6 list-disc space-y-2 pl-5 text-sm leading-6 marker:text-cyan">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <WhatsAppButton message={service.message}>
                  {service.cta}
                </WhatsAppButton>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
