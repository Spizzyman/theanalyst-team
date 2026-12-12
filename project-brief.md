# TheAnalyst Team — Website Project Brief

| | |
|---|---|
| **Version** | v0.2 — draft for review (supersedes v0.1, archived at `docs/archive/project-brief-v0.1.md`) |
| **Date** | 12 December 2026 |
| **Authority** | `docs/reference/TheAnalyst Team — Website & Brand Master Reference Document.docx` ("Master Reference") is the source of truth for brand, services, pricing and direction. Where this brief conflicts with it, the Master Reference wins, except where §7 flags a claim for verification. |
| **Repository** | `/home/og/Projects/theanalyst-team` — unmodified `create-next-app` scaffold |
| **Spelling** | British English assumed (Q-01) |

**Labels:** **[Reference]** from the Master Reference · **[Repo]** observed in the repository · **[Rec]** recommendation · **[Verify]** must not be published until confirmed (see §7).

---

## 1. Overview and objectives

TheAnalyst Team is a student-founded statistics and data analytics team (founded 10 December 2024 at the Department of Statistics, University of Ibadan) **[Reference]**. The site's job is to turn visitors into WhatsApp conversations.

| # | Objective |
|---|---|
| O1 | Explain who the team is and what it offers within seconds. |
| O2 | Present services and pricing clearly (flagship: ₦30,000 undergraduate analysis). |
| O3 | Establish credibility honestly: named team, real method, no unverified claims. |
| O4 | Make WhatsApp contact one tap from every screen. |
| O5 | Open a route for the Faculty Partnership programme. |

**Tagline [Reference]:** "Every number tells a story, it takes us to tell it."
**Non-goals (v1):** e-commerce, accounts, CMS, blog, contact form with email delivery, multi-language.

## 2. Audiences

| Audience | Offer | Primary action |
|---|---|---|
| Final-year undergraduates | Chapter 4 statistical analysis | WhatsApp |
| Postgraduate / PhD researchers | Advanced analytics, custom quote | WhatsApp |
| Student competitors and grant seekers | Subsidised analysis and visuals | WhatsApp |
| SMEs and corporate teams | Business intelligence | WhatsApp |
| Faculty executives and student councils | Partnership programme | WhatsApp / email |

## 3. Sitemap

Single-page home with anchor navigation **[Reference]**, plus minimal supporting routes **[Rec]**:

```
/            Home (anchors: #who-we-are  #services  #partnership  #track-record  #faq)
/privacy     Privacy notice (text supplied by the team, Q-06)
(404)        Custom not-found page
```

Header: logo/wordmark · Who We Are · Services & Pricing · Faculty Partnership · Track Record · FAQ · CTA button "Start Your Chapter 4" → WhatsApp.
Footer: brand statement, phone/WhatsApp, email, X, LinkedIn, copyright, privacy link.

## 4. Homepage sections

| # | Section | Notes | Status |
|---|---|---|---|
| 1 | Fixed header | As §3. | Ready |
| 2 | Hero | Headline/subheadline from the Master Reference are **drafts**: reword per §7 (V-03, V-04, V-07) before use. CTAs: WhatsApp; Partnership anchor. | Needs copy approval |
| 3 | Credibility bar (navy) | Only verified items. "Founded 10 Dec 2024" is safe. Turnaround, "100% approval" and the ₦100k figure are **[Verify]**. | Partly blocked |
| 4 | Who we are and team | Mosopefoluwa Adedeji (Founder, CEO & Lead Analyst), Oluwole Gaius (Co-Founder, Co-Analyst & Web Lead), Benedicta (Operations & Media Lead). | Needs bios (C-02) |
| 5 | Services & pricing | Four cards. Show ₦30,000 for undergraduate analysis; others "custom / subsidised / retainer" as in the Master Reference. | Ready after V-01, V-02 |
| 6 | Faculty Partnership | Mechanics are **[Verify]** (V-08). Replace "Download MOU" with a WhatsApp/email action until an MOU exists. | Blocked |
| 7 | Track record / sample outputs | **Omitted at launch** unless real, approved work is supplied (V-05, V-06). | Blocked |
| 8 | FAQ | Four questions; answers must match §7 decisions. | Needs copy |
| 9 | Footer | As §3. | Ready |

Fallback if verification is slow: Header → Hero → Who we are → Services → FAQ → Footer is a complete, honest page.

## 5. Brand and visual direction [Reference]

**Colour tokens**

| Token | Hex | Use |
|---|---|---|
| `navy` | `#1E3566` | Nav, headings, primary buttons, footer |
| `cyan` | `#00A8E8` | Logo "The", active links, large accents, icons |
| `slate` | `#1F2937` | Body text |
| `muted` | `#5A6577` | Captions, secondary text |
| `ice` | `#F4F7FA` | Alternate sections, table headers |
| `white` | `#FFFFFF` | Main canvas |

