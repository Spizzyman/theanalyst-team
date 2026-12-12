import {
  brandStatement,
  contact,
  copyrightYear,
  site,
  whatsappUrl,
} from "@/content/site";
import { Container } from "./Container";
import { Wordmark } from "./Wordmark";

const linkClass =
  "text-white underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-3">
        <div>
          <Wordmark inverted />
          <p className="mt-4 max-w-xs text-white/80">{brandStatement}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide">
            Contact
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              WhatsApp:{" "}
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {contact.phoneDisplay}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              Email:{" "}
              <a href={`mailto:${contact.email}`} className={linkClass}>
                {contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide">
            Follow
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              X:{" "}
              <a
                href={contact.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {contact.xHandle}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/20">
        <Container className="py-6 text-sm text-white/80">
          &copy; {copyrightYear} {site.name}. All rights reserved.
        </Container>
      </div>
    </footer>
  );
}
