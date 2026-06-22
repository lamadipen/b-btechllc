import type { Metadata } from "next";
import {
  Eye,
  Flag,
  Gem,
  Lightbulb,
  Scale,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ownerChecklist } from "@/content/company";
import { FinalCta } from "@/components/cta";
export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about B&BTech LLC's mission, values, and connected talent and software-development model.",
  alternates: { canonical: "/about" },
};
const values = [
  [ShieldCheck, "Integrity"],
  [Gem, "Quality"],
  [Eye, "Clarity"],
  [Scale, "Accountability"],
  [Lightbulb, "Continuous Learning"],
  [UsersRound, "Partnership"],
] as const;
export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About B&BTech"
        title="Connecting Capable People With Meaningful Technology Work"
        copy="B&BTech brings recruiting and product delivery into one clear model: understand the need, assemble the right capabilities, and stay accountable to the work."
      />
      <section className="section">
        <div className="container grid gap-8 lg:grid-cols-2">
          <article className="card p-8">
            <Flag className="size-8 text-brand-blue" />
            <h2 className="mt-7 text-3xl font-bold text-navy">Mission</h2>
            <p className="lead mt-4">
              To help organizations grow through capable technology
              professionals, thoughtful software solutions, and dependable
              delivery.
            </p>
          </article>
          <article className="card p-8">
            <Sparkles className="size-8 text-brand-teal" />
            <h2 className="mt-7 text-3xl font-bold text-navy">Vision</h2>
            <p className="lead mt-4">
              To make it easier for organizations and technology professionals
              to do useful, sustainable work together.
            </p>
          </article>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container">
          <SectionHeading eyebrow="Values" title="How the work should feel." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(([Icon, label]) => (
              <div className="rounded-2xl border p-6" key={label}>
                <Icon className="size-6 text-brand-teal" />
                <h2 className="mt-6 text-xl font-bold text-navy">{label}</h2>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="One company, two divisions"
              title="Talent expertise meets delivery capability."
              copy="Staffing engagements focus on extending client teams with relevant professionals. Software engagements focus on defining and delivering complete digital products. Some needs benefit from both."
            />
          </div>
          <div className="grid gap-4">
            <div className="rounded-2xl bg-navy p-7 text-white">
              <h2 className="text-xl font-bold">
                Talent and Staffing Solutions
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Resource augmentation, contract, contract-to-hire, direct
                placement, and project teams.
              </p>
            </div>
            <div className="rounded-2xl bg-brand-blue p-7 text-white">
              <h2 className="text-xl font-bold">
                Technology and Development Services
              </h2>
              <p className="mt-3 text-sm leading-7 text-blue-100">
                Product design, web and mobile development, custom software,
                cloud, QA, and support.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container">
          <SectionHeading
            eyebrow="Leadership and locations"
            title="Owner details needed before launch."
            copy="No leadership identities, office claims, or contact details were invented. Add the approved information in the centralized company content file."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {ownerChecklist.slice(0, 2).map((i) => (
              <li
                className="rounded-xl border bg-page p-4 text-sm font-semibold text-muted"
                key={i}
              >
                {i}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
