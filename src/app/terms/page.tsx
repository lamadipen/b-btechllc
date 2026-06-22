import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
export const metadata: Metadata = {
  title: "Terms of Use",
  alternates: { canonical: "/terms" },
};
export default function Terms() {
  return (
    <LegalPage title="Terms of Use" updated="June 22, 2026">
      <section>
        <h2>Informational website</h2>
        <p>
          This website provides general information about B&amp;BTech services.
          Content does not constitute a guarantee of candidate availability,
          hiring timelines, project outcomes, regulatory compliance, or service
          availability.
        </p>
      </section>
      <section>
        <h2>Demo and placeholder content</h2>
        <p>
          Jobs, case studies, leadership details, contact information, and
          testimonials marked as demo, sample, or placeholder content are not
          business claims and must not be treated as current facts.
        </p>
      </section>
      <section>
        <h2>Engagements</h2>
        <p>
          Any staffing or software-development engagement is subject to a
          separate written agreement describing scope, fees, responsibilities,
          intellectual property, confidentiality, and other applicable terms.
        </p>
      </section>
      <section>
        <h2>Acceptable use</h2>
        <p>
          Do not attempt to disrupt the service, submit unlawful content,
          impersonate another person, or use forms for unsolicited automated
          messages.
        </p>
      </section>
      <section>
        <h2>Review required</h2>
        <p>
          This draft requires legal review and verified company contact details
          before publication.
        </p>
      </section>
    </LegalPage>
  );
}
