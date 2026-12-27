import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";

const QUICK_LINKS = [
  { label: "Attendance", href: "/features/attendance" },
  { label: "Fee Management", href: "/features/fee-management" },
  { label: "Academics", href: "/features/academics" },
  { label: "Role Portals", href: "/features/portals" },
];

export function FeaturesHero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-background px-6 pb-16 pt-16 lg:px-8 lg:pb-20 lg:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-accent/60 blur-3xl"
      />

      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-3.5 py-1 text-accent-foreground">
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-wider">
            Platform Modules
          </span>
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.08]">
          One connected system for{" "}
          <span className="text-primary">every school workflow</span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Explore the modules built to replace paper registers, disconnected
          spreadsheets, and manual fee tracking across your entire campus.
        </p>

        {/* Quick Jump Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {QUICK_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-muted-foreground shadow-card transition-colors hover:border-primary/40 hover:bg-accent hover:text-accent-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/request-demo"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-card transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
          >
            <span>Request a Demo</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/pricing"
            className="inline-flex w-full items-center justify-center rounded-xl border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-muted sm:w-auto"
          >
            View Pricing
          </Link>
        </div>
      </div>
    </section>
  );
}