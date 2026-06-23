import type { MetadataRoute } from "next";
import { company } from "@/content/company";
import { jobs } from "@/content/jobs";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/staffing-solutions",
    "/software-development",
    "/industries",
    "/about",
    "/careers",
    "/contact",
    "/privacy",
    "/terms",
  ];
  return [
    ...routes.map((route) => ({
      url: `${company.url}${route}`,
      lastModified: new Date(),
      changeFrequency:
        route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : 0.7,
    })),
    ...jobs.map((job) => ({
      url: `${company.url}/careers/${job.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
  ];
}
