import type { Metadata } from "next";
import {
  Check,
  Search,
  ShieldCheck,
  UserRoundCheck,
  UsersRound,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SmartForm } from "@/components/forms/smart-form";
import { staffingFields } from "@/components/forms/configs";
import { staffingModels } from "@/content/services";
import { roles } from "@/content/roles";
import { FinalCta } from "@/components/cta";

export const metadata: Metadata = {
  title: "IT Staffing & Staff Augmentation",
  description:
    "Flexible technology staffing, staff augmentation, contract, contract-to-hire, direct placement, and project team services.",
  alternates: { canonical: "/staffing-solutions" },
};
export default function StaffingPage() {
  return (
    <>
      <PageHero
        eyebrow="Talent and staffing solutions"
        title="Technology Talent When and Where You Need It"
        copy="Support short-term priorities, long-term roadmaps, direct hiring, and project delivery with a working model shaped around your actual requirements."
        primary={{ label: "Start a Staffing Request", href: "#inquiry" }}
        secondary={{ label: "View Roles", href: "#roles" }}
      />
      <section id="models" className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Staffing models"
            title="Flexibility without ambiguity."
            copy="Each engagement starts with a documented need, clear ownership, and a practical working model."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {staffingModels.map((m, i) => (
              <article className="card p-6" key={m.title}>
                <span className="font-mono text-xs font-bold text-brand-teal">
                  0{i + 1}
                </span>
                <h2 className="mt-7 text-xl font-bold text-navy">{m.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {m.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="roles" className="section bg-white">
        <div className="container">
          <SectionHeading
            eyebrow="Roles supported"
            title="Specialized contributors and delivery leaders."
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((r) => (
              <div
                key={r}
                className="rounded-xl border bg-page px-4 py-3 text-sm font-bold text-navy"
              >
                {r}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Hiring process"
            title="A focused process built around fit."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              [
                Search,
                "Requirements discovery",
                "Clarify the work, skills, environment, timeline, and engagement parameters.",
              ],
              [
                UsersRound,
                "Source and screen",
                "Identify relevant candidates and assess technical and professional alignment.",
              ],
              [
                UserRoundCheck,
                "Interview and onboard",
                "Support client interviews, onboarding coordination, and the active engagement.",
              ],
            ].map(([Icon, t, c]) => (
              <article className="card p-6" key={t as string}>
                <Icon className="size-7 text-brand-blue" />
                <h2 className="mt-6 text-xl font-bold text-navy">
                  {t as string}
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {c as string}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-navy text-white">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-teal-300">Benefits</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight">
              Capacity that can follow the work.
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              "Scale teams based on demand",
              "Access specialized skills",
              "Support project deadlines",
              "Reduce prolonged hiring cycles",
              "Maintain engagement flexibility",
            ].map((b) => (
              <li key={b} className="flex gap-3 text-sm text-slate-200">
                <Check className="size-5 shrink-0 text-teal-300" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="inquiry" className="section">
        <div className="container grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <ShieldCheck className="size-10 text-brand-teal" />
            <h2 className="heading mt-6">Tell us what the team needs.</h2>
            <p className="lead mt-5">
              Share enough context for a useful conversation. Candidate
              availability and hiring timelines depend on the role, market, and
              client process.
            </p>
          </div>
          <SmartForm
            kind="staffing"
            fields={staffingFields}
            title="Staffing inquiry"
            intro="Required fields are marked. Submissions use the configured form-to-email provider; without one, the visitor’s email application opens with the details prefilled."
          />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
