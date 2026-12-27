import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutCta() {
  return (
    <section className="px-6 py-16 lg:px-8 lg:py-20">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-inverse p-10 text-inverse-foreground shadow-card-hover sm:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/25 blur-3xl"
        />

        <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Want to see EduNexus in action for your school?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-inverse-muted sm:text-base">
              Schedule a walkthrough or reach out to our team with any questions
              about onboarding your campus.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/request-demo"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              <span>Request a Demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-xl border border-inverse-foreground/20 px-6 py-3 text-sm font-semibold text-inverse-foreground transition-colors hover:bg-inverse-foreground/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}