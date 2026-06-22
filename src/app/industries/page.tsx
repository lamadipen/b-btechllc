import type { Metadata } from "next";
import { ArrowRight, BriefcaseBusiness, Code2 } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { industries } from "@/content/industries";
import { FinalCta } from "@/components/cta";
export const metadata: Metadata = {
  title: "Industries",
  description:
    "Technology staffing and software development support across financial services, healthcare, retail, logistics, education, SaaS, and more.",
  alternates: { canonical: "/industries" },
};
export default function Industries() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Technology Work Is Always Contextual"
        copy="The strongest staffing and software decisions account for the people, workflows, constraints, and expectations unique to each operating environment."
      />
      <section className="section">
        <div className="container grid gap-6 lg:grid-cols-2">
          {industries.map((industry, i) => (
            <article
              id={industry.slug}
              className="card p-7 md:p-8"
              key={industry.slug}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-brand-teal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <ArrowRight className="size-4 text-slate-300" />
              </div>
              <h2 className="mt-7 text-2xl font-bold text-navy">
                {industry.title}
              </h2>
              <p className="mt-4 leading-7 text-muted">
                {industry.description}
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-blue-50 p-4">
                  <BriefcaseBusiness className="size-5 text-brand-blue" />
                  <h3 className="mt-3 text-sm font-bold text-navy">
                    Staffing support
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-muted">
                    Add relevant technical skills around documented roles and
                    delivery needs.
                  </p>
                </div>
                <div className="rounded-xl bg-teal-50 p-4">
                  <Code2 className="size-5 text-brand-teal" />
                  <h3 className="mt-3 text-sm font-bold text-navy">
                    Software support
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-muted">
                    Plan and deliver experiences and systems around real user
                    and operational needs.
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <div className="container">
        <p className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900">
          B&amp;BTech does not make regulatory or compliance guarantees. Clients
          remain responsible for defining applicable requirements and approving
          their implementation.
        </p>
      </div>
      <FinalCta />
    </>
  );
}
