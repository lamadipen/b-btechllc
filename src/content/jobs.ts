export type Job = {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  arrangement: "Remote" | "Hybrid" | "On-site";
  summary: string;
  responsibilities: string[];
  qualifications: string[];
  demo: true;
};

export const jobs: Job[] = [
  {
    slug: "demo-senior-full-stack-engineer",
    title: "Senior Full-Stack Engineer",
    department: "Engineering",
    location: "United States",
    type: "Contract",
    arrangement: "Remote",
    summary:
      "Demo job — replace or remove before launch. Example role for validating the careers experience.",
    responsibilities: [
      "Collaborate on product and technical decisions",
      "Build and review maintainable application code",
      "Communicate delivery progress and technical tradeoffs",
    ],
    qualifications: [
      "Professional web application experience",
      "Strong TypeScript and API fundamentals",
      "Clear written and verbal communication",
    ],
    demo: true,
  },
  {
    slug: "demo-qa-automation-engineer",
    title: "QA Automation Engineer",
    department: "Quality Engineering",
    location: "United States",
    type: "Contract-to-hire",
    arrangement: "Hybrid",
    summary:
      "Demo job — replace or remove before launch. Example role for validating search and application flows.",
    responsibilities: [
      "Design risk-based test coverage",
      "Build maintainable automated tests",
      "Partner with engineers on release readiness",
    ],
    qualifications: [
      "Experience with browser or API automation",
      "Understanding of CI workflows",
      "Structured problem-solving skills",
    ],
    demo: true,
  },
];