**Measured contrast (WCAG 2.x, calculated)**

| Pair | Ratio | Use |
|---|---|---|
| navy / white | 11.96 | Text OK |
| slate / white · ice | 14.68 · 13.65 | Text OK |
| muted / white · ice | 5.89 · 5.48 | Text OK |
| white on navy | 11.96 | Text OK |
| **cyan / white** | **2.70** | **Fails text.** Logo, icons and large decorative accents only. Never for body links. |
| **cyan / ice** | **2.51** | **Fails.** Same rule. |
| **cyan on navy** | **4.42** | Just under 4.5: large text (24 px, or 19 px bold) only. |

Consequences: active/link text on light backgrounds uses `navy` with an underline; cyan is for non-text accents. Focus rings use `navy` (on light) or white (on navy).

**Typography [Reference]:** headings Montserrat or Poppins (600/700); body Inter or Open Sans (400/500). **[Rec]** Montserrat + Inter via `next/font/google` (self-hosted at build; confirm availability in the installed docs). Body ≥ 16 px.

**Direction:** professional research identity; clean type, strong hierarchy, restrained corners (≤ 4 px radius), no gradients, no decorative dashboards, no stock photography, motion limited to focus/hover and honouring `prefers-reduced-motion`. The Master Reference's hero shows faint ice-grey grid lines; **[Rec]** omit them in v1 (Q-09).

**Logo [Reference]:** wordmark "TheAnalyst Team", "The" in cyan, "Analyst Team" in navy (white on navy). The "M" stem ends in an upward line chart. Official assets (light, inverted, squircle favicon) are not yet supplied (A-01). **Interim:** typographic text wordmark with the same colours, no chart-M.

## 6. Technical plan (retained from v0.1, adapted)

**Stack [Repo]:** Next.js 16.5.0 (App Router, `src/`), React 19.3.1, TypeScript strict, Tailwind 4.3.3 via `@tailwindcss/turbopack`, ESLint 10, `cacheComponents: true`, `partialPrefetching: true`. **`next build` untested** (to run before any design work).

**Rules [Rec]**
1. Read the relevant pages of `node_modules/next/dist/docs/` before coding (per `AGENTS.md`).
2. Server Components by default; `"use client"` only for the mobile menu and FAQ accordion if it cannot be done with `<details>`.
3. All copy in typed files under `src/content/` (`site.ts`, `services.ts`, `team.ts`, `faq.ts`). Components contain no copy or hard-coded colours.
4. Unverified claims are typed as `claim: { status: "verified" | "pending", ... }` and render only when verified. This enforces the no-invention rule in code.
5. WhatsApp link built once from `https://wa.me/2348088529208` with an optional pre-filled message per CTA; visible `mailto:` fallback.
6. Prerender every route statically; no `cookies()`, `headers()` or `searchParams` in the page tree.
7. **No packages installed without asking.** Nothing in this plan requires one.

**Folder sketch**

```
src/app/            layout.tsx  page.tsx  globals.css  privacy/page.tsx  not-found.tsx  sitemap.ts  robots.ts
src/components/     layout/ (Header, Footer, SkipLink, Container, Section)  ui/ (Button, Heading, Eyebrow)
                    sections/ (Hero, CredibilityBar, Team, Services, Partnership, Faq)
src/content/        site.ts  services.ts  team.ts  faq.ts
```

**Scaffold cleanup (at implementation):** default `page.tsx`, unused `public/*.svg`, "Create Next App" metadata, Arial override in `globals.css`, Geist fonts, default `README.md`.

## 7. Claims requiring verification (do not publish until resolved)

