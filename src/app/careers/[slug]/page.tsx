import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { jobs } from "@/content/jobs";
export function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = jobs.find((j) => j.slug === slug);
  return job
    ? {
        title: job.title,
        description: job.summary,
        alternates: { canonical: `/careers/${slug}` },
      }
    : { title: "Role not found" };
}
export default async function JobPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = jobs.find((j) => j.slug === slug);
  if (!job) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: `[DEMO] ${job.title}`,
    description: job.summary,
    employmentType: job.type,
    jobLocationType: job.arrangement === "Remote" ? "TELECOMMUTE" : undefined,
    datePosted: "2026-01-01",
    validThrough: "2026-01-02",
    hiringOrganization: { "@type": "Organization", name: "B&BTech LLC" },
  };
  return (
    <>
      <section className="bg-navy text-white">
        <div className="container py-20">
          <span className="rounded-full bg-amber-300 px-3 py-1 text-xs font-bold text-amber-950">
            Demo job — not an active opening
          </span>
          <h1 className="mt-6 max-w-4xl text-5xl font-bold tracking-tight text-balance">
            {job.title}
          </h1>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
            <span>{job.department}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <MapPin className="size-4" />
              {job.location}
            </span>
            <span>•</span>
            <span>{job.type}</span>
            <span>•</span>
            <span>{job.arrangement}</span>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[1fr_20rem]">
          <article>
            <p className="lead">{job.summary}</p>
            <JobList
              title="What this sample role would do"
              items={job.responsibilities}
            />
            <JobList
              title="Example qualifications"
              items={job.qualifications}
            />
          </article>
          <aside className="card h-fit p-6 lg:sticky lg:top-28">
            <h2 className="text-xl font-bold text-navy">
              Interested in future roles?
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              This posting is for development demonstration only. Join the
              talent network instead.
            </p>
            <ButtonLink href="/careers#talent-network" className="mt-6 w-full">
              Join Talent Network
            </ButtonLink>
          </aside>
        </div>
      </section>
      <JsonLd data={schema} />
    </>
  );
}
function JobList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold text-navy">{title}</h2>
      <ul className="mt-5 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-muted">
            <Check className="mt-1 size-4 shrink-0 text-brand-teal" />
            {i}
          </li>
        ))}
      </ul>
    </section>
  );
}
