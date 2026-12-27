import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CtaSection() {
  return (
    <section className="px-6 pb-20 lg:px-8 lg:pb-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-inverse p-10 text-inverse-foreground shadow-card-hover sm:p-14 lg:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/25 blur-3xl"
        />

        <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready to modernize your school workflow?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-inverse-muted sm:text-base">
              Book a tailored demo and see how EduNexus fits your classes, fee
              cycles, and role structure.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/request-demo"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              <span>Request a Demo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center rounded-xl border border-inverse-foreground/20 px-7 py-3.5 text-sm font-semibold text-inverse-foreground transition-colors hover:bg-inverse-foreground/10"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}