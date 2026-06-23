import content from "./company.json";

export const company = {
  ...content,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const ownerChecklist = content.ownerChecklist;
