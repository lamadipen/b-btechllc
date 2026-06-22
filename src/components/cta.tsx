import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="section">
      <div className="container overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-white shadow-2xl md:px-14 md:py-16">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow text-teal-300">Ready when you are</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-balance md:text-5xl">
              Need the Right Talent or the Right Technology Partner?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact?path=staffing">Hire Talent</ButtonLink>
            <ButtonLink href="/contact?path=project" variant="secondary">
              Discuss Your Project
            </ButtonLink>
            <ButtonLink
              href="/careers"
              variant="ghost"
              className="border-white/25 text-white hover:bg-white/10"
            >
              Submit Your Resume <ArrowRight className="ml-2 size-4" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
