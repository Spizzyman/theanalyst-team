export type TeamLinks = {
  github?: string;
  linkedin?: string;
  website?: string;
  credly?: string;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  focus: readonly string[];
  // Add a full https:// URL to show the link. Empty means nothing is rendered.
  links: TeamLinks;
};

export const teamLinkLabels = {
  github: "GitHub",
  linkedin: "LinkedIn",
  website: "Website",
  credly: "Credly",
} as const;

export const teamIntro =
  "TheAnalyst Team was founded on 10 December 2024 by Mosopefoluwa Adedeji and Oluwole Gaius.";

export const team: readonly TeamMember[] = [
  {
    id: "mosopefoluwa",
    name: "Mosopefoluwa Adedeji",
    role: "Founder & Lead Analyst",
    focus: [
      "Statistical analysis and econometrics",
      "Time-series forecasting (ARIMA, SARIMA, VAR)",
      "Survey analytics and hypothesis testing",
      "Business intelligence and dashboards (Power BI, Excel)",
      "Academic and empirical reporting",
    ],
    links: {
      linkedin: 'https://www.linkedin.com/in/spizzytheanalyst',
      github: 'https://github.com/Spizzyman',
      website: 'https://portfolio-five-plum-fnkhu1yv3j.vercel.app'
    },
  },
  {
    id: "oluwole",
    name: "Oluwole Gaius",
    role: "Co-Founder, Co-Analyst & Web Lead",
    focus: [
      "Statistical modelling and data analysis",
      "Time-series forecasting",
      "Python (Pandas, NumPy)",
      "Web development (React, Next.js, TypeScript)",
    ],
    links: {
      github: "https://github.com/gaiuso33", 
      credly: "https://www.credly.com/users/oluwole-gaius",
      website: "https://gaiuso33.github.io/Gaius-portfolio/"
    },
  },
  {
    id: "benedicta",
    name: "Benedicta",
    role: "Operations & Media Lead",
    focus: [
      "Client onboarding and communication",
      "Project timelines and deliverable tracking",
      "Customer support",
      "Brand communications",
    ],
    links: { linkedin: "https://www.linkedin.com/in/benedicta-tonyin-25b3b0361?utm_source=share_via&utm_content=profile&utm_medium=member_android"},
  },
];
