import content from "./jobs.json";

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

export const jobs = content as Job[];