| ID | Claim in Master Reference | Issue | Launch default |
|---|---|---|---|
| V-01 | "Guaranteed" 3–5 business day turnaround (and other services' day ranges) | Guarantee; FAQ says "from data validation", so start point is unclear. | Omit "guaranteed"; state a typical range only if confirmed. |
| V-02 | "Unlimited supervisor corrections / unlimited adjustments" | Unlimited-revision promise. | Omit. |
| V-03 | "100% Supervisor Approval" | Outcome guarantee. | Omit. |
| V-04 | "Supervisor-ready results", "comprehensive Chapter 4 write-up", "Start Your Chapter 4" | Could read as writing students' chapters. Brief must frame as statistical analysis, interpretation and guidance. | Team approves reworded copy. |
| V-05 | "Analysed hundreds of datasets" | Unverified number. | Omit number. |
| V-06 | Three case studies (incl. α = 0.884) and three testimonials labelled "verified" | Look like wireframe content; need real projects, client permission, written testimonial consent. | Omit. |
| V-07 | "By University of Ibadan statisticians" | May imply institutional endorsement. | Use "founded at the Department of Statistics, University of Ibadan" only if approved. |
| V-08 | Faculty Partnership: ₦100,000 per 10 students; "up to ₦500,000 at 50"; "Download MOU" | Financial terms; cap unclear; no MOU supplied; approval from faculty or department unknown. | Omit terms and MOU button until confirmed. |
| V-09 | Software list incl. Stata; payment protocol (deposit then balance) | Tools and terms unconfirmed. | List only confirmed tools. |
| V-10 | Leadership titles and "2025/2026 Department President" | Confirm wording and consent for each person. | Publish confirmed bios only. |
| V-11 | Vision: "Africa's premier student-founded research partner" | Superlative. | Soften or omit. |
| V-12 | Machine learning | Not a confirmed service. | Do not list. |

## 8. Missing assets and content

| ID | Item | Priority |
|---|---|---|
| A-01 | Logo files: light, inverted, squircle favicon | P2 (interim wordmark) |
| A-02 | Team portraits with consent | P2 |
| A-03 | Approved sample outputs (anonymised) for a gallery | P3 |
| C-01 | Approved hero headline and subheadline | P1 |
| C-02 | Short bios for the three team members | P1 |
| C-03 | Final service descriptions, per V-01 to V-04 | P1 |
| C-04 | FAQ answers, aligned with §7 | P1 |
| C-05 | Privacy notice text | P1 |
| C-06 | Pre-filled WhatsApp message wording per CTA | P2 |

## 9. SEO, accessibility, performance (retained from v0.1)

- **SEO [Rec]:** per-page metadata with title template; `metadataBase` once domain is known; Open Graph image; generated `sitemap.ts` and `robots.ts`; `Organization` JSON-LD with confirmed facts only (no ratings, reviews or awards); one `h1`; semantic landmarks; consistent "TheAnalyst Team" naming; local relevance (Ibadan, Nigeria) stated only as the Master Reference states it. No ranking promises.
- **Accessibility [Rec]:** WCAG 2.2 AA; skip link; visible focus; full keyboard support; 4.5:1 text contrast per §5; reflow at 320 px / 400 % zoom; tables scroll inside their own container; accordion keyboard-operable; WhatsApp buttons have descriptive names and ≥ 24 px targets; manual keyboard and screen-reader pass before launch.
- **Performance [Rec, targets not measurements]:** LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (mobile, p75); Lighthouse mobile Performance ≥ 90, others ≥ 95; minimal client JS; two font families at limited weights; no third-party scripts by default (Nigerian mobile connections: test on throttled slow 4G).
- **Responsive:** mobile-first; 320 px up; no horizontal page scroll; pricing cards stack on small screens.

## 10. Open questions

| ID | Question | Blocks |
|---|---|---|
| Q-01 | British or Nigerian/American English? (Master Reference spells "Color", "Subsidized".) | Copy |
| Q-02 | Single page confirmed, or separate pages for Services and Partnership? | Sitemap |
| Q-03 | Domain name, hosting, DNS owner? (Cache Components needs a Node.js host.) | Metadata, deploy |
| Q-04 | Are all four service cards public at launch, including partnership? | Sections 5–6 |
| Q-05 | Which of V-01 to V-12 can be confirmed, and by whom? | §7 |
| Q-06 | Who writes the privacy notice? Is analytics wanted? | `/privacy` |
| Q-07 | Is Benedicta's full name to be shown? | Team |
| Q-08 | Payment details or deposit terms on the site, or WhatsApp only? | FAQ |
| Q-09 | Keep or drop the faint grid background in the hero? | Hero |

## 11. Implementation sequence (after this brief is approved)

1. Run `npm run build` on the scaffold; read the installed Next.js docs (fonts, metadata, Cache Components, Tailwind setup).
2. Remove scaffold content; add fonts, tokens and base styles.
3. Layout primitives: Container, Section, Heading, Button, Header, Footer, SkipLink.
4. Content types and the verified/pending claim gate.
5. Hero, Who we are, Services, FAQ, then Partnership once V-08 is resolved.
6. Privacy and 404; SEO files.
7. Accessibility, performance and responsive audit; content freeze; launch.

Each step is one small, reviewable commit.

## Appendix: document control

| Version | Date | Change |
|---|---|---|
| 0.1 | 5 Dec 2026 | Original draft (archived). |
| 0.2 | 12 Dec 2026 | Rebased on the Master Reference; brand, sitemap, services, contact model replaced; claims register added; `V/A/C/Q` ID convention adopted; `next dev` confirmed working, `next build` untested. |
