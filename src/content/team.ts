export type TeamMember = {
  id: string;
  name: string;
  role: string;
  focus: readonly string[];
};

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
  },
];
