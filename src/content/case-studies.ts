import content from "./case-studies.json";

export type CaseStudy = {
  title: string;
  label: string;
  challenge: string;
  approach: string;
  outcome: string;
};

export const caseStudies = content as CaseStudy[];
