export const site = {
  name: "TheAnalyst Team",
  whatsappNumber: "2348088529208",
} as const;

// Only list sections that exist on the page at launch.
export const navLinks = [
  { href: "#who-we-are", label: "Who We Are" },
  { href: "#services", label: "Services & Pricing" },
  { href: "#faq", label: "FAQ" },
] as const;

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const hero = {
  headline: "Statistical analysis you can understand and explain",
  subheadline:
    "Statistical analysis, interpretation and guidance for undergraduate and postgraduate research, academic competitions and business decisions.",
} as const;

export const contact = {
  email: "thedataanalystteam@gmail.com",
  phoneDisplay: "+234 808 852 9208",
  xHandle: "@TheAnalystTeam_",
  xUrl: "https://x.com/TheAnalystTeam_",
} as const;

export const brandStatement =
  "Every number tells a story, it takes us to tell it.";

export const copyrightYear = 2026;
