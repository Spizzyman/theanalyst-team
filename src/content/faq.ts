export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  // Only "approved" items are rendered. "pending" items wait for team confirmation.
  status: "approved" | "pending";
};

export const faq: readonly FaqItem[] = [
  {
    id: "about",
    question: "What is TheAnalyst Team?",
    answer:
      "TheAnalyst Team is a statistics and data analytics team founded on 10 December 2024 by Mosopefoluwa Adedeji and Oluwole Gaius. We provide statistical analysis, interpretation and guidance for undergraduate and postgraduate research, academic competitions and business intelligence.",
    status: "approved",
  },
  {
    id: "services",
    question: "What services do you offer?",
    answer:
      "We offer four services: undergraduate project analysis, postgraduate thesis analytics, support for academic competitions and scholarships, and business intelligence for small businesses and corporate teams. Each one is described in the Services & Pricing section of this page.",
    status: "approved",
  },
  {
    id: "fee",
    question: "What does the ₦30,000 undergraduate fee cover?",
    answer:
      "It is a flat fee for the analysis of one research study. It covers variable coding and data screening, reliability testing, hypothesis tests, APA-style tables and charts, plain-language interpretation of your results and a one-to-one walkthrough of the analysis. Postgraduate, competition and business work is quoted individually.",
    status: "approved",
  },
  {
    id: "get-started",
    question: "How do I get started?",
    answer:
      "Send us a message on WhatsApp using the button at the top of this page. Tell us your research topic or business question, the help you need and the data you have so far. We will reply with the next steps.",
    status: "approved",
  },
  {
    id: "turnaround",
    question: "How long does an analysis take?",
    answer:
      "It depends on the service, the methods involved, the size and quality of your data and your deadline. Tell us your deadline when you message us on WhatsApp and we will tell you what to expect.",
    status: "approved",
  },
  {
    id: "revisions",
    question: "What happens if my supervisor or reviewer asks for changes?",
    answer:
      "Share the feedback with us on WhatsApp. Reasonable corrections to the analysis we delivered are included. Changes that go beyond the agreed scope, such as new research questions or additional data, are quoted separately.",
    status: "approved",
  },
  {
    id: "payment",
    question: "How does payment work?",
    answer:
      "A commitment deposit is paid to begin the work. The balance is paid on final delivery and review.",
    status: "pending",
  },
];

export const publishedFaq = faq.filter((item) => item.status === "approved");
