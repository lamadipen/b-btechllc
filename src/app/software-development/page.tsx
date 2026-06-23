import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  Blocks,
  CloudCog,
  LifeBuoy,
  Monitor,
  PanelsTopLeft,
  PenTool,
  Smartphone,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SmartForm } from "@/components/forms/smart-form";
import { projectFields } from "@/components/forms/configs";
import {
  deliveryLifecycle,
  developmentServices,
  engagementModels,
} from "@/content/services";

const icons = {
  Monitor,
  PanelsTopLeft,
  Smartphone,
  Blocks,
  PenTool,
  CloudCog,
  BadgeCheck,
  LifeBuoy,
};
export const metadata: Metadata = {
  title: "Custom Software Development Services",
  description:
    "Web, mobile, custom software, product design, cloud, DevOps, QA, modernization, and ongoing support.",
  alternates: { canonical: "/software-development" },
};
export default function SoftwarePage() {
  return (
    <>
      <PageHero
        eyebrow="Technology and development services"
        title="From Idea to Reliable Digital Product"
        copy="Plan, design, build, modernize, and support digital products with a delivery approach shaped around the problem—not a preset template."
        primary={{ label: "Discuss Your Project", href: "#inquiry" }}
        secondary={{ label: "Explore Services", href: "#services" }}
      />
      <section id="services" className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Services"
            title="A connected set of product capabilities."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {developmentServices.map((s) => {
              const Icon = icons[s.icon as keyof typeof icons];
              return (
                <article
                  id={s.slug}
                  className="card scroll-mt-28 p-6"
                  key={s.slug}
                >
                  <Icon className="size-8 text-brand-blue" />
                  <h2 className="mt-6 text-lg font-bold text-navy">
                    {s.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {s.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section id="process" className="section bg-white">
        <div className="container">
          <SectionHeading
            eyebrow="Delivery lifecycle"
            title="Progress you can see and decisions you can understand."
          />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl border bg-line sm:grid-cols-2 lg:grid-cols-4">
            {deliveryLifecycle.map((step, i) => (
              <li key={step} className="bg-white p-6">
                <span className="font-mono text-xs font-bold text-brand-teal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-8 font-bold text-navy">{step}</h2>
                {i < deliveryLifecycle.length - 1 && (
                  <ArrowRight className="mt-5 size-4 text-slate-300" />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Engagement models"
            title="Structure the work around what is known now."
            copy="The right commercial model depends on clarity, risk, team shape, and how quickly priorities may change."
          />
          <div className="grid gap-3">
            {engagementModels.map((m, i) => (
              <div key={m} className="card flex items-center gap-5 p-5">
                <span className="flex size-9 items-center justify-center rounded-full bg-blue-50 font-mono text-xs font-bold text-brand-blue">
                  {i + 1}
                </span>
                <span className="font-bold text-navy">{m}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="inquiry" className="section bg-white">
        <div className="container grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="eyebrow">Project inquiry</p>
            <h2 className="heading mt-4">Give the idea some useful edges.</h2>
            <p className="lead mt-5">
              Share the goal, current state, and constraints. Early uncertainty
              is welcome; pretending it does not exist is less useful.
            </p>
          </div>
          <SmartForm
            kind="project"
            fields={projectFields}
            title="Software project inquiry"
            intro="Submissions use the configured form-to-email provider; without one, the visitor’s email application opens with the details prefilled."
          />
        </div>
      </section>
    </>
  );
}
