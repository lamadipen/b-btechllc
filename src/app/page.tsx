import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Blocks,
  BriefcaseBusiness,
  Check,
  CloudCog,
  Code2,
  Compass,
  LifeBuoy,
  Monitor,
  PanelsTopLeft,
  PenTool,
  ShieldCheck,
  Smartphone,
  UsersRound,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { FinalCta } from "@/components/cta";
import { HeroVisual } from "@/components/hero-visual";
import { SectionHeading } from "@/components/section-heading";
import { caseStudies } from "@/content/case-studies";
import { developmentServices } from "@/content/services";
import { industries } from "@/content/industries";
import { roles } from "@/content/roles";

export const metadata: Metadata = {
  title: "Technology Staffing & Software Development",
  alternates: { canonical: "/" },
};
const iconMap = {
  Monitor,
  PanelsTopLeft,
  Smartphone,
  Blocks,
  PenTool,
  CloudCog,
  BadgeCheck,
  LifeBuoy,
};

export default function Home() {
  return (
    <>
      <section className="grid-bg overflow-hidden bg-white">
        <div className="container grid min-h-[calc(100svh-5rem)] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
          <div>
            <p className="eyebrow">
              Talent + technology, in one capable partner
            </p>
            <h1 className="display mt-5 max-w-4xl text-balance">
              Build Better Teams.{" "}
              <span className="text-brand-blue">Ship Better Technology.</span>
            </h1>
            <p className="lead mt-7 max-w-2xl">
              B&amp;BTech helps organizations find qualified technology
              professionals and design, build, and support digital products that
              move their business forward.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact?path=staffing">
                Hire Technology Talent
              </ButtonLink>
              <ButtonLink href="/contact?path=project" variant="secondary">
                Start a Software Project
              </ButtonLink>
            </div>
            <Link
              href="/careers"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-brand-blue"
            >
              Looking for your next opportunity? Explore careers.{" "}
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <HeroVisual />
        </div>
      </section>
      <section className="border-y bg-navy text-white">
        <div className="container grid grid-cols-2 divide-x divide-y divide-white/10 md:grid-cols-4 md:divide-y-0">
          {[
            "Flexible Engagement Models",
            "Carefully Matched Technology Talent",
            "End-to-End Product Delivery",
            "Clear and Responsive Communication",
          ].map((v) => (
            <div
              key={v}
              className="flex min-h-28 items-center gap-3 p-5 text-sm font-bold"
            >
              <Check className="size-5 shrink-0 text-teal-300" />
              {v}
            </div>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Two ways to move forward"
            title="A partner for the people and the product."
            copy="Choose focused recruiting support, a complete digital delivery team, or a coordinated blend of both."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Division
              icon={<UsersRound />}
              number="01"
              title="Talent and Staffing Solutions"
              copy="Extend your capabilities with professionals selected for your technology, business requirements, and working environment."
              items={[
                "Staff augmentation",
                "Contract staffing",
                "Contract-to-hire",
                "Direct placement",
                "Dedicated delivery teams",
              ]}
              href="/staffing-solutions"
              link="Explore Staffing Solutions"
            />
            <Division
              icon={<Code2 />}
              number="02"
              title="Software Development Services"
              copy="Turn business ideas into secure, scalable, and user-friendly digital products."
              items={[
                "Websites and web applications",
                "Mobile applications",
                "Custom software",
                "UI/UX design",
                "Cloud, QA, and ongoing support",
              ]}
              href="/software-development"
              link="Explore Development Services"
              blue
            />
          </div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container">
          <SectionHeading
            eyebrow="Technology roles"
            title="The skills your roadmap calls for."
            copy="Build capacity around a specific platform, delivery gap, or long-term team need."
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {roles.map((role) => (
              <div
                className="flex items-center gap-3 rounded-xl border bg-page px-4 py-3 text-sm font-semibold text-navy"
                key={role}
              >
                <span className="size-2 rounded-full bg-brand-teal" />
                {role}
              </div>
            ))}
          </div>
          <ButtonLink href="/contact?path=staffing" className="mt-8">
            Tell Us Who You Need
          </ButtonLink>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Development capabilities"
            title="From the first sketch to the next release."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {developmentServices.map((service) => {
              const Icon = iconMap[service.icon as keyof typeof iconMap];
              return (
                <Link
                  key={service.slug}
                  href={`/software-development#${service.slug}`}
                  className="card lift group p-6 focus-visible:ring-4"
                >
                  <Icon className="size-8 text-brand-blue" />
                  <h3 className="mt-6 text-lg font-bold text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {service.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-blue">
                    Learn more{" "}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container">
          <SectionHeading
            eyebrow="How B&BTech works"
            title="A clear path from need to momentum."
            center
          />
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {[
              [
                "01",
                "Discover",
                "Understand the objective, requirements, timeline, and working model.",
              ],
              [
                "02",
                "Match or Plan",
                "Match qualified professionals or define the delivery roadmap and architecture.",
              ],
              [
                "03",
                "Deliver",
                "Onboard resources or execute through transparent milestones.",
              ],
              [
                "04",
                "Support and Scale",
                "Measure results, adjust capacity, and provide ongoing support.",
              ],
            ].map(([n, t, c]) => (
              <div key={n} className="relative rounded-2xl border p-6">
                <span className="font-mono text-sm font-bold text-brand-teal">
                  {n}
                </span>
                <h3 className="mt-8 text-xl font-bold text-navy">{t}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{c}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Flow
              title="Staffing engagement flow"
              steps="Discover → Source → Screen → Interview → Onboard → Support"
              icon={<BriefcaseBusiness />}
            />
            <Flow
              title="Software delivery flow"
              steps="Discover → Design → Build → Validate → Launch → Improve"
              icon={<Code2 />}
            />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Why B&BTech"
            title="Practical partnership, minus the fog."
            copy="Good work starts with understanding the real need and stays on track through direct, responsive communication."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Technical understanding", Code2],
              ["Flexible engagement options", Compass],
              ["Quality-focused matching", ShieldCheck],
              ["Transparent communication", UsersRound],
              ["Scalable delivery", Blocks],
              ["Long-term partnership mindset", LifeBuoy],
            ].map(([label, Icon]) => (
              <div
                key={label as string}
                className="card flex items-center gap-4 p-5"
              >
                <Icon className="size-6 text-brand-teal" />
                <span className="font-bold text-navy">{label as string}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container">
          <SectionHeading
            eyebrow="Industries"
            title="Context matters as much as capability."
            copy="We shape the engagement around your users, workflows, delivery environment, and documented requirements."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry) => (
              <Link
                href="/industries"
                key={industry.slug}
                className="rounded-2xl border p-5 font-bold text-navy hover:border-blue-300 hover:bg-blue-50"
              >
                {industry.title}
                <ArrowRight className="mt-8 size-4 text-brand-blue" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Featured work"
            title="A useful case study, once the evidence is ready."
            copy="This structure is intentionally marked as sample content until real, client-approved work is supplied."
          />
          <div className="card mt-10 grid overflow-hidden lg:grid-cols-3">
            {caseStudies.map((study) => (
              <div key={study.title} className="contents">
                <div className="bg-navy p-8 text-white">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">
                    {study.label}
                  </span>
                  <h3 className="mt-6 text-2xl font-bold">{study.title}</h3>
                </div>
                <div className="p-8">
                  <h4 className="font-bold text-brand-blue">Challenge</h4>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {study.challenge}
                  </p>
                  <h4 className="mt-6 font-bold text-brand-blue">Approach</h4>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {study.approach}
                  </p>
                </div>
                <div className="border-t p-8 lg:border-l lg:border-t-0">
                  <h4 className="font-bold text-brand-teal">Outcome</h4>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {study.outcome}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}

function Division({
  icon,
  number,
  title,
  copy,
  items,
  href,
  link,
  blue = false,
}: {
  icon: React.ReactNode;
  number: string;
  title: string;
  copy: string;
  items: string[];
  href: string;
  link: string;
  blue?: boolean;
}) {
  return (
    <article
      className={`overflow-hidden rounded-[1.75rem] p-8 text-white md:p-10 ${blue ? "bg-brand-blue" : "bg-navy"}`}
    >
      <div className="flex items-center justify-between">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-white/10">
          {icon}
        </span>
        <span className="font-mono text-sm opacity-60">{number}</span>
      </div>
      <h3 className="mt-10 text-3xl font-bold tracking-tight">{title}</h3>
      <p className="mt-4 leading-7 text-white/75">{copy}</p>
      <ul className="mt-7 grid gap-3 sm:grid-cols-2">
        {items.map((i) => (
          <li key={i} className="flex gap-2 text-sm">
            <Check className="size-4 shrink-0 text-teal-300" />
            {i}
          </li>
        ))}
      </ul>
      <Link
        href={href}
        className="mt-9 inline-flex items-center gap-2 font-bold"
      >
        {link}
        <ArrowRight className="size-4" />
      </Link>
    </article>
  );
}
function Flow({
  title,
  steps,
  icon,
}: {
  title: string;
  steps: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border bg-page p-6">
      <div className="flex items-center gap-3 font-bold text-navy">
        <span className="text-brand-teal">{icon}</span>
        {title}
      </div>
      <p className="mt-4 text-sm font-semibold leading-7 text-muted">{steps}</p>
    </div>
  );
}
