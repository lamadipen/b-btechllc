import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { CareersBrowser } from "@/components/careers-browser";
import { SmartForm } from "@/components/forms/smart-form";
import { candidateFields } from "@/components/forms/configs";
import { jobs } from "@/content/jobs";
export const metadata: Metadata = {
  title: "Technology Careers",
  description:
    "Explore demo technology job listings and join the B&BTech talent network.",
  alternates: { canonical: "/careers" },
};
export default function Careers() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Do Work That Moves Technology Forward"
        copy="Explore opportunities represented by B&BTech or share your experience for consideration when relevant roles become available."
        primary={{ label: "View Open Roles", href: "#openings" }}
        secondary={{ label: "Join Talent Network", href: "#talent-network" }}
      />
      <section id="openings" className="section">
        <div className="container">
          <div className="mb-8 max-w-3xl">
            <p className="eyebrow">Current openings</p>
            <h2 className="heading mt-4">
              Find a role that fits the way you work.
            </h2>
            <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
              The roles below are demo content for testing only. They are not
              active job openings.
            </p>
          </div>
          <CareersBrowser jobs={jobs} />
        </div>
      </section>
      <section id="talent-network" className="section bg-white">
        <div className="container grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="eyebrow">Talent network</p>
            <h2 className="heading mt-4">Share what you do best.</h2>
            <p className="lead mt-5">
              This form intentionally avoids sensitive demographic data, Social
              Security numbers, and salary history.
            </p>
          </div>
          <SmartForm
            kind="candidate"
            fields={candidateFields}
            title="Candidate profile"
            intro="Resume upload requires a form-to-email provider that supports multipart file attachments. With the email-client fallback, candidates attach their resume manually."
          />
        </div>
      </section>
    </>
  );
}
