import { Container } from "@/components/layout/Container";
import { publishedFaq } from "@/content/faq";

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 bg-ice py-16 md:py-24"
    >
      <Container>
        <p className="text-sm font-semibold uppercase tracking-wide text-navy">
          FAQ
        </p>
        <h2
          id="faq-heading"
          className="mt-2 font-heading text-3xl font-bold text-navy md:text-4xl"
        >
          Frequently asked questions
        </h2>

        <div className="mt-10 max-w-3xl border-t border-slate/15">
          {publishedFaq.map((item) => (
            <details key={item.id} className="group border-b border-slate/15">
              <summary className="flex cursor-pointer list-none underline-offset-4 hover:underline items-center justify-between gap-4 py-5 font-heading text-lg font-semibold text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden="true"
                  className="text-2xl leading-none group-open:hidden"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="hidden text-2xl leading-none group-open:inline"
                >
                  &minus;
                </span>
              </summary>
              <p className="pb-5 pr-8 leading-7 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
