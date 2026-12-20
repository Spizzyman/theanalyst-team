import { Container } from "@/components/layout/Container";
import { team, teamIntro } from "@/content/team";

export function WhoWeAre() {
  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="scroll-mt-20 bg-ice py-16 md:py-24"
    >
      <Container>
        <p className="text-sm font-semibold uppercase tracking-wide text-navy">
          Who We Are
        </p>
        <h2
          id="who-we-are-heading"
          className="mt-2 font-heading text-3xl font-bold text-navy md:text-4xl"
        >
          The team behind the analysis
        </h2>
        <p className="mt-4 max-w-2xl text-lg">{teamIntro}</p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {team.map((member) => (
            <article
              key={member.id}
              className="border border-slate/10 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-navy hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <h3 className="font-heading text-xl font-bold text-navy">
                {member.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-muted">
                {member.role}
              </p>
              <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-navy">
                Focus areas
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 marker:text-cyan">
                {member.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
