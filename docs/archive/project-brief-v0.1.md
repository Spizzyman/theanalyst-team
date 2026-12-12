# TheAnalyst Team — Website Project Brief

| | |
|---|---|
| **Status** | Draft v0.1 — for review and approval. No implementation has started. |
| **Date** | 5 December 2026 |
| **Repository** | `theanalyst-team` (Next.js App Router, currently the unmodified `create-next-app` scaffold) |
| **Spelling convention** | British English (inferred from the brief's own spelling of "organisation"; please confirm, see Q-04) |

---

## 0. How to read this document

Every statement in this brief is one of the kinds below. They are labelled so nothing is mistaken for fact.

| Label | Meaning |
|---|---|
| **[Confirmed]** | Supplied directly by the project owner in the original brief, or observed directly in the repository. |
| **[Assumption]** | An inference made to keep planning moving. It must be confirmed or rejected before it reaches the site. |
| **[Recommendation]** | A proposal from this brief. It is a design or engineering choice, not a fact about the team. |
| **`[PLACEHOLDER: …]`** | Information we do not have. Nothing may be invented to fill it. |

### 0.1 Everything we currently know about the team **[Confirmed]**

This is the complete list. Anything not here is unknown.

1. The organisation is called **TheAnalyst Team**.
2. It is a **data analysis team**.
3. It is **led by Mosopefoluwa Adedeji**.
4. Its **central idea** is helping **individuals and organisations** solve problems through **data and analysis**.
5. Its interests and activities span **data analysis, machine learning and technology**.
6. The website must establish credibility, communicate identity, showcase work, and make it easy for **potential clients, collaborators and organisations** to get in touch.
7. The visual direction must feel like a credible, established data and technology consultancy, and avoid generic AI-generated startup design (see §5).

### 0.2 What we deliberately do **not** know

The following have **not** been supplied and must not appear on the site until they are:

- team history or founding date
- client names, projects, case studies, results or statistics
- testimonials, partnerships, awards, certifications or publications
- specific service offerings or pricing
- team size and other members
- location, contact details and social profiles
- a logo or existing brand assets

The word "established" in the design direction describes the *feel* of the site. It is not a claim that the team has a long history. The site must not imply an age, size or track record that has not been confirmed.

---

## 1. Project overview and objectives

### 1.1 Overview

TheAnalyst Team needs an official website that presents a data analysis team as a serious, trustworthy partner for problem-solving through data. The site is the team's primary public presence. For many visitors it will be the first and only evidence they see before deciding whether to make contact.

### 1.2 Objectives **[Confirmed — from the brief]**

| # | Objective | What "done" looks like |
|---|---|---|
| O1 | **Establish credibility** | A visitor can tell within seconds who the team is, who leads it and what it does, and finds specific, verifiable substance rather than slogans. |
| O2 | **Communicate identity** | The central idea (problem-solving through data and analysis) is stated plainly and is consistent across every page. |
| O3 | **Showcase work** | There is a structured, honest way to present projects and analysis. It works with one item and scales to many. |
| O4 | **Make contact easy** | A potential client, collaborator or organisation can reach the team in one or two steps from any page, and knows what happens next. |

### 1.3 Supporting objectives **[Recommendation]**

| # | Objective | Rationale |
|---|---|---|
| S1 | The site is honest when content is thin. | A small, accurate site is more credible than a padded one. Sections with no real content are omitted, not filled. |
| S2 | The site is easy for the team to maintain. | Content lives in typed data files so routine updates do not require redesign. |
| S3 | The site is fast, accessible and indexable by default. | These are credibility signals for a data and technology team (see §9 and §10). |
| S4 | The site can grow. | Insights/writing, a fuller team page and case studies should slot in without restructuring. |

### 1.4 Success measures **[Recommendation — to be agreed, see Q-20]**

No baseline exists, so no numeric business targets are proposed. Proposed *measures* only:

- Number of enquiries received and the share that are relevant.
- Share of visitors who reach the contact page or start the contact form.
- Core Web Vitals and accessibility audit results (targets in §10).
- Search visibility for the team's name and its focus areas.

### 1.5 Non-goals for the first release **[Recommendation]**

- No e-commerce, client portal, login or user accounts.
- No live dashboards or interactive data products unless the team supplies a real one to host.
- No blog engine or CMS in v1 (the structure leaves room for one).
- No multi-language support in v1 (see Q-05).

---

## 2. Target audiences

The brief names three audiences: **potential clients, collaborators and organisations** **[Confirmed]**. The detail below is **[Assumption]**. It describes likely needs and must be validated with the team (Q-06).

| Audience | Likely question on arrival | What the site must give them | Primary action |
|---|---|---|---|
| **Organisations** (businesses, institutions, public-sector or non-profit bodies) | "Can this team solve a data problem we have, and can we trust them with it?" | A clear statement of focus areas, evidence of method and rigour, named leadership, a professional tone. | Start a conversation |
| **Individuals** seeking help (the brief says the team helps "individuals and organisations") | "Will this team help someone like me, and how do I start?" | Plain-language explanation, an approachable contact path, no wall of jargon. | Get in touch |
| **Collaborators** (analysts, researchers, technologists, communities) | "Is this a team I would want to work with, and what are they interested in?" | A statement of interests (data analysis, machine learning, technology), work samples, a way to propose collaboration. | Propose a collaboration |
| **Secondary: peers, recruiters, press, funders** | "Who is behind this?" | A clear About page, consistent facts, a short press-friendly summary. | Read About, then contact |

### 2.1 Audience implications for design **[Recommendation]**

- Visitors are likely to be time-poor and sceptical. Lead with plain statements, not marketing language.
- Non-technical decision makers must be able to follow every page. Technical depth sits one level down (project detail), never in the hero.
- Collaborators and technical peers judge rigour. Method notes and honest limitations on project pages build more trust than polished outcomes.
- A single, unambiguous contact route serves all three audiences. Triage is handled by an "I am an…" field in the form, not by three separate pages.

---

## 3. Proposed sitemap and page descriptions

### 3.1 Sitemap **[Recommendation]**

```
/                      Home
/about                 About the team and its lead
/expertise             What the team works on (name TBC, see Q-08)
/work                  Selected work (index)
/work/[slug]           Individual project or analysis (only when real content exists)
/contact               Contact and enquiry form
/privacy               Privacy notice (needed if the form or analytics collect data)
(404)                  Custom not-found page
```

Deferred, structure kept open:

```
/insights              Writing, notes, methods (only if the team will publish regularly, Q-12)
/insights/[slug]       Individual article
/team                  Fuller team page (only if there are other members to present, Q-03)
```

**Navigation:** About · Expertise · Work · Contact. A "Get in touch" call to action sits at the right of the header on every page.
**Footer:** repeated navigation, contact route, privacy link, and `[PLACEHOLDER: confirmed social/professional profiles]`.

> **Why `/expertise` and not `/services`?** The brief says the team has *interests and activities* in data analysis, machine learning and technology. It does not say the team sells defined services. A page called "Services" would be an unconfirmed claim. The name is open (Q-08).

### 3.2 Page descriptions

#### Home `/`
**Purpose:** answer "who are they, what do they do, can I trust them, how do I reach them" in one scroll.
**Content source:** the confirmed statements in §0.1, plus placeholders. Section list in §4.

#### About `/about`
**Purpose:** establish who the team is and who leads it.
**Contents:**
- The team's purpose in its own words: `[PLACEHOLDER: mission statement, 2–4 sentences]`.
- **Mosopefoluwa Adedeji, team lead** **[Confirmed]**, then `[PLACEHOLDER: biography, role, background, photograph]`.
- How the team works: `[PLACEHOLDER: working approach]`.
- Other members, only if supplied: `[PLACEHOLDER: names, roles, photographs, short bios, consent to publish]`.
- History, only if supplied: `[PLACEHOLDER: founding story and date]`.

#### Expertise `/expertise`
**Purpose:** show the areas the team works in, in plain language, with enough depth for a technical reader.
**Contents:** three areas from the brief **[Confirmed as interests]**: **data analysis**, **machine learning**, **technology**. For each: what it means in practice, the kinds of problems it addresses and a link to related work. Everything beyond the area name is `[PLACEHOLDER: descriptions, typical problems, methods and tools actually used]`.
**Caution:** do not list tools, languages or techniques the team has not confirmed.

#### Work `/work` and `/work/[slug]`
**Purpose:** show evidence. This is the most credibility-critical page and the one most dependent on content we do not yet have.
**Index:** a typographic list (title, one-line summary, type, year, domain). It does not need images.
**Detail template (used only for real projects):**

| Block | Content |
|---|---|
| Context | The problem and who it was for (client may be anonymised, with permission). |
| Approach | What was done and why. |
| Method | Data, techniques and tools, honestly described. |
| Outcome | What changed or was learned. Verified results only. |
| Limitations | What the analysis could not show. |
| Visualisation | One purposeful chart built from real, shareable data. |

If there are no publishable projects at launch, the page ships as a short, honest statement that selected work is being prepared, with a contact route. It does not use fabricated or stock case studies (Q-09).

#### Contact `/contact`
**Purpose:** make enquiry easy for all three audiences.
**Contents:** a short form (name, email, "I am an organisation / individual / collaborator", message), a direct address `[PLACEHOLDER: contact email]`, an expected response time `[PLACEHOLDER: only if the team commits to one]`, optional profile links, and a line explaining what happens after sending.
**Behaviour:** works without client-side JavaScript, validates on the server, has spam protection and gives a clear success or failure message (details in §8).

#### Privacy `/privacy`
**Purpose:** state what the form and any analytics collect and why. The wording is a legal matter and is supplied by the team or its adviser, not invented here (Q-16).

#### 404 and error pages
Plain and on-brand, with links back to Home and Contact.

---

## 4. Proposed homepage sections and their purpose **[Recommendation]**

Order follows the visitor's questions. Each section earns its place by answering one of them. Sections that cannot be filled with real content at launch are **omitted**, not padded.

| # | Section | Purpose | Content | Launch status |
|---|---|---|---|---|
| 1 | **Header** | Orientation and the primary action. | Wordmark, four nav links, "Get in touch". | Ready |
| 2 | **Hero** | State identity and the central idea in one plain sentence. | One headline built from the confirmed positioning (helping individuals and organisations solve problems through data and analysis); one supporting sentence; two actions: "Get in touch" and "See our work". `[PLACEHOLDER: final headline and sentence, to be approved by the team]` | Needs copy approval |
| 3 | **What we do** | Show the three confirmed focus areas without inventing services. | Three typographic entries: Data analysis, Machine learning, Technology. Each: one line `[PLACEHOLDER: description]` and a link to `/expertise`. | Needs copy |
| 4 | **How we approach a problem** | Communicate method and rigour, a key credibility signal. | A numbered, plain-language process (for example: understand the question, examine the data, analyse, communicate, hand over). **This is a proposed structure only.** The team must confirm or replace the steps. | Needs team input |
| 5 | **Selected work** | Evidence. | Up to three entries from `/work`, text-led, each with a purposeful chart where real data exists. `[PLACEHOLDER: real projects]` | **Omit if no real work** |
| 6 | **Leadership** | Put a named, accountable person on the site. | Mosopefoluwa Adedeji, team lead **[Confirmed]**. `[PLACEHOLDER: photo, role line, short bio]` | Needs content |
| 7 | **Closing call to action** | Convert intent into an enquiry. | One sentence, one button, one email address `[PLACEHOLDER]`. | Needs contact details |
| 8 | **Footer** | Navigation, contact and legal. | As §3.1. | Ready |

### 4.1 Sections deliberately **not** proposed

| Not proposed | Reason |
|---|---|
| Client logo strip | No clients confirmed. A logo wall without permission is also a legal risk. |
| Testimonials | None supplied. Never fabricated. |
| Statistics / "by the numbers" band | No verified figures. A common marker of generic template design. |
| Awards, certifications, partner badges | None confirmed. |
| Pricing tiers | No pricing information; unsuitable for a consultancy. |
| Newsletter sign-up | No confirmed need or owner for the list. |
| Animated hero dashboard or abstract data graphics | Decorative and conflicts with §5. |

### 4.2 Fallback if content is thin at launch

If the team can supply only the confirmed facts, the homepage reduces to: Header → Hero → What we do → How we approach a problem → Leadership → Closing call to action → Footer. That is a complete, honest page. Selected work is added the day the first real project is approved for publication.

---

## 5. Proposed visual identity and design direction **[Recommendation]**

No logo, brand guidelines or visual assets have been supplied **[Confirmed: none in the repository]**. Everything here is a proposal for the team to approve or redirect (Q-10, Q-11).

### 5.1 Positioning in one sentence

*A measured, editorial, evidence-first consultancy*: closer to a research institute or a quality newspaper's data desk than to a SaaS product.

### 5.2 Design principles

| # | Principle | In practice |
|---|---|---|
| 1 | **Typography carries the design.** | Large, confident headings; generous line spacing; a clear scale. Hierarchy never depends on illustration or icons. |
| 2 | **Whitespace is structure.** | Wide margins, a strict grid, long vertical rhythm. Sections are separated by space and thin rules, not by boxes. |
| 3 | **Restraint in colour.** | A warm off-white ground, near-black text, one deep blue and one sparing accent. |
| 4 | **Visualisation must earn its place.** | A chart appears only when it communicates a real finding from real data. Never as ornament. |
| 5 | **Motion is functional.** | Focus states, hover feedback and page transitions only. No scroll-triggered effects, parallax, counters or looping animation. |
| 6 | **Plain language.** | Short declarative sentences. No "unlock", "supercharge", "next-generation" or "revolutionise". |
| 7 | **Honesty over polish.** | Placeholder or thin content is hidden, not dressed up. |

### 5.3 What to avoid (from the brief)

| Avoid | Instead |
|---|---|
| Generic AI-startup look (purple-to-blue gradients, glow, glassmorphism, grid backgrounds) | Flat colour fields; at most one subtle tonal change between sections. |
| Excessive gradients | None in v1. |
| Unnecessary animation | Respect `prefers-reduced-motion`; default to no motion. |
| Over-rounded cards and pill buttons | Square or 2 px radius corners; content separated by rules and spacing, not boxed cards. |
| Decorative dashboard elements (fake charts, floating KPI tiles, sparklines with no data) | A real chart, or nothing. |
| Stock photography of laptops, handshakes or abstract networks | Real photographs of the team, or none. Typographic layouts instead. |
| Emoji and icon-in-circle feature grids | Numbered lists and text. Icons only where they aid recognition (arrow, external link). |

### 5.4 Layout and composition

- **Grid:** 12 columns on desktop, 4 on mobile. Content is left-aligned. Text measure 60–72 characters.
- **Container:** about 1200 px maximum for layout, about 680 px for long-form text.
- **Rhythm:** a spacing scale on a 4 px unit; section padding larger than feels necessary.
- **Rules:** 1 px hairlines in a warm grey divide sections and list items.
- **Buttons:** one primary style (solid brand blue, square corners) and one secondary (text with underline or arrow). Clear focus ring.
- **Imagery:** optional. If the team supplies a portrait, use it as a straightforward, unfiltered photograph.

### 5.5 Data visualisation principles

Applies to any chart on the site, including project pages.

- The chart title states the finding; the subtitle states what is measured and the period.
- Direct labels on the data instead of a legend, wherever possible.
- Minimal chart furniture: light gridlines, no 3D, no drop shadows, no gradient fills.
- Source, date and any caveat appear beneath every chart.
- Colour never carries meaning alone (use labels, patterns or position as well).
- Every chart ships with an accessible text equivalent and a data table (see §9).
- Charts are server-rendered SVG where possible, so they are fast, crisp and indexable (see §8).

### 5.6 Logo and wordmark

No logo exists. **[Recommendation]** launch with a **typographic wordmark** set in the heading typeface. The brand is written "TheAnalyst Team" (one word, "TheAnalyst", followed by "Team"). The team must confirm the exact styling and capitalisation (Q-10). A designed logo can replace the wordmark later without layout changes.

---

## 6. Typography and colour palette recommendations **[Recommendation]**

### 6.1 Typography

Fonts load through `next/font`, which self-hosts them and removes third-party requests at runtime (installed docs: `node_modules/next/dist/docs/app/getting-started/fonts.md`). I checked that each family below exists in this Next.js version's bundled Google Fonts list. All are open-licence.

| Role | Recommended | Reason | Alternatives (also verified available) |
|---|---|---|---|
| **Headings** | **Source Serif 4** (variable) | Authoritative and editorial, legible at large sizes; reads as research and publishing rather than software. | Newsreader |
| **Body and UI** | **IBM Plex Sans** | Neutral, technical heritage, strong numerals, good readability. | Source Sans 3, Inter |
| **Data, labels, figures** | **IBM Plex Mono** (sparingly) | Tabular figures, chart labels and method notes. | none needed |

**Why not Geist (the scaffold default)?** It is the `create-next-app` default and is widely recognised as "a Next.js starter", which works against a distinctive identity. Note also that the scaffold's `src/app/globals.css` sets `font-family: Arial, Helvetica, sans-serif` on `body`, which overrides the loaded fonts and must be corrected during implementation.

**Type scale (fluid, indicative, tuned in implementation):**

| Token | Use | Size (min–max) | Line height | Weight |
|---|---|---|---|---|
| Display | Hero headline | 40–72 px | 1.05–1.1 | 500–600 (serif) |
| H1 | Page title | 36–56 px | 1.1 | 500–600 (serif) |
| H2 | Section heading | 28–40 px | 1.15 | 500–600 (serif) |
| H3 | Sub-heading | 20–26 px | 1.25 | 600 |
| Body large | Intro paragraphs | 18–21 px | 1.55 | 400 |
| Body | Default text | 16–18 px | 1.6 | 400 |
| Caption / label | Chart notes, metadata | 13–14 px | 1.4 | 400–500 |
| Overline | Section labels | 12–13 px, uppercase, +0.08em tracking | 1.3 | 500–600 |

Body text never goes below 16 px. Numerals in tables and charts use tabular figures.

### 6.2 Colour palette

Contrast ratios were **calculated** with the WCAG 2.x relative-luminance formula. Targets: 4.5:1 for normal text, 3:1 for large text and UI components.

| Token | Hex | Role |
|---|---|---|
| `paper` | `#F6F4EF` | Page background. Warm off-white that reduces glare versus pure white. |
| `paper-alt` | `#ECE8DF` | Alternate section background, used sparingly. |
| `ink` | `#161A1F` | Primary text. Not pure black. |
| `muted` | `#555D68` | Secondary text. |
| `rule` | `#CFC9BC` | Hairlines and dividers. Decorative only. |
| `brand` | `#1B3A5C` | Deep blue: primary buttons, links, key chart series, inverted sections. |
| `accent` | `#A8431F` | Burnt sienna: one highlight per view (a key data point, active state). |
| `accent-light` | `#E8A07F` | Accent on `brand` backgrounds. |

**Measured contrast**

| Pair | Ratio | Result |
|---|---|---|
| `ink` on `paper` | 15.90:1 | Passes AAA |
| `ink` on `paper-alt` | 14.29:1 | Passes AAA |
| `brand` on `paper` / `paper` on `brand` | 10.58:1 | Passes AAA |
| `muted` on `paper` | 6.06:1 | Passes AA |
| `muted` on `paper-alt` | 5.45:1 | Passes AA |
| `accent` on `paper` | 5.48:1 | Passes AA |
| `accent` on `paper-alt` | 4.92:1 | Passes AA, close to the limit; avoid for small text |
| White on `accent` | 6.02:1 | Passes AA |
| `accent-light` on `brand` | 5.41:1 | Passes AA |
| `rule` on `paper` | 1.50:1 | **Fails 3:1.** Decorative use only. |

Form-field borders and focus rings must use `muted` or `brand`, never `rule`.

**Chart series palette:** `brand`, `accent`, `muted`, then tints of `brand`. A colour-vision-deficiency check of the final chart palette is required during implementation; it has **not** been done yet.

**Dark mode:** the scaffold ships `prefers-color-scheme: dark` styles. **[Recommendation]** launch with a single, light theme so the identity is controlled and tested once. A considered dark theme can follow (Q-13).

**Implementation note:** these tokens map directly onto Tailwind v4 `@theme` variables in `globals.css`, consistent with the installed setup (§8).

---

## 7. Component architecture **[Recommendation]**

### 7.1 Repository facts that shape this **[Confirmed — observed]**

- Application code lives in **`src/app`**. The `tsconfig.json` alias is `@/*` → `./src/*`.
- The root layout uses the `LayoutProps<"/">` helper type (generated by this Next.js version).
- `next.config.ts` enables `cacheComponents: true` and `partialPrefetching: true`.
- Tailwind CSS 4.3.3 is wired through `@tailwindcss/turbopack` via a Turbopack `rules` entry, not through PostCSS (no `postcss.config.*` exists).
- ESLint uses `eslint-config-next` (core-web-vitals and TypeScript). There is **no test framework** installed.

### 7.2 Proposed folder structure

```
src/
  app/
    layout.tsx                 Root layout: fonts, metadata, header, footer, skip link
    page.tsx                   Home (composes section components)
    globals.css                Tailwind import, @theme tokens, base styles
    about/page.tsx
    expertise/page.tsx
    work/page.tsx
    work/[slug]/page.tsx       Added only when real projects exist
    contact/page.tsx
    contact/actions.ts         Server Action for the enquiry form
    privacy/page.tsx
    not-found.tsx
    error.tsx
    sitemap.ts                 Generated sitemap
    robots.ts                  Generated robots.txt
    opengraph-image.tsx        Generated default social image (optional)
  components/
    layout/                    SiteHeader, SiteFooter, SkipLink, Container, Section
    ui/                        Button, TextLink, Heading, Eyebrow, Rule, FormField
    sections/                  Hero, FocusAreas, Approach, SelectedWork, Leadership, ClosingCta
    work/                      WorkList, WorkListItem, CaseStudyLayout
    charts/                    Chart frame + small chart primitives (see 7.4)
    seo/                       JsonLd
  content/
    site.ts                    Name, tagline, nav, contact details, social links
    expertise.ts               Focus areas
    approach.ts                Process steps
    work.ts                    Project index and details
    people.ts                  Leadership and team
  lib/
    metadata.ts                Shared metadata helpers
    format.ts                  Number and date formatting
docs/
  project-brief.md             This document
```

Folder names carry no framework meaning (confirmed in the installed project-structure docs). They are a convention, and the team may prefer another.

### 7.3 Component inventory

| Layer | Component | Responsibility | Rendering |
|---|---|---|---|
| Layout | `SiteHeader` | Wordmark, navigation, primary call to action, mobile menu | Server, with a small client island for the mobile menu only |
| Layout | `SiteFooter` | Navigation, contact, legal | Server |
| Layout | `SkipLink` | "Skip to main content" | Server |
| Layout | `Container`, `Section` | Width, padding, vertical rhythm, optional `paper-alt` background | Server |
| UI | `Button`, `TextLink` | Primary and secondary actions; focus and hover states | Server |
| UI | `Heading`, `Eyebrow`, `Rule` | Typographic primitives so the scale is used consistently | Server |
| UI | `FormField` | Label, hint, error message, wired with `aria-describedby` | Server or client as needed |
| Sections | `Hero`, `FocusAreas`, `Approach`, `SelectedWork`, `Leadership`, `ClosingCta` | One section each, as in §4. Take props from `src/content`, contain no copy. | Server |
| Work | `WorkList`, `WorkListItem` | Typographic index of projects | Server |
| Work | `CaseStudyLayout` | The detail template in §3.2 | Server |
| Charts | `ChartFrame` | Title, subtitle, figure, caption, source, text alternative, data-table toggle | Server |
| Charts | `BarChart`, `LineChart`, `DotPlot` (only as real needs arise) | Small SVG primitives driven by data props | Server (static SVG) |
| Forms | `ContactForm` | Enquiry form with pending, success and error states | Client, progressively enhanced over a Server Action |
| SEO | `JsonLd` | Renders structured data safely (escapes `<`) | Server |

### 7.4 Architecture rules

1. **Server Components by default.** `"use client"` is added only where interactivity requires it (mobile menu, form pending state). This keeps JavaScript small (documented in the installed production checklist).
2. **Content is data, not markup.** Copy lives in `src/content/*.ts` with explicit TypeScript types. Section components render it. Updating wording never touches layout code, and a missing field is a type error rather than a silent gap.
3. **Placeholders are explicit and visible in development.** A `placeholder()` helper (or typed `null`) lets components hide unfinished sections in production and flag them in development. This enforces the "no invented content" rule in code.
4. **No component hard-codes a colour or font.** They use theme tokens only (§6).
5. **Charts are components, not images.** Server-rendered SVG with an accessible name, a text summary and a data table. A charting library is **not** assumed; hand-built SVG primitives suffice for the small number of simple charts proposed. If richer interactivity is later required, a library can be considered then (Q-14).
6. **One source of truth for navigation, metadata and contact details** (`src/content/site.ts`).
7. **Before implementation**, read the relevant pages of the installed docs (as `AGENTS.md` requires), in particular the Cache Components, Partial Prefetching, metadata, `next/font`, forms and Server Actions guides.

### 7.5 Rendering model **[Recommendation, to be verified against the installed docs during implementation]**

This is a public, mostly static marketing site, so every page should prerender to a static shell (the installed *Building public pages* guide describes exactly this case). Only the contact form submission needs request-time work, and it runs as a Server Action on POST. No `cookies()`, `headers()` or `searchParams` reads are planned in the page tree, which keeps routes fully static.

---

## 8. Technology and implementation recommendations

### 8.1 Current stack **[Confirmed — from `package.json` and config files]**

| Area | Installed |
|---|---|
| Framework | Next.js **16.5.0**, App Router, `src/` layout |
| UI | React **19.3.1** |
| Language | TypeScript ^5, `strict: true` |
| Styling | Tailwind CSS **4.3.3** via `@tailwindcss/turbopack` (Turbopack `rules` entry for `*.css`) |
| Linting | ESLint ^10 with `eslint-config-next` 16.5.0 |
| Next config | `cacheComponents: true`, `partialPrefetching: true` |
| Scripts | `dev`, `build`, `start`, `lint` |
| Repository state | One commit ("Initial commit from Create Next App"); default scaffold pages and assets still present |

**Observations to carry into implementation**

- **`AGENTS.md` requires reading the installed Next.js docs before writing code**, because this version has breaking changes. The docs are at `node_modules/next/dist/docs/`. Implementation must follow them, not memory.
- **Tailwind is wired through a Turbopack loader.** This is an unusual setup (the common one is PostCSS). I have **not** run `next dev` or `next build` during this planning phase, so I have not verified that the setup works, nor how it behaves outside Turbopack. Implementation must confirm both commands succeed on the scaffold before any design work starts.
- **Scaffold leftovers to remove at implementation time:** the default `page.tsx`, the unused `public/*.svg` files, the "Create Next App" metadata title and description, and the Arial override in `globals.css`.
- `README.md` is still the `create-next-app` default and should be replaced with project-specific notes.

### 8.2 Recommendations

| Concern | Recommendation | Notes |
|---|---|---|
| **Rendering** | Prerender all pages statically. | See §7.5. |
| **Content management** | **Typed TypeScript content files** in `src/content` for v1. | No CMS, no database, no extra dependencies. Revisit when the team will publish regularly (Q-12). |
| **Long-form content** | Start with typed content and React components. If articles are added later, consider Markdown/MDX per the installed MDX guide. | MDX needs extra packages (`@next/mdx` and others), so it is **not** proposed for v1 and would need approval to install. |
| **Contact form** | A Next.js **Server Action** with server-side validation, a honeypot field and rate limiting, delivering to the team's email via a transactional email provider. | The installed Forms guide documents Server Actions for forms. The provider is undecided and installing one needs approval (Q-15). A visible `mailto:` link remains as a fallback. |
| **Spam protection** | Honeypot plus a time-to-submit check first. Add a privacy-respecting challenge only if abuse appears. | Avoid third-party CAPTCHA by default (accessibility and privacy cost). |
| **Fonts** | `next/font/google` for Source Serif 4, IBM Plex Sans, IBM Plex Mono. | Self-hosted at build time. Latin subset; add more only if content needs it (Q-05). |
| **Images** | `next/image` with explicit dimensions and modern formats; `priority` only for a genuine above-the-fold image. | Likely only a team portrait and project figures. |
| **Charts** | Hand-built, server-rendered SVG (§7.4). | No charting library unless a real need appears (Q-14). |
| **Analytics** | Optional. If used, choose a cookieless, privacy-respecting tool. | Decision needed (Q-17). Affects the privacy notice and whether a consent banner is required. |
| **Structured data** | Schema.org `Organization` and `Person` JSON-LD, confirmed facts only. | The installed JSON-LD guide shows the pattern and the `<` escaping that prevents injection. |
| **Secrets** | Form-delivery credentials in `.env.local`, never committed. | `.env*` is already git-ignored. |
| **Hosting and domain** | Not decided. | Cache Components requires the Node.js runtime (installed `cacheComponents` docs). Hosting, domain and DNS ownership are open (Q-18). |
| **Testing** | `npm run lint` and a type-check on every change; Lighthouse and axe before launch; manual keyboard and screen-reader pass. | No test framework is installed. Adding one needs approval (Q-19). |
| **Version control** | Small, reviewable commits per section; content changes kept separate from design changes. | |

### 8.3 Suggested implementation sequence **[Recommendation — for a later phase, after approval]**

1. Read the installed docs listed in §7.4 and confirm `next dev` and `next build` run cleanly on the scaffold.
2. Remove scaffold content; set up fonts, theme tokens, base styles and metadata.
3. Build layout primitives (`Container`, `Section`, `Heading`, `Button`, header, footer, skip link).
4. Build content types and placeholder-aware rendering.
5. Build Home sections with approved copy.
6. Build About, Expertise, Contact (with form), Privacy and 404.
7. Build the Work index and case-study template once real content exists.
8. Add SEO assets (metadata, sitemap, robots, social image, JSON-LD).
9. Run the accessibility, performance and responsive audit; fix findings.
10. Content freeze, final review, launch.

---

## 9. SEO and accessibility considerations

### 9.1 SEO **[Recommendation]**

| Area | Approach |
|---|---|
| **Metadata** | Unique `title` and `description` per page through the Next.js Metadata API, with a title template (for example "Page · TheAnalyst Team"). Descriptions written from confirmed facts only. |
| **Canonical URLs and `metadataBase`** | Set once the production domain is known (Q-18). |
| **Open Graph and social cards** | A default social image, with per-page overrides where useful. The file-based `opengraph-image` convention is documented in the installed docs. |
| **Sitemap and robots** | Generated `sitemap.ts` and `robots.ts`. |
| **Structured data** | `Organization` (name, URL, logo once it exists, confirmed profiles) and `Person` for the lead. No ratings, reviews, awards or addresses unless confirmed. |
| **Headings** | One `h1` per page; headings follow outline order with no skipped levels. |
| **Semantic HTML** | `header`, `nav`, `main`, `section`, `article`, `footer`, `figure`/`figcaption`, real lists and real tables. |
| **Internal linking** | Home → Expertise → Work → Contact; each project links to its focus area. Descriptive link text. |
| **Crawlable content** | All primary content is in the initial HTML. Charts are SVG with text equivalents. |
| **Language** | `<html lang="en">` is already set in the scaffold; confirm the English variant (Q-04). |
| **Brand name** | Use "TheAnalyst Team" consistently so search engines associate the name with the site. |
| **Search Console** | Register once the domain exists. |

**Honest expectations:** the brand name is distinctive, so ranking for the team's own name is realistic. Ranking for broad terms such as "data analysis" depends on competition and on content that does not exist yet. No ranking promises should be made.

### 9.2 Accessibility **[Recommendation]**

**Target: WCAG 2.2 Level AA** on every page, assessed with automated tools **and** manual testing. Automated tools find only a portion of issues.

| Area | Requirement |
|---|---|
| **Structure** | Landmarks (`header`, `nav`, `main`, `footer`) and a visible **skip-to-content** link as the first focusable element. |
| **Keyboard** | Every interactive element is reachable and operable by keyboard in a logical order; no traps. The mobile menu opens, closes (Escape) and returns focus correctly. |
| **Focus** | A clearly visible focus ring (at least 3:1 against adjacent colours), never removed. Focus is not hidden behind a sticky header. |
| **Contrast** | Text 4.5:1; large text and UI components 3:1. The palette in §6.2 was checked against this. Hairlines are decorative only. |
| **Colour** | Never the only carrier of meaning, including in charts. |
| **Text and zoom** | 16 px minimum body text, relative units, reflow at 320 px width and 400% zoom without horizontal scroll, tolerance of user text-spacing overrides. |
| **Forms** | Visible labels (never placeholder-only); hints and errors associated with `aria-describedby`; errors identified in text and summarised; `autocomplete` on name and email; no time limits. |
| **Links and buttons** | Links navigate, buttons act. Descriptive names. Target size at least 24×24 CSS px, larger on touch. |
| **Images** | Meaningful `alt` for the team portrait; empty `alt` for decorative images. |
| **Charts** | `figure` with caption, an accessible name, a one-sentence text summary of the finding and a data table. Direct labels. Not conveyed by colour alone. |
| **Motion** | No auto-playing or looping animation. Honour `prefers-reduced-motion`. |
| **Documents** | Any PDF offered must be tagged and accessible, or omitted. |
| **Testing** | Automated (axe, Lighthouse) plus manual: keyboard-only pass, a desktop screen reader (the installed Next.js docs recommend NVDA with Firefox, or VoiceOver with Safari) and a mobile one, 200% and 400% zoom, and a forced-colours check. |

An **accessibility statement** is optional for a small site and is recommended once an audit has been done.

---

## 10. Performance and responsiveness requirements **[Recommendation]**

These are proposed acceptance targets, not measurements. Nothing has been built or measured yet.

### 10.1 Performance targets

| Metric | Target (75th percentile, mobile) | Notes |
|---|---|---|
| Largest Contentful Paint (LCP) | ≤ 2.5 s | Usually the hero headline; a text-led design helps. |
| Interaction to Next Paint (INP) | ≤ 200 ms | Little client JavaScript is planned. |
| Cumulative Layout Shift (CLS) | ≤ 0.1 | Explicit image sizes, `next/font`, reserved chart space. |
| Lighthouse (mobile, lab) | Performance ≥ 90; Accessibility, Best Practices and SEO ≥ 95 | Lab scores are a guide only. Real-user data decides after launch. |
| Client JavaScript | Kept minimal; only the mobile menu and the form need it | A bundle budget is set during implementation and checked at build time. |
| First-load weight (home) | Indicatively under about 500 KB transferred, excluding any team photograph | To be refined once real assets exist. |

### 10.2 How the targets are met

- **Prerendered static pages** (§7.5).
- **Server Components by default**, so most pages ship almost no JavaScript.
- **Three font families at limited weights**, loaded through `next/font` and subset to Latin. Drop to two families if the mono face is barely used.
- **Images:** `next/image`, correct `sizes`, lazy-loaded below the fold, `priority` for at most one image.
- **Charts as inline SVG**, not images or heavy libraries.
- **No third-party scripts by default** (no tag managers, chat widgets or social embeds). Anything added must justify its weight.
- **No video and no animation libraries.**
- **Compression and caching headers** are left to the host and checked at launch.
- **Prefetching:** links use `next/link`; Partial Prefetching is already enabled in `next.config.ts`.

### 10.3 Responsiveness

**Approach:** mobile-first, with content-driven breakpoints. The small-screen layout is designed first, not adapted afterwards.

| Range | Layout behaviour |
|---|---|
| **320–479 px** (small phones) | Single column; navigation collapses to a menu; headline wraps cleanly; 16 px body; tap targets at least 44 px high. |
| **480–767 px** (large phones) | Single column with wider margins; two-column lists only where short. |
| **768–1023 px** (tablets) | Two-column compositions begin; navigation may expand inline if it fits. |
| **1024–1439 px** (laptops) | Full 12-column grid; inline navigation; text measure held to 60–72 characters. |
| **≥ 1440 px** (large displays) | Content capped at the maximum container width; extra space becomes margin. |

Breakpoints follow Tailwind's defaults unless the design demands otherwise.

**Requirements**

- No horizontal scrolling at any width from 320 px up, including with 200% text zoom.
- Tables (including chart data tables) scroll inside their own container or reflow, never the whole page.
- Charts are responsive: they simplify on small screens (fewer ticks, direct labels kept) and never become unreadable.
- Hover is never the only way to reveal anything.
- Portrait and landscape both work.
- Respect `prefers-reduced-motion`, text-size settings and forced-colours mode.
- A basic print stylesheet is optional but low-cost; organisations often print or save project pages as PDF (Q-11).

### 10.4 Browser and device support **[Assumption]**

The latest two stable versions of Chrome, Edge, Firefox and Safari, on desktop and mobile. Content and the contact fallback must remain readable and operable without JavaScript. Confirm whether older devices or low-bandwidth audiences matter (Q-21).

### 10.5 Verification before launch

- Lighthouse and WebPageTest on mobile profiles, and Core Web Vitals checked on the deployed site.
- Testing on at least one real iOS device and one real Android device.
- A throttled-connection pass (slow 4G) on Home and Contact.
- `npm run lint` and the type-check pass, and `next build` completes with no meaningful warnings.

---

## 11. Content and assets we still need from the team

Everything below is currently **unknown**. Priority: **P1** blocks the first release; **P2** is needed for a complete site; **P3** is nice to have. Nothing listed as missing will be invented.

### 11.1 Identity and positioning

| ID | Item | Priority |
|---|---|---|
| C-01 | An approved one-sentence description of the team, in the team's own words. (The brief gives the central idea; we need the wording the team stands behind.) | P1 |
| C-02 | Mission or purpose statement (2–4 sentences). | P1 |
| C-03 | Exact brand styling: "TheAnalyst Team", "The Analyst Team" or other, plus any tagline. | P1 |
| C-04 | Tone-of-voice preferences, and words to use or avoid. | P2 |
| C-05 | A short and a long description for search results and press use. | P2 |
| C-06 | How the team describes what it does for individuals versus organisations. | P2 |

### 11.2 People

| ID | Item | Priority |
|---|---|---|
| C-07 | Mosopefoluwa Adedeji: preferred name and title, biography, relevant background, professional links. | P1 |
| C-08 | A portrait photograph, with consent to publish and alt-text wording. | P2 |
| C-09 | Whether other members will be named and, for each: name, role, bio, photo and written consent. | P2 |
| C-10 | The team's history or founding story, **only if** the team wants one presented. | P3 |

### 11.3 Expertise and approach

| ID | Item | Priority |
|---|---|---|
| C-11 | A description of each focus area (data analysis, machine learning, technology): what the team does, the problems it addresses, who it helps. | P1 |
| C-12 | The team's real working method, to confirm or replace the proposed process in §4. | P1 |
| C-13 | Tools, languages and techniques the team **actually** uses and is willing to name. | P2 |
| C-14 | Whether the team offers defined services or engagement types, and what they are called. Pricing is **not** requested for the site. | P2 |

### 11.4 Work and evidence

| ID | Item | Priority |
|---|---|---|
| C-15 | Any projects, analyses, research or open-source work approved for public display (title, summary, role, year), or confirmation that there is none at launch. | P1 |
| C-16 | For each project: context, approach, method, outcome, limitations, and written permission from any client. | P2 |
| C-17 | Datasets and chart sources that may be published, with licence or permission. | P2 |
| C-18 | Any testimonials, **with** the person's written permission and exact wording. | P3 |
| C-19 | Any awards, certifications, publications, talks or partnerships the team wants listed, with evidence. | P3 |

### 11.5 Contact and operations

| ID | Item | Priority |
|---|---|---|
| C-20 | The public contact email address (ideally on the team's own domain). | P1 |
| C-21 | Where enquiries should be delivered and who answers them. | P1 |
| C-22 | A response-time commitment, only if the team will honour it. | P3 |
| C-23 | Social and professional profile URLs to link (confirmed accounts only). | P2 |
| C-24 | Location, service area and working hours, only if the team wants them shown. | P3 |
| C-25 | Whether phone or messaging apps should be offered. | P3 |

### 11.6 Brand and visual assets

| ID | Item | Priority |
|---|---|---|
| C-26 | Any existing logo, in vector format, with usage rules. If none, approval to launch with the typographic wordmark. | P1 |
| C-27 | Any existing brand colours or fonts the team wants kept. | P1 |
| C-28 | Reference sites the team likes and dislikes. | P2 |
| C-29 | Favicon and social-sharing image approval (can be generated from the wordmark). | P2 |
| C-30 | Any real photographs of the team at work, with consent. | P3 |

### 11.7 Legal and technical

| ID | Item | Priority |
|---|---|---|
| C-31 | Privacy notice text, or the details needed to draft it (who is responsible for the data, where it is stored, retention). | P1 |
| C-32 | Legal or trading name, registration details and registered address, if the team wants them published. | P2 |
| C-33 | Domain name ownership, DNS access and the hosting decision. | P1 |
| C-34 | Email-sending account or provider for the contact form. | P1 |
| C-35 | Analytics decision and, if yes, the chosen tool. | P2 |
| C-36 | Copyright and licence statement for site content. | P3 |

---

## 12. Questions that must be answered before final implementation

**Blocking** questions must be answered before the related build step starts. **Important** questions shape the design or architecture. **Later** questions can be settled during the build.

### 12.1 Blocking

| ID | Question | Why it matters | Related |
|---|---|---|---|
| Q-01 | **Who is TheAnalyst Team?** Is it a registered organisation, an informal group or a collective? How many people are in it, and who besides Mosopefoluwa Adedeji should be named? | Decides the tone ("we" versus "I"), the legal footer, and whether a Team page is needed. | §3, C-09, C-32 |
| Q-02 | **What does the team actually offer visitors?** Consulting for paid engagements, collaboration, training, research, open projects, or a mix? What do "individuals" come to the team for versus "organisations"? | The brief says the team *helps* both, but not how. This decides the page names, the hero copy and the call to action. | §3, §4, C-06, C-14 |
| Q-03 | **Will other members be shown on the site, and with what consent?** | Controls whether `/team` exists and what `/about` contains. | C-09 |
| Q-08 | **What should the Expertise page be called, and are "data analysis, machine learning and technology" the right three headings?** | The brief calls them interests and activities. "Services" would imply a commercial offer that has not been confirmed. | §3.1 |
| Q-09 | **Is there any work that can be shown publicly at launch?** If not, is the team content to launch with the honest "being prepared" approach? | The Work section is the biggest credibility lever and the largest content gap. No fabricated or stock case studies will be used. | §3.2, §4.2, C-15 |
| Q-10 | **What is the exact brand styling, and is there a logo?** "TheAnalyst Team", "The Analyst Team" or other? If there is no logo, is a typographic wordmark acceptable for launch? | Appears in every header, title and social card. | §5.6, C-03, C-26 |
| Q-15 | **Who receives contact enquiries, at what address, and which email service may be used?** Is installing a transactional-email package acceptable? | The contact route is the main conversion path. Installing packages requires your approval. | §8.2, C-20, C-21, C-34 |
| Q-16 | **Who is responsible for the privacy notice, and does the team handle personal data in the course of its work?** | A contact form collects personal data. The notice must be accurate and is not something to improvise. | §3.2, C-31 |
| Q-18 | **Is there a domain, and who controls it? Where will the site be hosted?** | Needed for metadata, canonical URLs, sitemap, email sending and deployment. Cache Components requires a Node.js host. | §8.2, §9.1, C-33 |

### 12.2 Important

| ID | Question | Why it matters | Related |
|---|---|---|---|
| Q-04 | **Which English variant should the site use** (British, Nigerian, American)? The brief uses "organisation", so British spelling is assumed. | Consistency in copy, metadata and `lang`. | §0, §9.1 |
| Q-05 | **Is any language other than English needed now or soon?** Do names or content need characters beyond the basic Latin set? | Multi-language is a structural decision that is expensive to retrofit; it also affects font subsets. | §1.5, §8.2 |
| Q-06 | **Are the three audiences (organisations, individuals, collaborators) right, and in what priority order?** Are there others (funders, students, recruiters, press)? | The homepage emphasis follows the priority. | §2 |
| Q-07 | **Where are the team and its intended audience based?** Is the site meant for a local, regional or international audience? | Affects tone, spelling, contact details, search targeting and performance assumptions. | §10.4 |
| Q-11 | **Does the proposed direction (editorial serif, warm off-white, deep blue with one burnt-orange accent, no gradients) feel right?** Are there sites you like or dislike, or required brand colours? Do you want a print stylesheet? | It is a proposal, not a decision, and the whole look depends on it. | §5, §6, §10.3, C-27, C-28 |
| Q-12 | **Will the team publish writing, notes or analysis on a regular basis?** | Decides whether `/insights` and a content workflow (MDX or a CMS) are in scope. | §3.1, §8.2 |
| Q-20 | **How will success be judged?** For example: number of enquiries, types of enquirer, or search visibility. | Determines analytics, form fields and what to optimise. | §1.4 |

### 12.3 Later (can be settled during the build)

| ID | Question | Related |
|---|---|---|
| Q-13 | Should there be a dark theme in a later release, or is a single light theme preferred? | §6.2 |
| Q-14 | Are interactive charts expected on project pages, or are static, well-annotated charts enough? Interactivity would justify a charting library, which needs approval to install. | §7.4, §8.2 |
| Q-17 | Is analytics wanted? If so, is a cookieless tool acceptable, and who owns the account? | §8.2, C-35 |
| Q-19 | May a test framework be added (for example for component and form tests), given none is installed? | §8.2 |
| Q-21 | Are there browser, device or connectivity constraints in the audience (older Android devices, low bandwidth)? | §10.4 |

### 12.4 Approvals requested from you

Please confirm each of the following so implementation can begin:

- [ ] The sitemap in §3.1 (including `/expertise` instead of `/services`).
- [ ] The homepage section order in §4, and the omission of sections that lack real content.
- [ ] The design direction, type families and palette in §5 and §6 (or your changes).
- [ ] The architecture and the "content as typed data" approach in §7.
- [ ] That **no packages** are installed until the §12.1 questions are answered, and that each new package is requested individually.
- [ ] A single light theme for v1 (Q-13).

---

## Appendix A. Evidence reviewed for this brief

| Source | What was learned |
|---|---|
| `package.json` | Next.js 16.5.0, React 19.3.1, Tailwind 4.3.3, `@tailwindcss/turbopack` 4.3.3, TypeScript ^5, ESLint ^10; scripts `dev`, `build`, `start`, `lint`. |
| `next.config.ts` | `cacheComponents: true`, `partialPrefetching: true`, a Turbopack `rules` entry routing `*.css` through `@tailwindcss/turbopack`. |
| `tsconfig.json` | `strict: true`; path alias `@/*` → `./src/*`. |
| `AGENTS.md` | Requires reading `node_modules/next/dist/docs/` before writing code, because this Next.js version has breaking changes. Also describes `experimental.agentUpgrade` reminders. |
| `src/app/*` | Unmodified scaffold: Geist fonts, default "Create Next App" metadata, default home page, Arial override on `body`, dark-mode media query. |
| `public/` | Default scaffold SVGs only. No brand assets. |
| `docs/` | Did not exist before this document. |
| Git history | A single commit, "Initial commit from Create Next App". |
| Installed Next.js docs | `cacheComponents`, `partialPrefetching`, project structure, fonts, metadata and OG images, forms, public pages, JSON-LD, production checklist, MDX. |
| Calculated locally | WCAG contrast ratios in §6.2; availability of the recommended families in this Next.js version's bundled Google Fonts list. |

### Not verified in this phase

- `next dev` and `next build` were **not** run, so the scaffold's build health and the Tailwind-through-Turbopack setup are unconfirmed.
- No browser, Lighthouse or screen-reader testing has been done. Every performance and accessibility figure in this brief is a **target**, not a result.
- No colour-vision-deficiency check has been done on the proposed chart palette.
- No competitor or audience research has been done. The audience needs in §2 are assumptions.

## Appendix B. Document control

| Version | Date | Change |
|---|---|---|
| 0.1 | 5 December 2026 | First draft for review. No application code was modified and no packages were installed in producing it. |

