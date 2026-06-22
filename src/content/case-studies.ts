export type CaseStudy = {
  title: string;
  label: string;
  challenge: string;
  approach: string;
  outcome: string;
};

export const caseStudies: CaseStudy[] = [
  {
    title: "Your verified engagement belongs here",
    label: "Sample engagement format",
    challenge:
      "Describe the approved client context and business problem without exposing confidential information.",
    approach:
      "Explain the staffing or software delivery approach, team model, and important decisions.",
    outcome:
      "Add measurable, client-approved outcomes before publishing this as real work.",
  },
];
