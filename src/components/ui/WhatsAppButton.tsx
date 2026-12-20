import { whatsappUrl } from "@/content/site";

export function WhatsAppButton({
  message = "Hello TheAnalyst Team, I would like to enquire about your services.",
  children = "Chat on WhatsApp",
}: {
  message?: string;
  children?: string;
}) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center bg-navy px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
