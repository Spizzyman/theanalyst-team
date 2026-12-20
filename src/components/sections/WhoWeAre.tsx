import { Container } from "@/components/layout/Container";
import { team, teamIntro, teamLinkLabels } from "@/content/team";

const linkKeys = Object.keys(teamLinkLabels) as (keyof typeof teamLinkLabels)[];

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

        <div className="mt-12 grid items-start gap-6 md:grid-cols-3">
          {team.map((member) => {
            const links = linkKeys.filter((key) => member.links[key]);
            return (
              <details
                key={member.id}
                className="group border border-slate/10 bg-white transition duration-200 hover:-translate-y-1 hover:border-navy hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-6 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-navy [&::-webkit-details-marker]:hidden">
                  <h3>
                    <span className="block font-heading text-xl font-bold text-navy">
                      {member.name}
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-muted">
                      {member.role}
                    </span>
                  </h3>
                  <span
                    aria-hidden="true"
                    className="text-2xl leading-none text-navy group-open:hidden"
                  >
                    +
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden text-2xl leading-none text-navy group-open:inline"
                  >
                    &minus;
                  </span>
                </summary>

                <div className="px-6 pb-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-navy">
                    Focus areas
                  </p>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 marker:text-cyan">
                    {member.focus.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  {links.length > 0 && (
                    <>
                      <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-navy">
                        Links
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                        {links.map((key) => (
                          <li key={key}>
                            <a
                              href={member.links[key]}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-navy underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                            >
                              {teamLinkLabels[key]}
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </details>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
