export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  // Only "approved" items are rendered. "pending" items wait for team confirmation.
  status: "approved" | "pending";
};

export const faq: readonly FaqItem[] = [
  {
    id: "get-started",
    question: "How do I get started?",
    answer:
      "Message us on WhatsApp with your research topic and the kind of help you need. We will reply with the next steps.",
    status: "approved",
  },
  {
    id: "turnaround",
    question: "How long does an analysis take?",
    answer:
      "It depends on the service, the methods involved and the state of your data. Message us on WhatsApp with the details and we will tell you what to expect.",
    status: "approved",
  },
  {
    id: "software",
    question: "Which software do you use?",
    answer: "We carry out analysis in SPSS, R and Python.",
    status: "approved",
  },
  {
    id: "revisions",
    question: "What happens if my supervisor asks for changes?",
    answer:
      "Share your supervisor's feedback with us on WhatsApp. Reasonable corrections to the analysis we delivered are included. Changes that go beyond the agreed scope are quoted separately.",
    status: "approved",
  },
  {
    id: "payment",
    question: "How does payment work?",
    answer:
      "A commitment deposit is paid to begin the work. The balance is paid on final delivery and review.",
    status: "approved",
  },
];

export const publishedFaq = faq.filter((item) => item.status === "approved");
