export type Service = {
  id: string;
  title: string;
  audience: string;
  price: string;
  priceNote: string;
  deliverables: readonly string[];
  cta: string;
  message: string;
  featured?: boolean;
};

export const services: readonly Service[] = [
  {
    id: "undergraduate",
    title: "Undergraduate Project Analysis",
    audience: "Final-year B.Sc., B.A. and HND students across all disciplines",
    price: "₦30,000",
    priceNote: "Flat fee per research study",
    deliverables: [
      "Variable coding, data screening and cleaning",
      "Reliability testing (Cronbach's alpha)",
      "Hypothesis tests in SPSS, R or Python",
      "APA-style tables and charts",
      "Plain-language interpretation of your results",
      "One-to-one walkthrough of the analysis",
    ],
    cta: "Enquire on WhatsApp",
    message:
      "Hello TheAnalyst Team, I would like to enquire about undergraduate project analysis.",
    featured: true,
  },
  {
    id: "postgraduate",
    title: "Postgraduate Thesis Analytics",
    audience: "Master's (M.Sc., M.Phil) and doctoral (PhD) candidates",
    price: "Custom quote",
    priceNote: "Based on your proposal",
    deliverables: [
      "Advanced regression models",
      "Multivariate analysis (MANOVA, PCA, factor analysis)",
      "Experimental design and biostatistics",
      "Structural equation modelling",
      "Non-parametric alternatives",
      "Guidance on explaining and defending your methodology",
    ],
    cta: "Request a quote",
    message:
      "Hello TheAnalyst Team, I would like a quote for postgraduate thesis analytics.",
  },
  {
    id: "competitions",
    title: "Academic Competitions & Scholarships",
    audience: "Student competitors, grant seekers and youth fellows",
    price: "Student quote",
    priceNote: "Subsidised rate",
    deliverables: [
      "Survey validation",
      "Rapid aggregation of insights",
      "Academic-style chart decks",
      "Concise methodology summaries for grant juries",
    ],
    cta: "Request a quote",
    message:
      "Hello TheAnalyst Team, I would like a quote for analysis for an academic competition or scholarship.",
  },
  {
    id: "business",
    title: "Corporate & SME Business Intelligence",
    audience: "Small businesses, corporate teams and early-stage startups",
    price: "Quote by scope",
    priceNote: "Project milestone or monthly retainer",
    deliverables: [
      "Raw database cleaning",
      "Customer churn and retention analysis",
      "Sales trend tracking",
      "Operational analytics dashboards",
      "Strategic decision summaries",
    ],
    cta: "Request a quote",
    message:
      "Hello TheAnalyst Team, I would like to discuss business intelligence for my organisation.",
  },
];
