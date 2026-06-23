import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};
export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="June 22, 2026">
      <section>
        <h2>Overview</h2>
        <p>
          This draft explains the intended handling of information submitted
          through the B&amp;BTech website. It must be reviewed and updated to
          match the final hosting, analytics, recruiting, and form-processing
          configuration.
        </p>
      </section>
      <section>
        <h2>Information you provide</h2>
        <p>
          Inquiry forms may collect business contact details, project or
          staffing requirements, and messages. Candidate forms may collect
          professional experience, contact details, links, work authorization
          responses, and a resume. The site does not request Social Security
          numbers, salary history, or sensitive demographic details.
        </p>
      </section>
      <section>
        <h2>How information may be used</h2>
        <ul>
          <li>Respond to business inquiries</li>
          <li>Evaluate potential staffing or project engagements</li>
          <li>Consider candidates for relevant opportunities</li>
          <li>Maintain security and prevent spam</li>
        </ul>
      </section>
      <section>
        <h2>Form processing</h2>
        <p>
          Forms are processed in the browser and sent to the form-to-email
          provider configured by the site owner. If no provider is configured,
          the site opens the visitor&apos;s email application instead. Before
          launch, the owner must document the selected provider, retention
          schedule, access controls, and deletion process.
        </p>
      </section>
      <section>
        <h2>Your choices</h2>
        <p>
          Add a verified privacy contact and jurisdiction-specific rights
          process before launch. Tracking that requires consent should remain
          disabled until a consent mechanism and approved policy are in place.
        </p>
      </section>
    </LegalPage>
  );
}
