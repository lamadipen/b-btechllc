import type { Metadata } from "next";
import { BriefcaseBusiness, Code2, UserRoundSearch } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SmartForm } from "@/components/forms/smart-form";
import { contactFields } from "@/components/forms/configs";
import { company } from "@/content/company";
export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact B&BTech about technology staffing, software development, or career opportunities.",
  alternates: { canonical: "/contact" },
};
export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start With the Conversation That Fits"
        copy="Choose the path closest to your need. If the scope is still fuzzy, that is perfectly workable—we can help give it shape."
      />
      <section className="section">
        <div className="container">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              [
                BriefcaseBusiness,
                "Hire Talent",
                "Staff augmentation, contract, direct hire, or a dedicated technical team.",
              ],
              [
                Code2,
                "Start a Project",
                "Product strategy, design, engineering, modernization, QA, or support.",
              ],
              [
                UserRoundSearch,
                "Career Inquiry",
                "Future opportunities, candidate profiles, and the technology talent network.",
              ],
            ].map(([Icon, t, c]) => (
              <article className="card p-6" key={t as string}>
                <Icon className="size-7 text-brand-blue" />
                <h2 className="mt-6 text-xl font-bold text-navy">
                  {t as string}
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {c as string}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <p className="eyebrow">Business details</p>
              <h2 className="heading mt-4">Owner verification required.</h2>
              <p className="mt-5 text-sm leading-7 text-muted">
                The following values are centralized placeholders and must be
                replaced before launch.
              </p>
              <dl className="mt-7 space-y-5 text-sm">
                <div>
                  <dt className="font-bold text-navy">Email</dt>
                  <dd className="text-muted">{company.email}</dd>
                </div>
                <div>
                  <dt className="font-bold text-navy">Phone</dt>
                  <dd className="text-muted">{company.phone}</dd>
                </div>
                <div>
                  <dt className="font-bold text-navy">Address</dt>
                  <dd className="text-muted">{company.address}</dd>
                </div>
                <div>
                  <dt className="font-bold text-navy">Business hours</dt>
                  <dd className="text-muted">{company.hours}</dd>
                </div>
              </dl>
            </div>
            <SmartForm
              kind="contact"
              fields={contactFields}
              title="General contact"
              intro="For staffing and project details, the dedicated forms collect more useful context. This form is best for general questions."
            />
          </div>
        </div>
      </section>
    </>
  );
}
