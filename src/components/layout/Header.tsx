import { navLinks } from "@/content/site";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Container } from "./Container";
import { MobileMenu } from "./MobileMenu";
import { Wordmark } from "./Wordmark";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate/10 bg-white">
      <Container className="flex items-center justify-between gap-6 py-3">
        <Wordmark />
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium text-navy">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden md:block">
          <WhatsAppButton />
        </div>
        <MobileMenu />
      </Container>
    </header>
  );
}
